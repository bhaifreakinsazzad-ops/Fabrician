#!/usr/bin/env node
/**
 * FABRICIAN — Shopify Admin GraphQL Store Provisioning Script
 * Target Store: uzwfaw-ha.myshopify.com (override via SHOPIFY_STORE_DOMAIN)
 *
 * Provisions:
 *  1. Verified store identity check (aborts on mismatch)
 *  2. `brand` Metaobject Definition (from catalog-migration/brand-metaobject-definition.json)
 *  3. `custom.*` Product Metafield Definitions (from catalog-migration/product-metafield-definitions.json)
 *  4. Initial Fariza's Territory `brand` Metaobject Entry (launch_ready = false)
 *  5. Required Online Store Pages with assigned OS 2.0 templates
 *  6. Smart Collections matching catalog-migration/shopify-products-import.csv tags
 *
 * Security: Never hardcode SHOPIFY_ADMIN_TOKEN; supply via environment variables.
 * Usage:
 *   node scripts/shopify-bootstrap.mjs --dry-run
 *   SHOPIFY_STORE_DOMAIN=uzwfaw-ha.myshopify.com SHOPIFY_ADMIN_TOKEN=... node scripts/shopify-bootstrap.mjs --apply
 */

import fs from 'node:fs';
import path from 'node:path';

const API_VERSION = process.env.SHOPIFY_API_VERSION || '2026-10';
const STORE_DOMAIN = (process.env.SHOPIFY_STORE_DOMAIN || 'uzwfaw-ha.myshopify.com').trim();
const ADMIN_TOKEN = (process.env.SHOPIFY_ADMIN_TOKEN || '').trim();
const DRY_RUN = !process.argv.includes('--apply') || process.argv.includes('--dry-run');
if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(STORE_DOMAIN) || !/^20\d{2}-(01|04|07|10)$/.test(API_VERSION)) throw new Error('Invalid Shopify store domain or API version.');

const brandDefPath = path.resolve(process.cwd(), 'catalog-migration/brand-metaobject-definition.json');
const metafieldsPath = path.resolve(process.cwd(), 'catalog-migration/product-metafield-definitions.json');

const brandDefinitionSpec = JSON.parse(fs.readFileSync(brandDefPath, 'utf8'));
const productMetafieldsSpec = JSON.parse(fs.readFileSync(metafieldsPath, 'utf8'));

const PAGES_TO_ENSURE = [
  {
    handle: 'our-brands',
    title: 'Our Brands — The House of Many Identities',
    templateSuffix: 'brands',
    body: '<p>FABRICIAN brings together distinct Bangladeshi creative houses under one contemporary luxury ecosystem.</p>',
  },
  {
    handle: 'farizas-territory',
    title: "Fariza's Territory",
    templateSuffix: 'brand-farizas-territory',
    body: "<p>Contemporary Folk &amp; Heritage Textiles — Swiss lawn three-pieces, hand-painted mirrors, folk pendants, and artisan bangles.</p>",
  },
  {
    handle: 'about',
    title: 'About Fabrician',
    templateSuffix: 'about',
    body: '<p>FABRICIAN — The House of Many Identities. Discover curated fashion and artisan accessories.</p>',
  },
  {
    handle: 'contact',
    title: 'Contact Atelier',
    templateSuffix: 'contact',
    body: '<p>Contact Fabrician for product and order inquiries.</p>',
  },
  {
    handle: 'featured-release',
    title: 'Featured Release',
    templateSuffix: 'campaign',
    body: '<p>Curated Fabrician seasonal capsule release.</p>',
  },
];

const COLLECTIONS_TO_ENSURE = [
  { handle: 'farizas-territory', title: "Fariza's Territory", tag: 'brand:farizas-territory' },
  { handle: 'fashion', title: 'Fashion Apparel', tag: 'pillar:fashion' },
  { handle: 'accessories', title: 'Craft & Accessories', tag: 'pillar:accessories' },
  { handle: 'aarong-seller-label', title: 'Aarong — Seller Label', tag: 'collection:aarong-seller-label' },
  { handle: 'alfi-boutique', title: 'Alfi Boutique', tag: 'collection:alfi-boutique' },
  { handle: 'mome-boutique', title: 'Mome Boutique', tag: 'collection:mome-boutique' },
  { handle: 'zam-zam-swiss-lawn', title: 'Zam Zam Swiss Lawn', tag: 'collection:zam-zam-swiss-lawn' },
  { handle: 'cotton-mirror-embroidery', title: 'Cotton Mirror & Embroidery', tag: 'collection:cotton-mirror-embroidery' },
  { handle: 'decorative-mirrors', title: 'Decorative Mirrors', tag: 'collection:decorative-mirrors' },
  { handle: 'pendants-jewelry', title: 'Pendants & Jewelry', tag: 'collection:pendants-jewelry' },
  { handle: 'bangles-accessories', title: 'Bangles & Accessories', tag: 'collection:bangles-accessories' },
];

async function shopifyGraphQL(query, variables = {}) {
  const endpoint = `https://${STORE_DOMAIN}/admin/api/${API_VERSION}/graphql.json`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': ADMIN_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Shopify GraphQL HTTP ${res.status}: ${body.slice(0, 400)}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`Shopify GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

async function main() {
  if (DRY_RUN) {
    console.log(`[DRY RUN] Target Store: ${STORE_DOMAIN} (API ${API_VERSION})`);
    console.log(`[DRY RUN] Would verify shop identity === "${STORE_DOMAIN}"`);
    console.log(`[DRY RUN] Would ensure metaobject definition "${brandDefinitionSpec.type}" (${brandDefinitionSpec.fieldDefinitions.length} fields)`);
    console.log(`[DRY RUN] Would ensure ${productMetafieldsSpec.length} custom.* product metafield definitions`);
    console.log(`[DRY RUN] Would ensure brand entry "farizas-territory" (launch_ready: false)`);
    console.log(`[DRY RUN] Would ensure ${PAGES_TO_ENSURE.length} pages: ${PAGES_TO_ENSURE.map((p) => p.handle).join(', ')}`);
    console.log(`[DRY RUN] Would ensure ${COLLECTIONS_TO_ENSURE.length} smart collections: ${COLLECTIONS_TO_ENSURE.map((c) => c.handle).join(', ')}`);
    return;
  }

  if (!ADMIN_TOKEN) {
    console.error(
      'Missing SHOPIFY_ADMIN_TOKEN. Provide a scoped Shopify Admin API token via environment variables or run with --dry-run.',
    );
    process.exit(1);
  }

  // 1. Verify Store Identity
  const shopData = await shopifyGraphQL(`
    query VerifyStoreIdentity {
      shop {
        name
        myshopifyDomain
        currencyCode
        primaryDomain { host }
      }
    }
  `);

  const actualDomain = shopData.shop?.myshopifyDomain;
  if (actualDomain !== STORE_DOMAIN) {
    throw new Error(`Store identity mismatch: expected "${STORE_DOMAIN}", authenticated "${actualDomain}". Aborting.`);
  }
  console.log(`Verified store: ${shopData.shop.name} (${actualDomain}, currency: ${shopData.shop.currencyCode})`);

  // 2. Ensure `brand` Metaobject Definition
  const existingDef = await shopifyGraphQL(
    `query BrandDef($type: String!) {
      metaobjectDefinitionByType(type: $type) { id type }
    }`,
    { type: brandDefinitionSpec.type },
  );

  if (!existingDef.metaobjectDefinitionByType) {
    const res = await shopifyGraphQL(
      `mutation CreateBrandDefinition($definition: MetaobjectDefinitionCreateInput!) {
        metaobjectDefinitionCreate(definition: $definition) {
          metaobjectDefinition { id type }
          userErrors { field message }
        }
      }`,
      { definition: brandDefinitionSpec },
    );
    const errs = res.metaobjectDefinitionCreate?.userErrors || [];
    if (errs.length) throw new Error(`brand metaobjectDefinitionCreate failed: ${JSON.stringify(errs)}`);
    console.log('Created metaobject definition: brand');
  } else {
    console.log('Metaobject definition already exists: brand');
  }

  // 3. Ensure `custom.*` Product Metafield Definitions
  const existingMetafields = await shopifyGraphQL(`
    query ExistingProductMetafields {
      metafieldDefinitions(ownerType: PRODUCT, first: 100) {
        nodes { namespace key }
      }
    }
  `);
  const existingKeys = new Set(
    (existingMetafields.metafieldDefinitions?.nodes || []).map((n) => `${n.namespace}.${n.key}`),
  );

  for (const def of productMetafieldsSpec) {
    const idKey = `${def.namespace}.${def.key}`;
    if (existingKeys.has(idKey)) {
      console.log(`Metafield already exists: ${idKey}`);
      continue;
    }
    const res = await shopifyGraphQL(
      `mutation CreateProductMetafield($definition: MetafieldDefinitionInput!) {
        metafieldDefinitionCreate(definition: $definition) {
          createdDefinition { id key }
          userErrors { field message }
        }
      }`,
      {
        definition: {
          namespace: def.namespace,
          key: def.key,
          name: def.name,
          type: def.type,
          ownerType: 'PRODUCT',
        },
      },
    );
    const errs = res.metafieldDefinitionCreate?.userErrors || [];
    if (errs.length) {
      throw new Error(`Failed to create ${idKey}: ${JSON.stringify(errs)}`);
    } else {
      console.log(`Created product metafield definition: ${idKey}`);
    }
  }

  // 4. Ensure Fariza's Territory Brand Metaobject Entry
  const existingBrandEntry = await shopifyGraphQL(
    `query GetBrandByHandle($handle: MetaobjectHandleInput!) {
      metaobjectByHandle(handle: $handle) { id handle }
    }`,
    { handle: { type: 'brand', handle: 'farizas-territory' } },
  );

  if (!existingBrandEntry.metaobjectByHandle) {
    const res = await shopifyGraphQL(
      `mutation UpsertFarizaBrand($metaobject: MetaobjectCreateInput!) {
        metaobjectCreate(metaobject: $metaobject) {
          metaobject { id handle }
          userErrors { field message }
        }
      }`,
      {
        metaobject: {
          type: 'brand',
          handle: 'farizas-territory',
          capabilities: { publishable: { status: 'DRAFT' } },
          fields: [
            { key: 'brand_name', value: "Fariza's Territory" },
            { key: 'brand_handle', value: 'farizas-territory' },
            { key: 'brand_slogan', value: 'Contemporary Folk & Heritage Textiles' },
            {
              key: 'short_description',
              value:
                'Studio three-piece ensembles, hand-painted decorative mirrors, folk pendants, and artisan bangles.',
            },
            { key: 'primary_color', value: '#D1803A' },
            { key: 'secondary_color', value: '#794722' },
            { key: 'background_color', value: '#FDF0DD' },
            { key: 'text_color', value: '#1E1D1C' },
            { key: 'display_priority', value: '1' },
            { key: 'launch_ready', value: 'false' },
          ],
        },
      },
    );
    const errs = res.metaobjectCreate?.userErrors || [];
    if (errs.length) throw new Error('Fariza brand create failed: ' + JSON.stringify(errs));
    else console.log("Created brand metaobject entry: farizas-territory");
  } else {
    console.log("Brand metaobject entry already exists: farizas-territory");
  }

  // 5. Ensure Pages
  const existingPagesData = await shopifyGraphQL(`
    query ListPages {
      pages(first: 100) {
        nodes { id handle }
      }
    }
  `);
  const existingPageHandles = new Set((existingPagesData.pages?.nodes || []).map((p) => p.handle));

  for (const page of PAGES_TO_ENSURE) {
    if (existingPageHandles.has(page.handle)) {
      console.log(`Page already exists: /pages/${page.handle}`);
      continue;
    }
    const res = await shopifyGraphQL(
      `mutation CreatePage($page: PageCreateInput!) {
        pageCreate(page: $page) {
          page { id handle }
          userErrors { field message }
        }
      }`,
      {
        page: {
          title: page.title,
          handle: page.handle,
          body: page.body,
          templateSuffix: page.templateSuffix,
          isPublished: false,
        },
      },
    );
    const errs = res.pageCreate?.userErrors || [];
    if (errs.length) throw new Error(`Failed to create page ${page.handle}: ${JSON.stringify(errs)}`);
    else console.log(`Created page: /pages/${page.handle} (template: page.${page.templateSuffix})`);
  }

  // 6. Ensure Automated Smart Collections
  const existingColData = await shopifyGraphQL(`
    query ListCollections {
      collections(first: 100) {
        nodes { id handle }
      }
    }
  `);
  const existingColHandles = new Set((existingColData.collections?.nodes || []).map((c) => c.handle));

  for (const col of COLLECTIONS_TO_ENSURE) {
    if (existingColHandles.has(col.handle)) {
      console.log(`Collection already exists: /collections/${col.handle}`);
      continue;
    }
    const res = await shopifyGraphQL(
      `mutation CreateSmartCollection($input: CollectionInput!) {
        collectionCreate(input: $input) {
          collection { id handle }
          userErrors { field message }
        }
      }`,
      {
        input: {
          title: col.title,
          handle: col.handle,
          ruleSet: {
            appliedDisjunctively: false,
            rules: [{ column: 'TAG', relation: 'EQUALS', condition: col.tag }],
          },
        },
      },
    );
    const errs = res.collectionCreate?.userErrors || [];
    if (errs.length) throw new Error(`Failed to create collection ${col.handle}: ${JSON.stringify(errs)}`);
    else console.log(`Created collection: /collections/${col.handle} (tag = ${col.tag})`);
  }

  console.log('\nDraft provisioning complete. Review new and existing resources; enable pages, collection publications, brand launch readiness and approved products manually. Do not re-import existing SKUs.');
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
