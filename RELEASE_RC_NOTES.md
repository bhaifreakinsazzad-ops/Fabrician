# Fabrician Flagship release candidate — 2026-12-07

Baseline: f4cf3fc5baf89a1f9fd7ac10416c62447ad5711d. This branch hardens the native Horizon-based theme without publishing it or changing merchant data.

## Changes
- Replaced unsupported Liquid ternary in the hero with explicit Liquid assignments.
- Living Gallery uses valid native product forms, actual variants, localized routes, keyboard tabs, empty-collection hiding, and accessible status messages; cart mutations read back the authoritative cart and dispatch the Horizon-compatible event contract.
- Complete the Look uses the same cart path, does not silently skip invalid selected variants, and is hidden when JavaScript is unavailable.
- Fariza brand links target its own collection, and missing brand pages no longer generate broken product badge destinations. New brands do not inherit Fariza's logo in the editorial fallback.
- Removed unsupported manufacturing claims from default home and announcement copy.
- Enabled Organization/Breadcrumb metadata without duplicating Horizon product schema.
- CI no longer requires a missing npm lockfile or builds the unrelated prototype; correct Theme Check inputs and fresh native ZIP artifact after checks.

## Import
Download the **Fabrician-Flagship-RC** artifact for this branch from GitHub Actions only after the workflow is green. Extract the artifact wrapper; upload its inner Fabrician-Flagship-RC.zip to Shopify Admin > Online Store > Themes > Add theme > Upload zip file, as unpublished. The older root fabrician-shopify-theme.zip is a baseline artifact and must not be used for this revision.
If CI is unavailable, from a checkout of this branch run node scripts/validate-shopify-theme.mjs, node --test scripts/test-fabrician-gallery.mjs, shopify theme check --path shopify-theme and shopify theme package --path shopify-theme. Use the resulting native theme ZIP, not the repository ZIP.

## Remaining merchant gates
Confirm store, theme preview, actual product import and images, approved prices/inventory, published collection/pages/menu, BDT, COD/payment/shipping, policies, real checkout, consent and Meta/Google event deduplication. Star Kit remains hidden pending approved catalog and official identity. Run the existing bootstrap only after reviewing its API version, scopes, publication behavior and merchant authorization. No production merchant writes were made by this review.

## Follow-up validation and import reconciliation
- Preserved bundled locale translations; filled missing custom Fabrician keys with English fallbacks in languages other than English and Bangla (not claimed as translated).
- Corrected two invalid Horizon preset select values.
- Shopify Admin read-only snapshot: Fabrician, fabrician.store / uzwfaw-ha.myshopify.com, BDT, 29 product records: 18 existing Active Fariza fashion SKUs and 11 Draft Fabrician hoodies. 35 Fariza accessories are absent from this snapshot. Use only `catalog-migration/shopify-missing-accessories-import.csv` for add-only import; do not reimport all 53 or overwrite live products. Recheck before import.
- Catalog images are pinned to 60bdeab49f8e3692f7eb725c4f456d1563388922; Shopify ingestion remains to be verified. Metafields use documented product.metafields.namespace.key headers, with definitions required first.
- Bootstrap defaults to dry run and creates new pages/brand entries unpublished; it never activates products. Existing resources are preserved. Admin API calls and scopes still require merchant-authorized testing.
