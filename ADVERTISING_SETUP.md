# Advertising, Attribution & Campaign Launch Guide

## 1. Meta (Facebook & Instagram) Integration
- Install and connect the official **Facebook & Instagram** Shopify sales channel under `uzwfaw-ha.myshopify.com`.
- Verify the merchant-owned Meta Business Portfolio, Facebook Page, Ad Account, Catalog, and Pixel/Dataset ID. Do **not** reuse Fariza's Territory historical datasets without explicit authorization.
- Rely exclusively on Shopify Customer Events / official channel pixel integration for `PageView`, `ViewContent`, `Search`, `AddToCart`, `InitiateCheckout`, and `Purchase` (never fire `Purchase` from Add-to-Cart, Buy Now, or theme scripts).
- Never store Meta CAPI access tokens in `shopify-theme/` files.

## 2. Cash on Delivery (COD) Revenue & Measurement Hygiene
- Shopify `Purchase` events reflect placed checkouts, **not** collected cash.
- Separate placed COD order value from confirmed, delivered, and settled COD revenue in reporting.
- If server-side delivered-order conversion feedback is implemented later, run it in an authorized backend workflow with event ID deduplication separate from theme scripts.

## 3. Google Marketing Integration
- Connect the official **Google & YouTube** Shopify sales channel for GA4, Google Ads, and Google Merchant Center.
- Exclude unapproved/draft SKUs (`price_review = true`, `stock_verified = false`) from published product feeds until seller approval.

## 4. Campaign Destination Architecture & Break-Even CAC Model
- Route paid traffic to dedicated landing pages built with `templates/page.campaign.json` or `templates/page.brand-farizas-territory.json` (never send all ads to the generic homepage).
- **Allowable Break-Even CAC Formula**:
  `Break-Even CAC = (Selling Price - COGS - Packaging - Delivery Subsidy - Payment/COD Fee - Expected Return/RTO Loss) - Avg Discount`
- Do **not** invent ROAS targets or launch paid spend prior to storefront QA sign-off and verified checkout testing.
