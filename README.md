# FABRICIAN — The House of Many Identities (Flagship v2.0)

Repository for the **Fabrician** multi-brand fashion and lifestyle Shopify Online Store 2.0 platform (`uzwfaw-ha.myshopify.com`), preserving the v1 React/Vite visual prototype alongside the release-candidate Shopify theme, 53-SKU Fariza's Territory catalog migration package, and operational launch documentation.

## Repository Structure

- `shopify-theme/` — Native Shopify Online Store 2.0 theme (Horizon 3.5.1 foundation + Fabrician multi-brand sections, blocks, snippets, CSS tokens, progressive JS, and `en.default.json` + `bn.json` localization).
- `fabrician-shopify-theme.zip` — Original baseline theme archive (do not use for the revised branch; download current CI artifact instead) with native theme folders (`assets/`, `blocks/`, `config/`, `layout/`, `locales/`, `sections/`, `snippets/`, `templates/`) at the ZIP root.
- `catalog-migration/` — Reconciled 53-SKU Fariza's Territory Shopify CSV (`shopify-products-import.csv`), reconciliation report (`fariza-53-sku-reconciliation.json`), and GraphQL schema definitions (`brand-metaobject-definition.json`, `product-metafield-definitions.json`).
- `src/` — Preserved React 19 / TypeScript / Tailwind / Vite v1 visual reference prototype.
- `scripts/validate-shopify-theme.mjs` — Automated integrity validator for JSON configs, template-to-section references, locale parity, and security hygiene.
- `.github/workflows/shopify-theme-ci.yml` — Automated CI pipeline for linting, theme validation, Shopify Theme Check, and release ZIP packaging.

## Quick Commands

```bash
npm run validate:theme   # Validate Shopify theme structure, JSON, templates, and locales
npm run lint             # Lint TypeScript/React reference prototype
npm run build            # Build reference prototype
npm run dev              # Run reference prototype on port 3000
```

## Documentation Index

- `ARCHITECTURE.md` — System architecture, OS 2.0 design, and v1 prototype issue register
- `BRAND_SYSTEM.md` — Fabrician design tokens and co-brand CSS isolation (Fariza's Territory, Star Kit)
- `CATALOG_MIGRATION.md` — 53-SKU Fariza's Territory reconciliation and discrepancy audit
- `SHOPIFY_ADMIN_SETUP.md` — Step-by-step store provisioning, Markets/BDT, shipping, payments, and legal pages
- `ADVERTISING_SETUP.md` — Meta/Google channel configuration, COD measurement, and hero-product campaign briefs
- `QA_REPORT.md` — Executed automated checks vs. pending live-store QA matrix
- `RELEASE_CHECKLIST.md` — Technical & commercial launch gates
- `DEPLOYMENT_AND_ROLLBACK.md` — Shopify CLI unpublished deployment, verification, and rollback runbook

## Current release candidate
See [RELEASE_RC_NOTES.md](RELEASE_RC_NOTES.md). Use the current green CI artifact's inner Shopify theme ZIP. Existing Shopify product records must be reconciled by SKU before import; use the missing-accessories-only CSV for the 35 absent items.
