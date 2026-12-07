# Shopify Admin Setup & Store Provisioning Guide

Target Store: `uzwfaw-ha.myshopify.com`

Because this environment does not have authenticated Shopify Admin API tokens or Shopify CLI access, execute the following provisioning steps inside Shopify Admin before switching products or themes live.

## 1. Store Identity, Currency & Localization
- Confirm store name is **Fabrician** and primary currency is **BDT** (`Settings -> Store details`).
- Enable **English** (default) and **Bangla (বাংলা)** in `Settings -> Languages` to activate `locales/bn.json`.
- Configure **Shopify Markets** for Bangladesh (and any future international markets). Do not rely on static JS currency conversion.

## 2. Automated Provisioning Script (Recommended)
To provision the `brand` metaobject definition, all 14 `custom.*` product metafields, Fariza's Territory brand entry, Online Store pages, and smart collections in one idempotent pass (after verifying store identity):
```bash
node scripts/shopify-bootstrap.mjs --dry-run
SHOPIFY_STORE_DOMAIN=uzwfaw-ha.myshopify.com SHOPIFY_ADMIN_TOKEN=shpat_your_token npm run bootstrap:shopify
```
*(Or create them manually in Shopify Admin using `catalog-migration/brand-metaobject-definition.json` and `catalog-migration/product-metafield-definitions.json`.)*
- Add **Fariza's Territory** entry with `launch_ready = true`; keep **Star Kit** unpublished (`launch_ready = false`) until approved assets arrive.

## 3. Catalog Import & Collections
- Import `catalog-migration/shopify-products-import.csv` (`Products -> Import`). All 53 SKUs import safely as `Draft`.
- Upload high-resolution product galleries into Shopify Files/Media if migrating away from GitHub raw asset URLs.
- Create the 8 automated collections matching `collection:<slug>` tags or Product Types, plus a master `all` / Featured collection.
- Reconcile seller approvals for `CAT-012`, `CAT-013`, `FT-JWL-001/002/005`, `FT-BA-001`, and `FT-BA-011`, enter verified inventory quantities, and set approved items to `Active`.

## 4. Navigation Menus & Pages
- Create pages in `Online Store -> Pages` and assign templates:
  - `our-brands` -> `page.brands`
  - `farizas-territory` -> `page.brand-farizas-territory`
  - `about` -> `page.about`
  - `contact` -> `page.contact`
  - Campaign destinations -> `page.campaign`
- Configure `main-menu` in `Content -> Menus`: Shop, Our Brands, Fashion, Accessories, New Arrivals, Collections, Contact.
- Configure `footer` policy links in `Settings -> Policies` (Privacy Policy, Terms of Service, Refund & Return Policy, Shipping Policy).

## 5. Shipping Profiles & Payments (Bangladesh-First)
- Verify and configure shipping rates in `Settings -> Shipping and delivery`:
  - Confirm with merchant whether Fariza's Territory reference rates (**BDT 80 Inside Dhaka**, **BDT 150 Outside Dhaka**, **Free shipping >= BDT 3,000**) apply across Fabrician or per-location/brand fulfillment profile.
- Enable **Cash on Delivery (COD)** under `Settings -> Payments -> Manual payment methods` only after confirming fulfillment/verification workflow.
- Configure and test any approved local digital payment gateway (e.g., SSLCommerz / bKash / Nagad) through supported Shopify payment providers before claiming live online payment support.
