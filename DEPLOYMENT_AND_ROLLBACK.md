# Deployment & Rollback Runbook

## 1. Pre-Deployment Verification
```bash
npm run validate:theme
```

## 2. Deploying as an Unpublished Theme via Shopify CLI
Never push directly over the live theme during testing.

```bash
# 1. Verify store identity
shopify theme info --store uzwfaw-ha.myshopify.com

# 2. List existing themes and record the current LIVE theme ID for rollback
shopify theme list --store uzwfaw-ha.myshopify.com

# 3. Run Shopify Theme Check
shopify theme check --path shopify-theme

# 4. Push release candidate as a NEW UNPUBLISHED theme
shopify theme push --path shopify-theme --unpublished --theme "Fabrician Flagship v2.0 RC" --store uzwfaw-ha.myshopify.com
```

Alternatively, upload `fabrician-shopify-theme.zip` manually in **Shopify Admin -> Online Store -> Themes -> Add theme -> Upload zip file**.

## 3. Rollback Procedure
1. Open **Shopify Admin -> Online Store -> Themes** (or run `shopify theme publish --theme <PREVIOUS_LIVE_THEME_ID> --store uzwfaw-ha.myshopify.com`).
2. Re-publish the previously recorded live theme ID immediately (takes < 5 seconds with zero code rebuild).
3. Keep the unpublished `Fabrician Flagship v2.0 RC` theme intact for post-incident debugging.

## 4. Known External Dependencies Register
- **Shopify Store Auth (`uzwfaw-ha.myshopify.com`)**: Not authenticated in sandbox; CLI push/preview/order test must run with merchant credentials.
- **GitHub Push / PR (`bhaifreakinsazzad-ops/Fabrician`)**: Sandbox lacks GitHub push credentials; push `feature/fabrician-flagship-v2` from authenticated workstation.
- **Private Google Drive Approval Workbook & Media Archive**: Require Google Drive authentication; final seller price/stock updates must be merged from the authenticated sheet.
- **Star Kit Assets & Catalog**: Not yet supplied; kept unpublished (`published: false`).
