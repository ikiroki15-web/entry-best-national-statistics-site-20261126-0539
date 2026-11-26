// StatAtlas data: national statistics for sixteen countries.
//
// Figures are rounded values from public sources, chiefly the World Bank
// World Development Indicators (2024 edition), the IMF World Economic
// Outlook (October 2025) and UN World Population Prospects 2024. Each
// country carries its headline indicators for the latest year available
// plus a ten-year series of GDP per capita in current US dollars
// (2015-2024), which the trends and country pages chart.

export const DATA_YEAR = 2024;
export const SERIES_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SOURCES = [
  { name: "World Bank, World Development Indicators", year: "2024 edition" },
  { name: "IMF, World Economic Outlook", year: "October 2025" },
  { name: "United Nations, World Population Prospects", year: "2024 revision" },
];

export const INDICATORS = [
  { key: "population", label: "Population", unit: "million people", format: "people" },
  { key: "gdp", label: "GDP", unit: "US$ billion", format: "money" },
  { key: "gdpPerCapita", label: "GDP per capita", unit: "US$", format: "money" },
  { key: "growth", label: "GDP growth", unit: "% per year", format: "percent" },
  { key: "inflation", label: "Inflation (CPI)", unit: "% per year", format: "percent" },
  { key: "unemployment", label: "Unemployment rate", unit: "% of labour force", format: "percent" },
  { key: "lifeExpectancy", label: "Life expectancy", unit: "years", format: "years" },
  { key: "fertility", label: "Fertility rate", unit: "births per woman", format: "decimal" },
];

// population: millions, gdp: US$ billion, gdpPerCapita: current US$,
// growth/inflation/unemployment: percent, lifeExpectancy: years,
// fertility: births per woman, gdpPcSeries: GDP per capita 2015-2024.
export const COUNTRIES = [
  {
    id: "idn", name: "Indonesia", region: "South-East Asia", code: "ID",
    population: 283.5, gdp: 1371, gdpPerCapita: 4835, growth: 5.0, inflation: 2.3,
    unemployment: 4.9, lifeExpectancy: 71.3, fertility: 2.0,
    gdpPcSeries: [3330, 3570, 3840, 3890, 4190, 3870, 4290, 4780, 4830, 4835],
    note: "Largest economy in South-East Asia; growth has held near 5% a year for a decade.",
  },
  {
    id: "ind", name: "India", region: "South Asia", code: "IN",
    population: 1450.9, gdp: 3889, gdpPerCapita: 2680, growth: 6.5, inflation: 4.7,
    unemployment: 4.2, lifeExpectancy: 67.7, fertility: 2.0,
    gdpPcSeries: [1600, 1710, 1980, 2010, 2100, 1930, 2250, 2390, 2560, 2680],
    note: "World's most populous country since 2023 and its fastest-growing large economy.",
  },
  {
    id: "chn", name: "China", region: "East Asia", code: "CN",
    population: 1419.0, gdp: 18865, gdpPerCapita: 13300, growth: 5.0, inflation: 0.2,
    unemployment: 5.1, lifeExpectancy: 78.9, fertility: 1.2,
    gdpPcSeries: [8060, 8140, 8800, 9970, 10210, 10590, 12550, 12720, 12650, 13300],
    note: "Second-largest economy; consumer prices were nearly flat in 2024.",
  },
  {
    id: "usa", name: "United States", region: "North America", code: "US",
    population: 340.1, gdp: 29174, gdpPerCapita: 85770, growth: 2.8, inflation: 2.9,
    unemployment: 4.0, lifeExpectancy: 78.4, fertility: 1.6,
    gdpPcSeries: [56800, 58000, 60100, 63000, 65200, 63500, 70200, 76300, 80800, 85770],
    note: "Largest economy in the world; GDP per capita is the highest in this atlas.",
  },
  {
    id: "jpn", name: "Japan", region: "East Asia", code: "JP",
    population: 124.1, gdp: 4026, gdpPerCapita: 32450, growth: -0.1, inflation: 2.7,
    unemployment: 2.5, lifeExpectancy: 84.0, fertility: 1.2,
    gdpPcSeries: [34800, 38400, 38300, 39400, 40800, 40100, 39800, 33900, 33700, 32450],
    note: "Oldest large population in the atlas and the longest life expectancy.",
  },
  {
    id: "deu", name: "Germany", region: "Western Europe", code: "DE",
    population: 84.6, gdp: 4592, gdpPerCapita: 54290, growth: -0.2, inflation: 2.2,
    unemployment: 3.4, lifeExpectancy: 81.7, fertility: 1.4,
    gdpPcSeries: [41200, 42500, 44400, 47600, 46200, 46700, 51200, 48600, 52600, 54290],
    note: "Europe's largest economy; output shrank slightly for a second year in 2024.",
  },
  {
    id: "bra", name: "Brazil", region: "South America", code: "BR",
    population: 216.4, gdp: 2171, gdpPerCapita: 10030, growth: 3.4, inflation: 4.4,
    unemployment: 6.6, lifeExpectancy: 75.9, fertility: 1.6,
    gdpPcSeries: [8840, 8720, 9900, 9030, 8840, 6800, 7500, 9500, 10000, 10030],
    note: "Largest economy in South America; growth beat expectations in 2024.",
  },
  {
    id: "nga", name: "Nigeria", region: "West Africa", code: "NG",
    population: 232.7, gdp: 188, gdpPerCapita: 807, growth: 3.4, inflation: 32.5,
    unemployment: 5.4, lifeExpectancy: 52.7, fertility: 4.9,
    gdpPcSeries: [2710, 2180, 1990, 2220, 2230, 2090, 2070, 2140, 1600, 807],
    note: "Africa's most populous country. Dollar GDP fell in 2024 after the naira's devaluation.",
  },
  {
    id: "gbr", name: "United Kingdom", region: "Northern Europe", code: "GB",
    population: 69.1, gdp: 3588, gdpPerCapita: 51900, growth: 1.1, inflation: 2.5,
    unemployment: 4.3, lifeExpectancy: 81.0, fertility: 1.5,
    gdpPcSeries: [44000, 42000, 40000, 43000, 42400, 39700, 47300, 45600, 49000, 51900],
    note: "Services-led economy; inflation fell back close to target in 2024.",
  },
  {
    id: "fra", name: "France", region: "Western Europe", code: "FR",
    population: 66.6, gdp: 3130, gdpPerCapita: 47000, growth: 1.1, inflation: 2.0,
    unemployment: 7.4, lifeExpectancy: 83.3, fertility: 1.6,
    gdpPcSeries: [37600, 38500, 39900, 41600, 40600, 39000, 43500, 41000, 44000, 47000],
    note: "Second-largest economy in the European Union; among the longest-lived populations.",
  },
  {
    id: "aus", name: "Australia", region: "Oceania", code: "AU",
    population: 27.0, gdp: 1772, gdpPerCapita: 65600, growth: 1.0, inflation: 3.2,
    unemployment: 4.0, lifeExpectancy: 83.4, fertility: 1.6,
    gdpPcSeries: [52500, 54500, 55000, 57000, 55600, 52000, 60000, 65500, 64500, 65600],
    note: "Resource-rich economy with one of the highest GDP per capita figures in the atlas.",
  },
  {
    id: "can", name: "Canada", region: "North America", code: "CA",
    population: 40.1, gdp: 2242, gdpPerCapita: 55900, growth: 1.5, inflation: 2.4,
    unemployment: 6.3, lifeExpectancy: 81.6, fertility: 1.3,
    gdpPcSeries: [43500, 42300, 45300, 46300, 46200, 43300, 52200, 55300, 53400, 55900],
    note: "Population passed 40 million in 2023, the fastest growth in the G7.",
  },
  {
    id: "mex", name: "Mexico", region: "North America", code: "MX",
    population: 130.9, gdp: 1848, gdpPerCapita: 14120, growth: 1.5, inflation: 4.7,
    unemployment: 2.6, lifeExpectancy: 75.4, fertility: 1.8,
    gdpPcSeries: [9600, 9000, 9200, 9800, 9900, 8600, 10000, 11400, 13100, 14120],
    note: "Second-largest economy in Latin America; the United States' largest trading partner.",
  },
  {
    id: "kor", name: "South Korea", region: "East Asia", code: "KR",
    population: 51.7, gdp: 1712, gdpPerCapita: 33120, growth: 2.0, inflation: 2.3,
    unemployment: 2.8, lifeExpectancy: 83.5, fertility: 0.7,
    gdpPcSeries: [27800, 29000, 31000, 33000, 31800, 31400, 34800, 32400, 33100, 33120],
    note: "World's lowest fertility rate and one of the longest life expectancies.",
  },
  {
    id: "vnm", name: "Vietnam", region: "South-East Asia", code: "VN",
    population: 101.0, gdp: 476, gdpPerCapita: 4720, growth: 7.1, inflation: 3.6,
    unemployment: 2.2, lifeExpectancy: 74.7, fertility: 1.9,
    gdpPcSeries: [2100, 2300, 2400, 2600, 2800, 2800, 3700, 4100, 4300, 4720],
    note: "One of Asia's fastest-growing economies; GDP per capita more than doubled since 2015.",
  },
  {
    id: "egy", name: "Egypt", region: "North Africa", code: "EG",
    population: 116.5, gdp: 380, gdpPerCapita: 3260, growth: 2.4, inflation: 33.9,
    unemployment: 7.2, lifeExpectancy: 70.2, fertility: 2.8,
    gdpPcSeries: [3600, 3600, 3500, 3000, 3200, 3600, 4300, 4400, 3900, 3260],
    note: "Most populous Arab country; inflation ran above 30% in 2024.",
  },
];

export function countryById(id) {
  return COUNTRIES.find((c) => c.id === id) || null;
}

export function indicatorByKey(key) {
  return INDICATORS.find((i) => i.key === key) || INDICATORS[0];
}

export function sortedBy(key, descending = true) {
  const copy = [...COUNTRIES];
  copy.sort((a, b) => (descending ? b[key] - a[key] : a[key] - b[key]));
  return copy;
}

export function totalPopulation() {
  return COUNTRIES.reduce((sum, c) => sum + c.population, 0);
}

export function totalGdp() {
  return COUNTRIES.reduce((sum, c) => sum + c.gdp, 0);
}
