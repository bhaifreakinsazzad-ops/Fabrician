# Architecture & Tracked Release Issue Register

## 1. Platform Architecture Decision

Fabrician runs on **Shopify Online Store 2.0** (`shopify-theme/`) using native Liquid, JSON templates, theme blocks, Shopify Cart API (`/cart/add.js`), Shopify Predictive Search, Shopify Search & Discovery facets, and Shopify Checkout.

The existing React 19 + Vite application (`src/`) is retained solely as the v1 visual reference prototype. It is **not** deployed as the production Shopify storefront.

## 2. Theme Layer Breakdown

- **Foundation**: Shopify Horizon 3.5.1 recovered from baseline `Fabtician-theme.zip`.
- **Design Tokens**: `assets/fabrician-tokens.css` & `assets/fabrician-flagship.css`.
- **Progressive JS**: `assets/fabrician-living-gallery.js` (Living Fashion Gallery & Complete the Look multi-item Cart API controller; degrades gracefully to native product links).
- **Custom Sections**:
  - `sections/fabrician-brand-hub.liquid` ("Our Houses" driven by `shop.metaobjects.brand.values` or merchant blocks, filtering out unpublished/draft houses).
  - `sections/fabrician-brand-editorial.liquid` (Brand-scoped showcase using `[data-brand-scope="<handle>"]`).
  - `sections/fabrician-living-gallery.liquid` (Tab-switched collection showcase with real variant selection and Cart API quick add).
  - `sections/fabrician-complete-look.liquid` (Cross-brand pairings checking real variant availability).
  - `sections/fabrician-trust-bar.liquid` (Configurable service assurance grid).
  - `sections/fabrician-campaign-hero.liquid` (UTM-ready campaign landing hero guarding against draft/unavailable products).
  - `sections/fabrician-contact-form.liquid` (Native `{% form 'contact' %}` with verified channel visibility guards).
- **Custom Blocks & Snippets**: `blocks/fabrician-brand-badge.liquid`, `blocks/fabrician-product-truth.liquid`, `snippets/fabrician-structured-data.liquid`.

## 3. Tracked Release Issue Register (v1 Prototype -> v2 Flagship)

| Issue ID | Severity | Affected File | Root Cause | Planned Solution | Status | Test Evidence | Remaining External Dependency |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ISS-001` | Critical | `src/context/StoreContext.tsx` | Client `localStorage` cart & simulated checkout | Replaced in `shopify-theme/` with native Shopify Cart API & checkout | Implemented in theme | `validate:theme` passes | Live checkout test on `uzwfaw-ha.myshopify.com` |
| `ISS-002` | Critical | `src/data/catalog.ts` | 8 hardcoded sample products & USD prices | Reconciled 53-SKU CSV (`catalog-migration/shopify-products-import.csv`) | Implemented | CSV generated (53/53 SKUs, 0 missing images) | Import into `uzwfaw-ha.myshopify.com` & seller approval |
| `ISS-003` | Critical | `src/components/CartDrawer.tsx` | Client-side hardcoded `ATELIER10` discount | Removed from Shopify theme; use Shopify Discounts admin | Implemented | Verified absent in `shopify-theme/` | Create approved discounts in Shopify Admin |
| `ISS-004` | High | `src/App.tsx` | Hash routing (`#/products/...`) | Replaced with native Shopify locale-aware URLs | Implemented | Template & route links verified | Publish navigation menus in Shopify Admin |
| `ISS-005` | High | `src/components/ContactView.tsx`, `Footer.tsx` | Simulated contact & newsletter forms | Replaced with native `{% form 'contact' %}` and Horizon newsletter form | Implemented | Verified in `fabrician-contact-form.liquid` | End-to-end submission test on live preview |
| `ISS-006` | High | `src/components/ProductDetailView.tsx` | Simulated `instantOrderDone` & fallback product | Native Shopify `product-information` + `fabrician-product-truth` disclosures | Implemented | Verified in `templates/product.json` | Populate product metafields on Shopify store |
| `ISS-007` | Medium | `shopify-theme/locales/` | Missing Bangla translation file (`bn.json`) | Added complete `locales/bn.json` + Noto Sans Bengali font | Implemented | `validate:theme` confirms key parity | Enable Bangla language in Shopify Markets |
| `ISS-008` | Medium | `shopify-theme/sections/` | No multi-brand metaobject/scoped styling layer | Added Brand Hub, scoped Brand Editorial, and `brand-metaobject-definition.json` | Implemented | Scoped CSS verified | Create `brand` metaobject definition in Shopify Admin |
