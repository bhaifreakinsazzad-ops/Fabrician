import { BRAND_HOUSES, COLLECTIONS, HERO_MEDIA, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { FABRICIAN_LOGO_SRC } from './Header';
import { ProductCard } from './ProductCard';

export function HomeView() {
  const { navigate, locale } = useStore();
  const featuredCollection = COLLECTIONS[0];
  const featuredProducts = PRODUCTS.slice(0, 8);
  const isBn = locale === 'bn';

  return (
    <div>
      {/* Section 1: Flagship Hero — Deep Obsidian & Heritage Gold */}
      <section className="relative min-h-[88vh] md:min-h-[94vh] bg-[#141210] text-[#FAF8F4] flex flex-col justify-between overflow-hidden">
        <img
          src={HERO_MEDIA.futureWoven}
          alt="FABRICIAN architectural wool ensemble in minimalist concrete gallery"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20, 18, 16, 0.72) 0%, rgba(20, 18, 16, 0.34) 45%, rgba(20, 18, 16, 0.86) 100%)',
          }}
        />

        <div className="relative z-10 page-width flex-1 flex flex-col justify-between pt-32 md:pt-36 pb-14 md:pb-16">
          <div className="max-w-lg space-y-3">
            <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#D8B36A] font-medium">
              {isBn
                ? 'মেইড ইন বাংলাদেশ · বহু পরিচয়ের একটি ফ্যাশন হাউস'
                : 'Made in Bangladesh · The House of Many Identities'}
            </span>
            <p className="text-[1.125rem] leading-relaxed text-[#FAF8F4]/90">
              {isBn
                ? 'যেখানে জামদানি ঐতিহ্য অনুপ্রাণিত করে আধুনিক লাক্সারি, আর প্রতিটি সুতো বলে একটি গল্প।'
                : 'Where Jamdani heritage inspires contemporary luxury, and every thread tells a story.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'collection', handle: 'all' })}
                className="btn-fabrician-primary bg-[#D8B36A] text-[#141210] hover:bg-[#FAF8F4]"
              >
                {isBn ? 'কালেকশন দেখুন' : 'Explore the Collections'}
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'houses' })}
                className="btn-fabrician-secondary border-[#FAF8F4]/60 text-[#FAF8F4] hover:border-[#D8B36A] hover:text-[#D8B36A]"
              >
                {isBn ? 'আমাদের ব্র্যান্ড হাউস' : 'Discover Our Houses'}
              </button>
            </div>
          </div>

          <div className="pt-16">
            <h1
              className="font-heading font-semibold text-[#FAF8F4] lowercase select-none"
              style={{
                fontSize: 'clamp(3.5rem, 9.5vw, 8.25rem)',
                lineHeight: 0.86,
                letterSpacing: '-0.025em',
              }}
            >
              future woven.
            </h1>
          </div>
        </div>
      </section>

      {/* Section 2: Our Houses — Multi-Brand Showcase */}
      <section className="bg-[#FAF8F4] text-[#141210] py-14 md:py-18 border-b border-[#E8E0D2]">
        <div className="page-width space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#8C6423] font-semibold mb-1">
                {isBn ? 'দ্য হাউস অব মেনি আইডেন্টিটিজ' : 'The House of Many Identities'}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#141210] tracking-tight">
                {isBn ? 'ব্র্যান্ড অনুযায়ী কেনাকাটা করুন' : 'Shop by House'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'houses' })}
              className="text-sm font-medium text-[#8C6423] hover:text-[#23170D] underline underline-offset-4 cursor-pointer"
            >
              {isBn ? 'সব হাউস দেখুন' : 'All houses'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_HOUSES.map((house) => (
              <div
                key={house.handle}
                className="p-7 md:p-8 border flex flex-col justify-between gap-5"
                style={{
                  backgroundColor: house.accentBg,
                  color: house.handle === 'fabrician-atelier' ? '#FAF8F4' : '#1E1D1C',
                  borderColor: house.accentBorder,
                }}
              >
                <div className="space-y-3">
                  <div className="h-14 flex items-center">
                    <img
                      src={house.logoSrc}
                      alt={house.name}
                      referrerPolicy="no-referrer"
                      className="max-h-14 w-auto object-contain"
                    />
                  </div>
                  <span
                    className="block text-[11px] uppercase tracking-[0.18em] font-semibold"
                    style={{ color: house.accentText }}
                  >
                    {isBn ? house.sloganBn : house.slogan}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold">
                    {isBn ? house.nameBn : house.name}
                  </h3>
                  <p className="text-sm opacity-85 leading-relaxed">
                    {isBn ? house.descriptionBn : house.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs opacity-75">{house.collectionSummary}</span>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'houses' })}
                    className="text-sm font-medium underline underline-offset-4 cursor-pointer"
                    style={{ color: house.accentText }}
                  >
                    {isBn ? 'প্রবেশ করুন →' : 'Enter House →'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Collection — Alabaster Ivory Canvas */}
      <section className="bg-[#FAF8F4] text-[#141210] py-14 md:py-20">
        <div className="page-width flex flex-col gap-8">
          <div className="flex items-end justify-between gap-4 border-b border-[#E8E0D2] pb-4">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#8C6423] font-semibold mb-1">
                {isBn ? 'কিউরেটেড এডিশন' : 'Curated Edition'}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#141210] tracking-tight">
                {isBn ? 'বাছাইকৃত কালেকশন' : featuredCollection.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'collection', handle: 'all' })}
              className="text-sm font-medium text-[#8C6423] hover:text-[#23170D] underline underline-offset-4 cursor-pointer"
            >
              {isBn ? 'সব দেখুন' : 'View all'}
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-9">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Woven Narratives Hero */}
      <section className="relative min-h-[68vh] md:min-h-[76vh] bg-[#141210] text-[#FAF8F4] flex items-center overflow-hidden">
        <img
          src={HERO_MEDIA.wovenNarratives}
          alt="Draped raw silk and organic flax ensemble"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20, 18, 16, 0.35) 0%, rgba(20, 18, 16, 0.72) 100%)',
          }}
        />
        <div className="relative z-10 page-width py-16">
          <div className="max-w-xl flex flex-col items-start gap-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D8B36A]">
              {isBn ? 'বাংলাদেশি কারুশিল্প' : 'Bangladeshi Craftsmanship'}
            </span>
            <h2
              className="font-heading font-semibold text-[#FAF8F4] lowercase"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
            >
              woven narratives
            </h2>
            <p className="text-[1.125rem] leading-relaxed text-[#FAF8F4]/90 max-w-md">
              {isBn
                ? 'যত্নে বাছাই করা প্রাকৃতিক তন্তু আর নিখুঁত স্থাপত্যিক টেইলরিংয়ের মেলবন্ধন।'
                : 'Meticulously sourced textiles converge with architectural tailoring to evoke subtle sophistication.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'collection', handle: 'all' })}
                className="btn-fabrician-primary bg-[#D8B36A] text-[#141210] hover:bg-[#FAF8F4]"
              >
                {isBn ? 'এখনই দেখুন' : 'Shop now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Champagne Mist Brand Crest Manifesto Band (#F2ECE1) */}
      <section className="bg-[#F2ECE1] text-[#23170D] py-20 md:py-28 border-y border-[#E8E0D2]">
        <div className="page-width flex flex-col items-center text-center gap-8">
          <img
            src={FABRICIAN_LOGO_SRC}
            alt="FABRICIAN — Made in Bangladesh Crest"
            referrerPolicy="no-referrer"
            className="h-32 md:h-40 w-auto object-contain"
          />
          <p className="font-heading text-2xl md:text-4xl font-semibold text-[#141210] max-w-3xl leading-snug tracking-tight">
            {isBn
              ? 'বাংলাদেশি ঐতিহ্য ও আগামী দিনের আধুনিক নকশার মেলবন্ধনে তৈরি প্রতিটি অভিজ্ঞতা।'
              : 'Crafting experiences where tradition meets tomorrow, embracing Bangladeshi heritage with a refined global lens.'}
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'houses' })}
            className="text-base font-medium text-[#8C6423] hover:text-[#141210] underline underline-offset-8 transition-colors cursor-pointer"
          >
            {isBn ? 'আমাদের হাউস দেখুন →' : 'Explore Our Houses →'}
          </button>
        </div>
      </section>

      {/* Section 6: Innovative Textiles Hero */}
      <section className="relative min-h-[68vh] md:min-h-[76vh] bg-[#141210] text-[#FAF8F4] flex items-center overflow-hidden">
        <img
          src={HERO_MEDIA.innovativeTextiles}
          alt="Macro woven pleated structured garment"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20, 18, 16, 0.35) 0%, rgba(20, 18, 16, 0.72) 100%)',
          }}
        />
        <div className="relative z-10 page-width py-16">
          <div className="max-w-xl flex flex-col items-start gap-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D8B36A]">
              {isBn ? 'ট্যাকটাইল আর্কিটেকচার' : 'Tactile Architecture'}
            </span>
            <h2
              className="font-heading font-semibold text-[#FAF8F4] lowercase"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
            >
              innovative textiles
            </h2>
            <p className="text-[1.125rem] leading-relaxed text-[#FAF8F4]/90 max-w-md">
              {isBn
                ? 'প্রাকৃতিক বুননের গভীরতা ও দীর্ঘস্থায়ী পরিশীলিত রূপ।'
                : 'Advanced natural weaves with tactile depth and quiet longevity.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'collection', handle: 'separates' })}
                className="btn-fabrician-primary bg-[#D8B36A] text-[#141210] hover:bg-[#FAF8F4]"
              >
                {isBn ? 'সেপারেটস দেখুন' : 'Shop separates'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
