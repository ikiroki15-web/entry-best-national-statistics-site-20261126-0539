# StatAtlas — National Statistics Explorer

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ikiroki15-web/entry-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ikiroki15-web/entry-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

StatAtlas is an original, offline national statistics site: sixteen countries,
eight headline indicators, sourced figures and charts drawn from the data.
It runs from static files in `app/` — no build step, no network request —
on desktop Chrome and on a phone.

## What it does

- **Overview** — search for a country, sort the full table by any indicator,
  see the largest economies in a bar chart and the fastest growers at a glance.
- **Compare** — pick two to four countries and one indicator; the chart and
  the table update together.
- **Country pages** — every figure for one country, its ten-year GDP per
  capita line, and its rank among the sixteen on each indicator.
- **Trends** — draw several countries' ten-year GDP per capita lines together
  and rank any indicator.
- **About the data** — where every figure comes from, how it was chosen, and
  what the atlas deliberately leaves out.

Figures are rounded values from the World Bank World Development Indicators
(2024 edition), the IMF World Economic Outlook (October 2025) and UN World
Population Prospects 2024. Each figure on the site carries its source and year.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts`.

## Layout

- `main.ts` — the entry program
- `serve.ts` — local static server for testing
- `app/index.html` — the page shell
- `app/style.css` — the site's styles
- `app/data.js` — the sixteen countries and their figures
- `app/charts.js` — canvas bar, line and rank charts (no library)
- `app/views.js` — the router and every page
- `app/main.js` — bootstrap
- `screenshots/` — three real renders of the running site
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT — see `LICENSE`.
