import { COLLECTIONS, HERO_MEDIA, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export function HomeView() {
  const { navigate } = useStore();
  const featuredCollection = COLLECTIONS[0];
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div>
      {/* Section 1: hero_p9CmMG (Scheme 2 dark editorial + jumbo lowercase "future woven") */}
      <section className="relative min-h-[85vh] md:min-h-[92vh] bg-[#121212] text-[#eef4f6] flex flex-col justify-between overflow-hidden">
        <img
          src={HERO_MEDIA.futureWoven}
          alt="Model wearing architectural wool coat in minimalist concrete studio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(3, 3, 3, 0.56) 0%, rgba(3, 3, 3, 0.25) 45%, rgba(3, 3, 3, 0.72) 100%)',
          }}
        />

        <div className="relative z-10 page-width flex-1 flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-16">
          <div className="max-w-md">
            <p className="text-[1.125rem] leading-relaxed text-[#eef4f6]/95">
              where heritage inspires innovation and every thread tells a story
            </p>
          </div>

          <div className="pt-16">
            <h1
              className="font-heading font-bold text-white lowercase select-none"
              style={{
                fontSize: 'clamp(3.25rem, 9.5vw, 8.25rem)',
                lineHeight: 0.84,
                letterSpacing: '-0.03em',
              }}
            >
              future woven
            </h1>
          </div>
        </div>
      </section>

      {/* Section 2: product_list_themegen (Scheme 1 crisp white 4-column product grid) */}
      <section className="bg-white text-[#041116] py-12 md:py-16">
        <div className="page-width flex flex-col gap-7">
          <div className="flex items-end justify-between gap-4 border-b border-[#eef4f6] pb-4">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-black tracking-tight">
              {featuredCollection.title}
            </h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'collection', handle: 'all' })}
              className="text-sm font-medium text-[#104556] hover:text-[#041116] underline underline-offset-4 cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-9">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: hero_pjNAy4 ("woven narratives") */}
      <section className="relative min-h-[68vh] md:min-h-[76vh] bg-[#121212] text-[#eef4f6] flex items-center overflow-hidden">
        <img
          src={HERO_MEDIA.wovenNarratives}
          alt="Draped raw silk and ice-blue organic linen ensemble"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(3, 3, 3, 0.35) 0%, rgba(3, 3, 3, 0.62) 100%)',
          }}
        />
        <div className="relative z-10 page-width py-16">
          <div className="max-w-xl flex flex-col items-start gap-4">
            <h2
              className="font-heading font-bold text-white lowercase"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.025em',
              }}
            >
              woven narratives
            </h2>
            <p className="text-[1.125rem] leading-relaxed text-[#eef4f6]/90 max-w-md">
              meticulously sourced textiles converge with avant-garde design to evoke subtle
              sophistication
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'collection', handle: 'all' })}
                className="btn-fabrician-primary bg-[#cddfe5] text-[#041116] hover:bg-[#add8e6]"
              >
                Shop now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: section_x8mrnx (Scheme 4 Pale Mist #e1edf5 Pull Quote) */}
      <section className="bg-[#e1edf5] text-[#000000cf] py-20 md:py-28">
        <div className="page-width flex flex-col items-center text-center gap-12">
          <p className="font-heading text-2xl md:text-4xl font-semibold text-black max-w-3xl leading-snug tracking-tight">
            Crafting experiences where tradition meets tomorrow, embracing innovation with a refined
            cultural lens.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'collection', handle: 'all' })}
            className="text-base font-medium text-[#041116] hover:text-[#104556] underline underline-offset-8 transition-colors cursor-pointer"
          >
            Shop now →
          </button>
        </div>
      </section>

      {/* Section 5: hero_Ha3FDU ("innovative textiles") */}
      <section className="relative min-h-[68vh] md:min-h-[76vh] bg-[#121212] text-[#eef4f6] flex items-center overflow-hidden">
        <img
          src={HERO_MEDIA.innovativeTextiles}
          alt="Macro woven pleated deep teal-slate garment"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(3, 3, 3, 0.35) 0%, rgba(3, 3, 3, 0.65) 100%)',
          }}
        />
        <div className="relative z-10 page-width py-16">
          <div className="max-w-xl flex flex-col items-start gap-4">
            <h2
              className="font-heading font-bold text-white lowercase"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.025em',
              }}
            >
              innovative textiles
            </h2>
            <p className="text-[1.125rem] leading-relaxed text-[#eef4f6]/90 max-w-md">
              advanced fabrics with tactile depth
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'collection', handle: 'separates' })}
                className="btn-fabrician-primary bg-[#cddfe5] text-[#041116] hover:bg-[#add8e6]"
              >
                Shop now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
