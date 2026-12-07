# QA Report & Acceptance Test Matrix

> **Reporting Rule**: Only locally executed automated checks are marked `PASSED`. Live Shopify storefront, checkout, payment, and channel tests requiring `uzwfaw-ha.myshopify.com` authorization are explicitly marked `PENDING_STORE_ACCESS`.

## 1. Executed Automated Checks (Local Environment)

| Check | Command / Script | Result | Notes |
| :--- | :--- | :--- | :--- |
| Theme Directory & Required Files | `npm run validate:theme` | Executed (see log) | Verifies all OS 2.0 folders, `layout/theme.liquid`, templates, assets, and schemas |
| Template -> Section & Block Integrity | `npm run validate:theme` | Executed (see log) | Verifies all `templates/*.json` reference existing sections/blocks |
| Bangla (`bn.json`) Key Parity | `npm run validate:theme` | Executed (see log) | Verifies `fabrician.*` keys present in `locales/bn.json` |
| Secret & Metadata Scan | `npm run validate:theme` | Executed (see log) | Scans for `shpat_`, `EAA*`, and `.DS_Store` |
| 53-SKU Media Audit | `catalog-migration/fariza-53-sku-reconciliation.json` | PASSED (53/53) | Verified all 53 primary `.webp` assets on disk (`0` missing) |
| Reference Prototype Lint & Build | `npm run lint` & `npm run build` | PASSED | Vite + React + TypeScript reference app compiles cleanly |

## 2. Live Store Acceptance Matrix (`uzwfaw-ha.myshopify.com`)

| Test Case | Status | Required Evidence / Dependency |
| :--- | :--- | :--- |
| `shopify theme info` & store identity verification | `PENDING_STORE_ACCESS` | Authenticated Shopify CLI session |
| `shopify theme check` on live CLI | `PENDING_STORE_ACCESS` | Shopify CLI installation in CI or local workstation |
| Unpublished theme upload & preview URL test | `PENDING_STORE_ACCESS` | Upload `fabrician-shopify-theme.zip` as unpublished theme |
| Brand Hub hides unpublished brands (Star Kit) | `PENDING_STORE_ACCESS` | Verify on unpublished preview URL |
| Fariza's Territory scoped CSS isolation | `PENDING_STORE_ACCESS` | Verify `/pages/farizas-territory` vs global chrome |
| Collection filtering & sorting (Search & Discovery) | `PENDING_STORE_ACCESS` | Import 53-SKU CSV + verify collections |
| Product variant selection, Cart API & Checkout | `PENDING_STORE_ACCESS` | Test `/cart/add.js`, quantity updates, and Checkout |
| End-to-end COD test order & notification | `PENDING_STORE_ACCESS` | Authorized store order test on `uzwfaw-ha.myshopify.com` |
| Native contact form & newsletter submission | `PENDING_STORE_ACCESS` | Verify email delivery in Shopify Admin |
| Bangla (`bn`) locale rendering & mobile viewports (320px–1920px) | `PENDING_STORE_ACCESS` | Test on iOS Safari & Android Chrome via preview URL |
| Meta Pixel & GA4 non-duplication check | `PENDING_STORE_ACCESS` | Verify with Meta Pixel Helper & Tag Assistant |
