import { BRAND_HOUSES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const FARIZA_PILLAR_BREAKDOWN = [
  { labelEn: 'Aarong — Seller Label', labelBn: 'আড়ং — সেলার লেবেল', count: '1 SKU (CAT-001)' },
  { labelEn: 'Alfi Boutique', labelBn: 'আলফি বুটিক', count: '2 SKUs (CAT-002–003)' },
  { labelEn: 'Mome Boutique', labelBn: 'মোম বুটিক', count: '4 SKUs (CAT-004–007)' },
  { labelEn: 'Zam Zam Swiss Lawn', labelBn: 'জম জম সুইস লন', count: '6 SKUs (CAT-008–013)' },
  {
    labelEn: 'Cotton Mirror & Embroidery',
    labelBn: 'কটন মিরর ও এমব্রয়ডারি',
    count: '5 SKUs (CAT-014–018)',
  },
  {
    labelEn: 'Decorative Mirrors',
    labelBn: 'ডেকোরেটিভ মিরর',
    count: '5 SKUs (FT-HM-001–005)',
  },
  {
    labelEn: 'Pendants & Jewelry',
    labelBn: 'পেনডেন্ট ও জুয়েলারি',
    count: '19 SKUs (FT-JWL-001–019)',
  },
  {
    labelEn: 'Bangles & Accessories',
    labelBn: 'বালা ও অ্যাক্সেসরিজ',
    count: '11 SKUs (FT-BA-001–011)',
  },
];

export function HousesView() {
  const { locale, navigate } = useStore();
  const isBn = locale === 'bn';

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
      <div className="page-width space-y-16">
        {/* Header */}
        <div className="border-b border-[#E8E0D2] pb-8 max-w-3xl">
          <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#8C6423] font-semibold mb-2">
            {isBn ? 'দ্য হাউস অব মেনি আইডেন্টিটিজ' : 'The House of Many Identities'}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[#141210] tracking-tight">
            {isBn ? 'আমাদের ব্র্যান্ড হাউসসমূহ' : 'Our Creative Houses'}
          </h1>
          <p className="mt-4 text-base text-[#141210]/80 leading-relaxed">
            {isBn
              ? 'ফেব্রিসিয়ান একটি ঐক্যবদ্ধ শপিফাই ইকোসিস্টেমের অধীনে প্রতিটি স্বাধীন বাংলাদেশি কারুশিল্প ও ফ্যাশন হাউসের স্বতন্ত্র পরিচয় সংরক্ষণ করে।'
              : 'FABRICIAN unites independent Bangladeshi fashion and craft houses under one contemporary luxury commerce ecosystem while preserving each house’s distinct identity.'}
          </p>
        </div>

        {/* Brand Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BRAND_HOUSES.map((house) => (
            <article
              key={house.handle}
              className="border p-8 md:p-10 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: house.accentBg,
                color: house.handle === 'fabrician-atelier' ? '#FAF8F4' : '#1E1D1C',
                borderColor: house.accentBorder,
              }}
            >
              <div className="space-y-5">
                <div className="h-20 flex items-center">
                  <img
                    src={house.logoSrc}
                    alt={house.name}
                    referrerPolicy="no-referrer"
                    className="max-h-20 w-auto object-contain"
                  />
                </div>
                <div>
                  <span
                    className="block text-[11px] uppercase tracking-[0.18em] font-semibold mb-1.5"
                    style={{ color: house.accentText }}
                  >
                    {isBn ? house.sloganBn : house.slogan}
                  </span>
                  <h2 className="font-heading text-3xl font-semibold">
                    {isBn ? house.nameBn : house.name}
                  </h2>
                </div>
                <p className="text-sm md:text-base leading-relaxed opacity-85">
                  {isBn ? house.descriptionBn : house.description}
                </p>
                <p
                  className="text-xs font-medium tracking-wide uppercase pt-2 border-t"
                  style={{ borderColor: house.accentBorder, color: house.accentText }}
                >
                  {house.collectionSummary}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'collection', handle: house.collectionHandle })}
                  className="btn-fabrician-primary"
                  style={{
                    backgroundColor:
                      house.handle === 'fabrician-atelier' ? '#D8B36A' : '#794722',
                    color: house.handle === 'fabrician-atelier' ? '#141210' : '#FDF0DD',
                  }}
                >
                  {isBn ? 'কালেকশন দেখুন' : `Explore ${house.name}`}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Fariza's Territory 53-SKU Shopify Import Readiness Summary */}
        <section className="bg-[#FDF0DD] text-[#1E1D1C] border border-[#794722]/25 p-8 md:p-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#794722]/20 pb-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#794722] font-semibold">
                {isBn ? 'শপিফাই ক্যাটালগ প্রস্তুতি' : 'Shopify Catalog Migration Status'}
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-semibold mt-1">
                {isBn
                  ? 'ফারিজাস টেরিটরি — ৫৩টি যাচাইকৃত এসকেইউ (ড্রাফট ইম্পোর্ট)'
                  : "Fariza's Territory — 53 Reconciled SKUs Ready for Admin Import"}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#794722]">
              catalog-migration/shopify-products-import.csv
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FARIZA_PILLAR_BREAKDOWN.map((row) => (
              <div
                key={row.labelEn}
                className="bg-[#FAF8F4]/70 border border-[#794722]/20 p-4 space-y-1"
              >
                <div className="font-medium text-sm text-[#1E1D1C]">
                  {isBn ? row.labelBn : row.labelEn}
                </div>
                <div className="text-xs text-[#794722] font-semibold">{row.count}</div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#1E1D1C]/75 leading-relaxed">
            {isBn
              ? 'সব ৫৩টি পণ্য শপিফাই অ্যাডমিনে ড্রাফট অবস্থায় ইম্পোর্টের জন্য প্রস্তুত (সেলার মূল্য ও মজুদ নিশ্চিত হওয়ার পর অ্যাক্টিভ করা হবে)। আসন্ন ব্র্যান্ড Star Kit অনুমোদিত ক্যাটালগ না পাওয়া পর্যন্ত অপ্রকাশিত রাখা হয়েছে।'
              : 'All 53 SKUs export safely in draft status for Shopify Admin verification prior to activation, preserving unstitched selling-unit clarity and Bangla metafields. Upcoming brand Star Kit remains unpublished until approved assets are supplied.'}
          </p>
        </section>
      </div>
    </div>
  );
}
