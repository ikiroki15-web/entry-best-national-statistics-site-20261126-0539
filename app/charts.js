// StatAtlas charts: small canvas chart helpers written for this site.
// No library is used. Every chart draws from the numbers passed in, with
// its own axes, labels and colours, and resizes to its canvas element.

const PALETTE = [
  "#0e7c7b", "#e8a33d", "#3d6fb4", "#b4503c", "#5b8c5a",
  "#7a5ba6", "#c25e7a", "#4a90a4", "#8a6d3b", "#556270",
];

export function paletteColor(index) {
  return PALETTE[index % PALETTE.length];
}

function setupCanvas(canvas, height) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  return { ctx, width, height };
}

function niceMax(value) {
  if (value <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return nice * power;
}

function formatTick(value) {
  if (Math.abs(value) >= 1000) return (value / 1000).toFixed(value % 1000 === 0 ? 0 : 1) + "k";
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}

// Full value labels on top of bars: never abbreviated, so a population of
// 1,450.9 million never reads as "1.5k".
function formatValueLabel(value) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 1 });
}

// Draw a vertical bar chart. items: [{label, value, color?}].
export function drawBarChart(canvas, items, options = {}) {
  const height = options.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 52, right: 12, top: 14, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...items.map((i) => i.value), 0));
  const min = Math.min(0, ...items.map((i) => i.value));
  const floor = min < 0 ? niceMax(Math.abs(min)) * -1 : 0;
  const range = max - floor;

  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#5a6b7a";
  for (let t = 0; t <= 4; t++) {
    const v = floor + (range * t) / 4;
    const y = pad.top + plotH - (plotH * (v - floor)) / range;
    ctx.strokeStyle = "#e3e9ef";
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatTick(v), pad.left - 8, y);
  }

  const slot = plotW / items.length;
  const barW = Math.min(46, slot * 0.62);
  ctx.textAlign = "center";
  items.forEach((item, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const zeroY = pad.top + plotH - (plotH * (0 - floor)) / range;
    const y = pad.top + plotH - (plotH * (item.value - floor)) / range;
    ctx.fillStyle = item.color || paletteColor(i);
    ctx.beginPath();
    const top = Math.min(y, zeroY);
    const h = Math.max(1, Math.abs(zeroY - y));
    ctx.roundRect(x, top, barW, h, 3);
    ctx.fill();
    ctx.fillStyle = "#24344a";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText(formatValueLabel(item.value), x + barW / 2, top - 8);
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = "#5a6b7a";
    const label = item.label.length > 10 ? item.label.slice(0, 9) + "…" : item.label;
    ctx.fillText(label, x + barW / 2, height - 10);
  });
  return canvas;
}

// Draw a multi-series line chart. series: [{label, color, values}],
// labels: x-axis labels (years).
export function drawLineChart(canvas, series, labels, options = {}) {
  const height = options.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 56, right: 14, top: 16, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const all = series.flatMap((s) => s.values);
  const rawMax = Math.max(...all);
  const rawMin = Math.min(...all);
  const max = niceMax(rawMax);
  const min = rawMin > 0 ? 0 : -niceMax(Math.abs(rawMin));
  const range = max - min || 1;

  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#5a6b7a";
  for (let t = 0; t <= 4; t++) {
    const v = min + (range * t) / 4;
    const y = pad.top + plotH - (plotH * (v - min)) / range;
    ctx.strokeStyle = "#e3e9ef";
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatTick(v), pad.left - 8, y);
  }

  const xAt = (i) => pad.left + (plotW * i) / (labels.length - 1);
  const yAt = (v) => pad.top + plotH - (plotH * (v - min)) / range;

  ctx.textAlign = "center";
  ctx.fillStyle = "#5a6b7a";
  labels.forEach((label, i) => {
    ctx.fillText(String(label), xAt(i), height - 10);
  });

  series.forEach((s) => {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    s.values.forEach((v, i) => {
      if (i === 0) ctx.moveTo(xAt(i), yAt(v));
      else ctx.lineTo(xAt(i), yAt(v));
    });
    ctx.stroke();
    ctx.fillStyle = s.color;
    s.values.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(xAt(i), yAt(v), 3, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Legend, drawn under the chart area is handled in HTML; here we draw
  // the final value of each series at its last point, flipping to the left
  // of the point when the label would run past the canvas edge.
  ctx.font = "bold 11px system-ui, sans-serif";
  series.forEach((s) => {
    const last = s.values[s.values.length - 1];
    const text = formatTick(last);
    const lx = xAt(labels.length - 1);
    ctx.fillStyle = s.color;
    if (lx + 6 + ctx.measureText(text).width > width - 4) {
      ctx.textAlign = "right";
      ctx.fillText(text, lx - 8, yAt(last));
    } else {
      ctx.textAlign = "left";
      ctx.fillText(text, lx + 6, yAt(last));
    }
  });
  return canvas;
}

// Draw a horizontal ranked bar list (used for the top-10 ranking panel).
export function drawRankBars(canvas, items, options = {}) {
  const rowH = options.rowHeight || 30;
  const height = items.length * rowH + 8;
  const { ctx, width } = setupCanvas(canvas, height);
  const max = Math.max(...items.map((i) => i.value), 0);
  const labelW = 92;
  const valueW = 58;
  const barX = labelW;
  const barW = width - labelW - valueW - 8;
  ctx.font = "12px system-ui, sans-serif";
  items.forEach((item, i) => {
    const y = 6 + i * rowH;
    ctx.fillStyle = "#24344a";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(item.label, 4, y + rowH / 2);
    ctx.fillStyle = "#dfe7ee";
    ctx.beginPath();
    ctx.roundRect(barX, y + 7, barW, rowH - 14, 4);
    ctx.fill();
    ctx.fillStyle = item.color || paletteColor(i);
    ctx.beginPath();
    ctx.roundRect(barX, y + 7, Math.max(4, (barW * item.value) / max), rowH - 14, 4);
    ctx.fill();
    ctx.fillStyle = "#24344a";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(formatTick(item.value), barX + barW + 6, y + rowH / 2);
    ctx.font = "12px system-ui, sans-serif";
  });
  return canvas;
}
