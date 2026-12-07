# Fariza's Territory — 53-SKU Catalog Migration & Reconciliation Report

Source baseline reconciled from `notrealenginellc/Fariza-s-Territory` (`assets/js/catalogData.js` & `docs/SELLER_53_SKU_LEDGER.csv`).

## 1. Summary Totals

- **Total Collections**: 8
- **Total Verified SKUs**: 53 (18 Fashion + 35 Accessories)
- **Primary Product Images Verified on Disk**: 53 / 53 (`0` missing primary images)
- **Generated Shopify Import File**: `catalog-migration/shopify-products-import.csv`
- **Generated Reconciliation Ledger**: `catalog-migration/fariza-53-sku-reconciliation.json`

| Collection | Pillar | SKU Range | Count |
| :--- | :--- | :--- | :---: |
| Aarong — Seller Label | Fashion | `CAT-001` | 1 |
| Alfi Boutique | Fashion | `CAT-002` – `CAT-003` | 2 |
| Mome Boutique | Fashion | `CAT-004` – `CAT-007` | 4 |
| Zam Zam Swiss Lawn | Fashion | `CAT-008` – `CAT-013` | 6 |
| Cotton Mirror & Embroidery | Fashion | `CAT-014` – `CAT-018` | 5 |
| Decorative Mirrors | Accessories | `FT-HM-001` – `FT-HM-005` | 5 |
| Pendants & Jewelry | Accessories | `FT-JWL-001` – `FT-JWL-019` | 19 |
| Bangles & Accessories | Accessories | `FT-BA-001` – `FT-BA-011` | 11 |

## 2. Catalog Truth & Discrepancy Safeguards Enforced

1. **Draft Safety Gate**: All 53 SKUs export with `Status = draft` and `Published = FALSE` until seller pricing and physical stock counts are approved in Shopify Admin.
2. **No Artificial Apparel Sizes**: Unstitched three-piece garments (`CAT-001` – `CAT-018`) retain `Title / Default Title` without fabricated `XS/S/M/L/XL` variants.
3. **`CAT-001` Seller-Label Distinction**: Preserves `Aarong — Seller Label` notice; explicitly avoids claiming official Aarong affiliation.
4. **`CAT-012` & `CAT-013` Pricing Discrepancy**: Provisional reference prices (`BDT 1800` and `BDT 1650`) are flagged in `fariza-53-sku-reconciliation.json` for seller confirmation prior to activation.
5. **`FT-JWL-001`, `FT-JWL-002`, `FT-JWL-005` Grouping Verification**: Tagged and disclosed in `custom.included_items` so the seller verifies exact included pieces in each photographed grouping before publishing.
6. **`FT-BA-001` Selling Unit**: Disclosed strictly as **1 single chosen bangle (`per bangle`)** at `BDT 219` suggested price — never the full photographed multi-tier tray.
7. **`FT-BA-011` Colorway Pair Unit**: Disclosed strictly as **1 chosen-color pair (2 bangles)** (`per pair`) rather than all four pictured colorways.
8. **AI Styling Previews**: Where `CAT-001` – `CAT-018` have an optional `aiStylingPreview`, only the genuine studio photograph (`main.webp`) is assigned as primary image `1`, with an explicit `custom.image_disclosure`.

## 3. External Dependencies Remaining

- **Private Google Drive Approval Workbook** (`1BuAaLs-mOETmzYBIl-n68gBRVrTrZDdu`) and Drive media archive (`1V0qXX4McHfOEnBHKCeXRoenaeZMBqxTo`) returned authentication walls when fetched anonymously. Final seller-approved price adjustments and inventory counts from that workbook must be applied before switching `Status` from `draft` to `active`.
