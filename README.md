# Chongqing Travel Open Data (2026)

Open, structured JSON and CSV dataset for travelers, developers, and researchers working on Chongqing, China:

- **`data/places.json` & `data/places.csv`** — 12 Chongqing landmarks, transit hubs, and day-trip visitor centres with exact Chinese entrance names (resolving multi-level street entrances such as Hongyadong 11F vs. 1F and Kuixinglou 1F = 22F plaza), Chinese street addresses, WGS-84 coordinates verified from Amap pins, metro exits, and Amap share URLs.
- **`data/visa-free-2026.json`** — Machine-readable reference for China's 240-hour (10-day) visa-free transit eligibility (57 countries, CKG Jiangbei Airport port rule vs. railway/cruise exclusions, 00:00 next-day clock rule) and the 49-country unilateral 30-day visa-free entry notice extended through 31 December 2028 (plus Brunei and mutual-exemption notes).
- **`data/taxi-cards.json`** — Bilingual Chinese/English taxi address cards and common driver phrases ready for mobile UI or offline travel apps.

## Quick Validation

Run the offline integrity check (reads local JSON/CSV files only, no network calls):

```bash
npm run validate
```

The validator checks:
- 12 Chongqing places with non-empty Chinese names/addresses and coordinates inside Chongqing bounds (`lat` 28.5–31.5, `lng` 105.0–109.5)
- Matching row count in `data/places.csv`
- 57 unique nationalities in `transit240hCountries` and 49 unique nationalities in `unilateral30dCountries`
- 12 bilingual entries in `data/taxi-cards.json`

## Interactive Web Tools & Guides

Maintained by **Tikan Travel (Chongqing Local Tours)** (`https://chongqinglocaltours.com/`). We publish interactive web tools powered by this dataset:

- [Chongqing 240-hour visa-free transit checker](https://chongqinglocaltours.com/travel-tips/visa-free-transit-chongqing/) — test your passport, arrival port (CKG vs. rail/cruise), and 240-hour departure deadline.
- [Printable Chongqing bilingual taxi cards](https://chongqinglocaltours.com/travel-tips/chongqing-taxi-cards/) — full-screen Chinese driver cards for landmarks and custom hotels.
- [2026 Chongqing travel cost index](https://chongqinglocaltours.com/travel-tips/chongqing-trip-cost/) — itemized RMB/USD daily budgets, transit fares, and attraction ticket tables.
- [Chongqing private tours & local guides](https://chongqinglocaltours.com/) — English-speaking private city and day tours in Chongqing.

## Disclaimer & License

Maintained by Tikan Travel (Chongqing Local Tours) as an open reference dataset. **Not an official government source**; always confirm current entry policies with the National Immigration Administration (12367 helpline) or your operating airline before travel.

- Code (`scripts/`): [MIT License](./LICENSE)
- Datasets (`data/`): [CC BY 4.0](./LICENSE-DATA) (attribution to `Tikan Travel — chongqinglocaltours.com`)
