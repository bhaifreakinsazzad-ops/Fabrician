# Fabrician Brand System — The House of Many Identities

## 1. Master Brand: FABRICIAN — Made in Bangladesh

- **Official Crest & Wordmark**: `shopify-theme/assets/fabrician-official-logo.png` (Brushed Heritage Gold monogram with Jamdani woven ribbon + *FABRICIAN — Made in Bangladesh*).
- **Palette** (`assets/fabrician-tokens.css` & `config/settings_data.json`):
  - Alabaster Ivory: `#FAF8F4`
  - Deep Obsidian: `#141210`
  - Jamdani Espresso: `#23170D`
  - Heritage Gold (Primary): `#8C6423`
  - Brushed Gold (Highlight): `#D8B36A`
  - Champagne Mist: `#F2ECE1`
  - Warm Linen Border: `#E8E0D2`
- **Typography**:
  - Display / Headings: `Cormorant Garamond`
  - Body Copy: `Assistant`
  - Bangla Storefront: `Noto Sans Bengali` (loaded with `display=swap` and applied automatically under `html[lang^="bn"]`)
- **UI Grammar**: Transparent-to-solid obsidian sticky header with brushed gold crest, editorial serif display headings, pill-shaped primary CTAs (`37px` radius), rectangular product imagery (`0px` radius), and 24px circular swatches.

## 2. Co-Brand Isolation Architecture

Brand-specific visual identities are strictly scoped to `[data-brand-scope="<brand_handle>"]` containers so co-brands never mutate global header, cart, checkout, or other brand pages.

### Co-Brand 1: Fariza's Territory (`farizas-territory`)
- **Status**: Launch preparation (53 SKUs pending seller price/stock sign-off in Draft).
- **Scoped Palette** (`[data-brand-scope="farizas-territory"]`):
  - Parchment Cream: `#FDF0DD`
  - Obsidian: `#1E1D1C`
  - Caramel: `#D1803A`
  - Chestnut: `#794722`
  - Olive: `#5E522B`
- **Typography**: `Actor` display headings paired with `Noto Sans Bengali` / `Assistant`.
- **Official Logo Asset**: `shopify-theme/assets/farizas-territory-logo.webp` with enforced clear-space container (`.fab-house-logo-clearspace`).

### Co-Brand 2: Star Kit (`star-kit`)
- **Status**: Unpublished / Hidden (`"published": false` in `templates/index.json` and `templates/page.brands.json`).
- **Policy**: No fictional products, logos, or brand positioning invented. Remains hidden until approved assets and catalog data are supplied.

## 3. Onboarding Unlimited Future Co-Brands

1. Create a `brand` metaobject entry in Shopify Admin using `catalog-migration/brand-metaobject-definition.json`.
2. Set `launch_ready = false` during staging; toggle `launch_ready = true` when approved.
3. Add an optional `[data-brand-scope="<handle>"]` block in `fabrician-tokens.css` or configure colors directly via the Brand metaobject color fields.
