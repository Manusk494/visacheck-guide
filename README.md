# VisaCheck Guide — Static Programmatic Visa Checker MVP

Zero-dependency static site generator built with Node.js (ESM) for Cloudflare Pages free tier.

## Structure
- `config/site.json` — Brand name, base URL (`https://visacheck-guide.pages.dev`), optional GA4 Measurement ID, contact email, dataset citation.
- `config/affiliates.json` — Centralized partner links for iVisa, Airalo, Saily, and SafetyWing (falls back to official homepages until `affiliateUrl` is populated).
- `scripts/fetch-data.mjs` — Downloads `imorte/passport-index-data` into local `data-cache/` (gitignored, never deployed publicly).
- `scripts/build.mjs` — Compiles the full static site into `site-out/` (~2,850 files, well below Cloudflare Pages' 20,000-file limit).
- `scripts/verify.mjs` — Validates file counts, sizes, JSON-LD schemas, internal links, sitemaps, absence of raw CSVs, and 100% accuracy of the 39,402-pair client lookup.

## Commands
```bash
npm run fetch-data   # Refresh dataset snapshot in data-cache/
npm run build        # Generate static site into site-out/
npm run verify       # Run full technical & SEO verification
```

## Data Attribution
Visa status facts are compiled from [imorte/passport-index-data](https://github.com/imorte/passport-index-data) (derived from publicly accessible information on Passport Index). Raw CSV datasets are not redistributed in `site-out/`.
