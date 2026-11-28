# Metrix

Convert between units without opening a search page. Pick a category, change the value, or just type `5 km to mi`.

![Metrix](docs/screenshots/convert.png)

## How it works
`src/units.js` stores each unit as a factor to its category base, so any unit converts to any other in the same category. Temperature uses Kelvin as a hub because its scales are offset, not just scaled. Decimal (GB) and binary (GiB) data units are kept separate. Mixing categories or using an unknown unit gives a clear error.

## Tests
Known conversions, temperature fixed points, a round trip over every pair of units, rejected input, number formatting and the text query parser.

## Run
```
npm test
npm start   # http://localhost:8814
```
