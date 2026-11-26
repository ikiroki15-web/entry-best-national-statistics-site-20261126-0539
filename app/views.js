// StatAtlas views: the router and every page of the site.
// Pages are rendered into #page from the data in data.js and the canvas
// helpers in charts.js. All navigation is by hash links, so every page is
// reachable from the header and from links inside other pages.

import {
  COUNTRIES, INDICATORS, SERIES_YEARS, SOURCES, DATA_YEAR,
  countryById, indicatorByKey, sortedBy, totalPopulation, totalGdp,
} from "./data.js";
import { drawBarChart, drawLineChart, drawRankBars, paletteColor } from "./charts.js";

const pageEl = () => document.getElementById("page");

export function formatNumber(value, kind) {
  if (kind === "people") return value.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "m";
  if (kind === "money") return "$" + value.toLocaleString("en-US");
  if (kind === "percent") return (value > 0 ? "+" : "") + value.toFixed(1) + "%";
  if (kind === "years") return value.toFixed(1) + " yrs";
  if (kind === "decimal") return value.toFixed(1);
  return String(value);
}

function navLink(hash, label, current) {
  const active = current === hash ? ' aria-current="page" class="active"' : "";
  return `<a href="#${hash}"${active}>${label}</a>`;
}

export function renderHeader(current) {
  document.getElementById("site-nav").innerHTML =
    navLink("/", "Overview", current) +
    navLink("/compare", "Compare", current) +
    navLink("/trends", "Trends", current) +
    navLink("/about", "About the data", current);
}

function sourceFootnote() {
  return `<p class="source-note">Sources: ${SOURCES.map((s) => `${s.name} (${s.year})`).join("; ")}. ` +
    `Figures are rounded; ${DATA_YEAR} is the latest year with complete data for most indicators. ` +
    `Life expectancy is 2023. See <a href="#/about">About the data</a> for the method.</p>`;
}

function countryLink(c) {
  return `<a href="#/country/${c.id}">${c.name}</a>`;
}

// ---------- Overview ----------

function renderHome() {
  renderHeader("/");
  const topGdp = sortedBy("gdp").slice(0, 8);
  const fastest = sortedBy("growth").slice(0, 5);
  const biggestPop = sortedBy("population").slice(0, 5);

  pageEl().innerHTML = `
  <section class="hero">
    <p class="kicker">National statistics, explored</p>
    <h1>How sixteen countries actually measure up</h1>
    <p class="lede">StatAtlas gathers the headline numbers — population, GDP, prices,
    jobs, health — for sixteen countries, with every figure sourced and dated,
    charts drawn from the data, and pages you can compare side by side.</p>
    <form class="search-row" id="home-search-form" role="search">
      <label for="home-search">Find a country</label>
      <input id="home-search" type="search" placeholder="Type a country name, e.g. Vietnam…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <p class="hero-stats">
      <span><strong>${COUNTRIES.length}</strong> countries</span>
      <span><strong>${formatNumber(totalPopulation(), "people")}</strong> people covered</span>
      <span><strong>$${totalGdp().toLocaleString("en-US")}bn</strong> combined GDP</span>
      <span><strong>${DATA_YEAR}</strong> latest data year</span>
    </p>
  </section>

  <section class="grid-two">
    <div class="card">
      <h2>Largest economies</h2>
      <p class="card-sub">GDP in current US$, ${DATA_YEAR}</p>
      <canvas id="chart-gdp" height="260" aria-label="Bar chart of GDP by country"></canvas>
    </div>
    <div class="card">
      <h2>Fastest growers</h2>
      <p class="card-sub">Real GDP growth, ${DATA_YEAR}</p>
      <ol class="rank-list" id="fastest-list"></ol>
      <h2 class="mt">Most people</h2>
      <ol class="rank-list" id="pop-list"></ol>
    </div>
  </section>

  <section class="card">
    <h2>All countries</h2>
    <p class="card-sub">Click a column heading to sort. Click a country for its full page.</p>
    <div class="table-wrap">
      <table id="country-table">
        <thead><tr>
          <th data-key="name">Country</th>
          <th data-key="region">Region</th>
          <th data-key="population">Population</th>
          <th data-key="gdp">GDP</th>
          <th data-key="gdpPerCapita">GDP per capita</th>
          <th data-key="growth">Growth</th>
          <th data-key="inflation">Inflation</th>
          <th data-key="unemployment">Unemployment</th>
          <th data-key="lifeExpectancy">Life expectancy</th>
        </tr></thead>
        <tbody></tbody>
      </table>
    </div>
    ${sourceFootnote()}
  </section>`;

  drawBarChart(document.getElementById("chart-gdp"),
    topGdp.map((c, i) => ({ label: c.name, value: c.gdp, color: paletteColor(i) })));

  const fillRank = (id, list, key, kind) => {
    document.getElementById(id).innerHTML = list.map((c) =>
      `<li><span>${countryLink(c)}</span><strong>${formatNumber(c[key], kind)}</strong></li>`).join("");
  };
  fillRank("fastest-list", fastest, "growth", "percent");
  fillRank("pop-list", biggestPop, "population", "people");

  let sortKey = "gdp";
  let descending = true;
  const tbody = document.querySelector("#country-table tbody");
  const renderTable = () => {
    const rows = sortedBy(sortKey, descending);
    tbody.innerHTML = rows.map((c) => `<tr>
      <td>${countryLink(c)}</td>
      <td>${c.region}</td>
      <td>${formatNumber(c.population, "people")}</td>
      <td>$${c.gdp.toLocaleString("en-US")}bn</td>
      <td>$${c.gdpPerCapita.toLocaleString("en-US")}</td>
      <td>${formatNumber(c.growth, "percent")}</td>
      <td>${formatNumber(c.inflation, "percent")}</td>
      <td>${formatNumber(c.unemployment, "percent")}</td>
      <td>${formatNumber(c.lifeExpectancy, "years")}</td>
    </tr>`).join("");
    document.querySelectorAll("#country-table th").forEach((th) => {
      th.classList.toggle("sorted", th.dataset.key === sortKey);
      th.textContent = th.textContent.replace(/ [▲▼]$/, "") + (th.dataset.key === sortKey ? (descending ? " ▼" : " ▲") : "");
    });
  };
  document.querySelectorAll("#country-table th").forEach((th) => {
    th.addEventListener("click", () => {
      if (sortKey === th.dataset.key) descending = !descending;
      else { sortKey = th.dataset.key; descending = th.dataset.key !== "name" && th.dataset.key !== "region"; }
      renderTable();
    });
  });
  renderTable();

  document.getElementById("home-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("home-search").value.trim().toLowerCase();
    const found = COUNTRIES.find((c) => c.name.toLowerCase().includes(q) || c.id === q);
    if (found) location.hash = "#/country/" + found.id;
    else document.getElementById("home-search").setAttribute("aria-invalid", "true");
  });
}

// ---------- Compare ----------

function renderCompare() {
  renderHeader("/compare");
  const options = COUNTRIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  const indOptions = INDICATORS.map((i) => `<option value="${i.key}">${i.label} (${i.unit})</option>`).join("");

  pageEl().innerHTML = `
  <section class="card">
    <h1>Compare countries</h1>
    <p class="lede">Pick two to four countries and one indicator. The chart and the
    table below update together, so you can see the gap at a glance and read the exact figures.</p>
    <div class="compare-controls">
      <label>Indicator
        <select id="cmp-indicator">${indOptions}</select>
      </label>
      <fieldset>
        <legend>Countries (pick 2–4)</legend>
        <div class="check-grid" id="cmp-countries"></div>
      </fieldset>
    </div>
    <canvas id="chart-compare" height="280" aria-label="Comparison bar chart"></canvas>
    <div class="table-wrap">
      <table id="cmp-table"><thead><tr><th>Country</th><th>Region</th><th id="cmp-value-head">Value</th></tr></thead><tbody></tbody></table>
    </div>
    ${sourceFootnote()}
  </section>`;

  const grid = document.getElementById("cmp-countries");
  grid.innerHTML = COUNTRIES.map((c, i) =>
    `<label><input type="checkbox" value="${c.id}" ${i < 3 ? "checked" : ""}> ${c.name}</label>`).join("");

  const update = () => {
    const key = document.getElementById("cmp-indicator").value;
    const ind = indicatorByKey(key);
    const picked = [...grid.querySelectorAll("input:checked")].map((el) => countryById(el.value));
    if (picked.length < 2) {
      document.getElementById("chart-compare").getContext("2d").clearRect(0, 0, 9999, 9999);
      document.querySelector("#cmp-table tbody").innerHTML =
        `<tr><td colspan="3">Pick at least two countries to compare.</td></tr>`;
      return;
    }
    if (picked.length > 4) {
      const boxes = [...grid.querySelectorAll("input:checked")];
      boxes[boxes.length - 1].checked = false;
      return update();
    }
    document.getElementById("cmp-value-head").textContent = `${ind.label} (${ind.unit})`;
    drawBarChart(document.getElementById("chart-compare"),
      picked.map((c, i) => ({ label: c.name, value: c[key], color: paletteColor(i) })));
    document.querySelector("#cmp-table tbody").innerHTML = picked.map((c) =>
      `<tr><td>${countryLink(c)}</td><td>${c.region}</td><td>${formatNumber(c[key], ind.format)}</td></tr>`).join("");
  };
  grid.addEventListener("change", update);
  document.getElementById("cmp-indicator").addEventListener("change", update);
  update();
}

// ---------- Country detail ----------

function renderCountry(id) {
  const c = countryById(id);
  if (!c) {
    renderHeader("/");
    pageEl().innerHTML = `<section class="card"><h1>Country not found</h1>
      <p>There is no country with that code in this atlas. <a href="#/">Back to the overview</a>.</p></section>`;
    return;
  }
  renderHeader("/");
  const rank = (key) => sortedBy(key).findIndex((x) => x.id === c.id) + 1;

  pageEl().innerHTML = `
  <section class="country-head">
    <div class="flag-badge" aria-hidden="true">${c.code}</div>
    <div>
      <p class="kicker">${c.region} · ${DATA_YEAR} data</p>
      <h1>${c.name}</h1>
      <p class="lede">${c.note}</p>
    </div>
  </section>

  <section class="kpi-grid">
    ${[
      ["Population", formatNumber(c.population, "people"), `Rank #${rank("population")} of ${COUNTRIES.length}`],
      ["GDP", `$${c.gdp.toLocaleString("en-US")}bn`, `Rank #${rank("gdp")} of ${COUNTRIES.length}`],
      ["GDP per capita", `$${c.gdpPerCapita.toLocaleString("en-US")}`, `Rank #${rank("gdpPerCapita")} of ${COUNTRIES.length}`],
      ["GDP growth", formatNumber(c.growth, "percent"), "year on year"],
      ["Inflation", formatNumber(c.inflation, "percent"), "consumer prices"],
      ["Unemployment", formatNumber(c.unemployment, "percent"), "of the labour force"],
      ["Life expectancy", formatNumber(c.lifeExpectancy, "years"), "at birth, 2023"],
      ["Fertility rate", formatNumber(c.fertility, "decimal"), "births per woman"],
    ].map(([label, value, sub]) => `<div class="kpi"><span>${label}</span><strong>${value}</strong><em>${sub}</em></div>`).join("")}
  </section>

  <section class="grid-two">
    <div class="card">
      <h2>GDP per capita, 2015–${DATA_YEAR}</h2>
      <p class="card-sub">Current US$ per person. The line shows how living standards, in dollar terms, moved over a decade.</p>
      <canvas id="chart-series" height="260" aria-label="Line chart of GDP per capita 2015 to 2024"></canvas>
      <p class="legend"><span class="swatch" style="background:#0e7c7b"></span>${c.name} · $${c.gdpPcSeries[0].toLocaleString("en-US")} (2015) → $${c.gdpPcSeries[9].toLocaleString("en-US")} (${DATA_YEAR})</p>
    </div>
    <div class="card">
      <h2>Where ${c.name} stands</h2>
      <p class="card-sub">Each bar is the country's rank among the sixteen, best first.</p>
      <canvas id="chart-rank" height="260" aria-label="Ranking bars"></canvas>
      <h2 class="mt">Key figures</h2>
      <table class="kv">
        ${INDICATORS.map((ind) => `<tr><th>${ind.label}</th><td>${formatNumber(c[ind.key], ind.format)}</td><td>${ind.unit}</td></tr>`).join("")}
      </table>
    </div>
  </section>

  <section class="card">
    <h2>Neighbours in the atlas</h2>
    <p>Other countries in ${c.region}: ${COUNTRIES.filter((x) => x.region === c.region && x.id !== c.id).map(countryLink).join(", ") || "none in this atlas yet"}.
    Or <a href="#/compare">compare ${c.name} with others</a>, or see it in the <a href="#/trends">trends</a> view.</p>
    ${sourceFootnote()}
  </section>`;

  drawLineChart(document.getElementById("chart-series"),
    [{ label: c.name, color: "#0e7c7b", values: c.gdpPcSeries }], SERIES_YEARS);
  drawRankBars(document.getElementById("chart-rank"), [
    { label: "GDP per capita", value: COUNTRIES.length - rank("gdpPerCapita") + 1 },
    { label: "GDP", value: COUNTRIES.length - rank("gdp") + 1 },
    { label: "Population", value: COUNTRIES.length - rank("population") + 1 },
    { label: "Life expectancy", value: COUNTRIES.length - rank("lifeExpectancy") + 1 },
    { label: "Growth", value: COUNTRIES.length - rank("growth") + 1 },
  ]);
}

// ---------- Trends ----------

function renderTrends() {
  renderHeader("/trends");
  const indOptions = INDICATORS.map((i) => `<option value="${i.key}">${i.label} (${i.unit})</option>`).join("");

  pageEl().innerHTML = `
  <section class="card">
    <h1>Trends</h1>
    <p class="lede">Ten years of GDP per capita for the countries you choose, and a ranking
    for any indicator. Tick up to four countries to draw their lines together.</p>
    <div class="compare-controls">
      <fieldset>
        <legend>Countries on the chart (pick up to 4)</legend>
        <div class="check-grid" id="trend-countries"></div>
      </fieldset>
      <label>Rank countries by
        <select id="trend-indicator">${indOptions}</select>
      </label>
    </div>
    <canvas id="chart-trend" height="280" aria-label="Line chart of GDP per capita over time"></canvas>
    <p class="legend" id="trend-legend"></p>
    <h2 class="mt">Ranking: <span id="trend-rank-label">GDP per capita</span></h2>
    <div class="table-wrap">
      <table id="trend-table"><thead><tr><th>#</th><th>Country</th><th>Region</th><th>Value</th><th>Change since 2015</th></tr></thead><tbody></tbody></table>
    </div>
    ${sourceFootnote()}
  </section>`;

  const grid = document.getElementById("trend-countries");
  grid.innerHTML = COUNTRIES.map((c, i) =>
    `<label><input type="checkbox" value="${c.id}" ${["usa", "chn", "idn", "vnm"].includes(c.id) ? "checked" : ""}> ${c.name}</label>`).join("");

  const update = () => {
    const picked = [...grid.querySelectorAll("input:checked")].map((el) => countryById(el.value));
    if (picked.length > 4) {
      const boxes = [...grid.querySelectorAll("input:checked")];
      boxes[boxes.length - 1].checked = false;
      return update();
    }
    const series = picked.map((c, i) => ({ label: c.name, color: paletteColor(i), values: c.gdpPcSeries }));
    if (series.length) {
      drawLineChart(document.getElementById("chart-trend"), series, SERIES_YEARS);
      document.getElementById("trend-legend").innerHTML = series.map((s) =>
        `<span class="swatch" style="background:${s.color}"></span>${s.label}`).join(" · ");
    }
    const key = document.getElementById("trend-indicator").value;
    const ind = indicatorByKey(key);
    document.getElementById("trend-rank-label").textContent = ind.label;
    const rows = sortedBy(key);
    document.querySelector("#trend-table tbody").innerHTML = rows.map((c, i) => {
      const change = key === "gdpPerCapita"
        ? (((c.gdpPcSeries[9] - c.gdpPcSeries[0]) / c.gdpPcSeries[0]) * 100).toFixed(0) + "%"
        : "—";
      return `<tr><td>${i + 1}</td><td>${countryLink(c)}</td><td>${c.region}</td>
        <td>${formatNumber(c[key], ind.format)}</td><td>${change}</td></tr>`;
    }).join("");
  };
  grid.addEventListener("change", update);
  document.getElementById("trend-indicator").addEventListener("change", update);
  update();
}

// ---------- About ----------

function renderAbout() {
  renderHeader("/about");
  pageEl().innerHTML = `
  <section class="card">
    <h1>About the data</h1>
    <p class="lede">StatAtlas is a small, original atlas of national statistics. It is not
    affiliated with any statistics office or international organisation; it re-presents
    their published figures in one place so a reader can compare countries quickly.</p>
    <h2>Where the numbers come from</h2>
    <ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${s.name}</strong> — ${s.year}. Population, GDP, GDP per capita, growth, inflation, unemployment and life expectancy are drawn from these editions.</li>`).join("")}
    </ul>
    <h2>How the figures were chosen</h2>
    <ul>
      <li><strong>Latest complete year:</strong> ${DATA_YEAR} for most indicators; life expectancy is 2023, the latest year published for every country here.</li>
      <li><strong>Rounded:</strong> population to one decimal in millions, GDP to whole billions, GDP per capita to whole dollars. Rounding keeps the site readable; it does not change any ranking.</li>
      <li><strong>Current US$:</strong> GDP and GDP per capita are in current dollars, so exchange-rate moves show up — Nigeria's dollar GDP fell in 2024 after the naira's devaluation, even though its economy grew 3.4% in real terms.</li>
      <li><strong>Growth is real:</strong> GDP growth is the change in volume, after inflation, not in dollars.</li>
    </ul>
    <h2>What is not here</h2>
    <p>This atlas covers sixteen countries and eight headline indicators. It does not
    estimate, forecast or fill gaps: where a figure is missing from the sources it is
    left out rather than guessed. The ten-year GDP per capita series is the one
    long series in the atlas; the other indicators are shown for the latest year only.</p>
    <h2>How to use the site</h2>
    <ul>
      <li><strong>Overview</strong> — search for a country, sort the full table, see the largest economies.</li>
      <li><strong>Compare</strong> — pick two to four countries and one indicator for a chart and a table.</li>
      <li><strong>Country pages</strong> — every figure for one country, its ten-year line and its ranks.</li>
      <li><strong>Trends</strong> — draw several countries' GDP per capita lines together and rank any indicator.</li>
    </ul>
    <p>Everything on this site is local: no account, no tracking, no network request.
    The pages, the data and the charts all live in the site's own files.</p>
    <p><a href="#/">Back to the overview</a></p>
  </section>`;
}

// ---------- Router ----------

export function route() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  if (parts.length === 0) renderHome();
  else if (parts[0] === "compare") renderCompare();
  else if (parts[0] === "trends") renderTrends();
  else if (parts[0] === "about") renderAbout();
  else if (parts[0] === "country" && parts[1]) renderCountry(parts[1]);
  else renderHome();
  window.scrollTo(0, 0);
}
