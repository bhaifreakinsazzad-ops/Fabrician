# Release Acceptance Checklist

## Technical Gates
- [x] Complete native Shopify OS 2.0 theme built in `shopify-theme/`
- [x] Upload-ready ZIP generated (`fabrician-shopify-theme.zip`) with native folders at root
- [x] All 53 Fariza's Territory SKUs reconciled (`catalog-migration/shopify-products-import.csv`)
- [x] Draft status enforced on unapproved SKUs; no invented apparel sizes on unstitched 3-pieces
- [x] Scoped co-brand CSS (`[data-brand-scope]`) prevents global theme leakage
- [x] Bangla (`locales/bn.json`) & Bengali font (`Noto Sans Bengali`) wired
- [x] Automated validation (`scripts/validate-shopify-theme.mjs`) and GitHub Actions CI created
- [ ] `shopify theme check` passed via Shopify CLI
- [ ] Unpublished preview theme tested across 320px–1920px viewports

## Commercial Gates (Merchant / Store Admin Required)
- [ ] Store identity verified (`uzwfaw-ha.myshopify.com`)
- [ ] Seller approval workbook reconciled (`CAT-012`, `CAT-013`, `FT-JWL-001/002/005`, `FT-BA-001`, `FT-BA-011`)
- [ ] Approved SKUs populated with verified inventory and set to `Active`
- [ ] BDT currency, Bangladesh shipping rates, and COD/payment providers verified
- [ ] Legal policies, contact details, and domain SSL verified
- [ ] Real end-to-end test order completed and logged
- [ ] Meta & Google sales channels verified with zero duplicate events
- [ ] Merchant authorization recorded prior to publishing live theme
