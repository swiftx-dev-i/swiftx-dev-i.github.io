# SwiftX Money rate page

A public page with today's kyat and baht rates and a rate history chart.
Live at https://swiftx-dev-i.github.io

## Run it

| Command | What it does |
|---|---|
| `npm install` | Install packages |
| `npm run dev` | Start the page on your computer |
| `npm run check` | Lint, test and build, the same as GitHub does |

## Where the data comes from

| Data | Source |
|---|---|
| Today's rates | First tab of the Google Sheet |
| New history | `History` tab, filled by the sheet's own script |
| Old history (25 Nov to 24 Dec 2026) | `public/history.json` |

The last loaded rates are kept in the browser, so a repeat visit shows them at once.

## Chart

Drawn with [Lightweight Charts](https://github.com/tradingview/lightweight-charts) by TradingView (Apache 2.0). Its licence asks for a TradingView credit, so keep the small logo on the chart.

Each candle is one Bangkok day. It opens at the last rate of the day before and closes at the last rate of that day. High and low come from every change saved in the `History` tab.

## Folders

```
src/
  main.jsx            starts the page
  app/                puts the features together on the page
  config/site.js      sheet id, LINE link, Messenger link
  features/
    rates/            everything about rates
      api/            loads data from the sheet
      components/     what you see
      hooks/          React state
      utils/          plain functions: candles, dates, text, cache, chart colours
      constants.js    currency pairs, ranges, time zone
    contact/          LINE and Messenger buttons
  shared/             small parts that any feature can use
    ui/
    hooks/
  styles/             colours, fonts, shimmer
```

## Rules

- `app` can use `features` and `shared`.
- A feature can use `shared` and `config`, never another feature.
- `shared` never uses a feature.
- A test sits beside the file it tests: `days.js` and `days.test.js`.
- Import with `@/`, for example `@/shared/ui/Tabs.jsx`.

ESLint checks the import rules. For a new feature, add its folder and its own rule in `eslint.config.js`.

## Publish

Push to `main`. GitHub runs lint, tests and build, then publishes. If a check fails, the live page stays as it was.
