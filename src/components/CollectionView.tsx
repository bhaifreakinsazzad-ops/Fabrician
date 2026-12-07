import { LayoutGrid, Rows2, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface CollectionViewProps {
  mode: 'collections' | 'collection';
  handle?: string;
}

export function CollectionView({ mode, handle = 'all' }: CollectionViewProps) {
  const { navigate } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [columns, setColumns] = useState<2 | 3 | 4>(4);

  const activeCollection =
    COLLECTIONS.find((c) => c.handle === handle) || COLLECTIONS[0];

  const baseProducts = useMemo(() => {
    if (handle === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.collectionId === activeCollection.id);
  }, [handle, activeCollection.id]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(baseProducts.map((p) => p.category)));
    return ['All', ...unique];
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...baseProducts];
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return list;
  }, [baseProducts, selectedCategory, inStockOnly, sortBy]);

  if (mode === 'collections') {
    return (
      <div className="pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
        <div className="page-width">
          <div className="pb-10">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-black tracking-tight">
              Collections
            </h1>
            <p className="mt-3 text-[#141210]/75 max-w-xl">
              Explore our seasonal textile edits crafted from virgin wool, raw silk, and organic
              Belgian flax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => navigate({ page: 'collection', handle: col.handle })}
                className="group text-left flex flex-col gap-3 cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={col.heroImage}
                    alt={col.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="font-heading text-xl font-semibold text-black group-hover:text-[#8C6423] transition-colors">
                  {col.title}
                </h2>
                <p className="text-sm text-[#141210]/70 line-clamp-2">{col.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const gridColsClass =
    columns === 2
      ? 'grid-cols-2 lg:grid-cols-2'
      : columns === 3
        ? 'grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-2 lg:grid-cols-4';

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
      <div className="page-width">
        {/* Collection Heading */}
        <div className="py-8 md:py-12 border-b border-[#E8E0D2]">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#8C6423] mb-3">
            {COLLECTIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  navigate({ page: 'collection', handle: c.handle });
                }}
                className={`px-3 py-1 rounded-[37px] transition-colors cursor-pointer ${
                  c.handle === handle
                    ? 'bg-[#8C6423] text-[#E8E0D2]'
                    : 'bg-[#E8E0D2] text-[#141210] hover:bg-[#D8B36A]'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-black tracking-tight">
            {activeCollection.title}
          </h1>
          <p className="mt-3 text-[#141210]/75 max-w-2xl leading-relaxed">
            {activeCollection.description}
          </p>
        </div>

        {/* Horizontal Filter, Sort & Grid Density Bar */}
        <div className="py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E0D2] mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#141210]/60 mr-2">
              <SlidersHorizontal size={14} />
              Filter
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[37px] border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#8C6423] text-[#E8E0D2] border-[#8C6423]'
                    : 'bg-[#FAF8F4] text-[#141210] border-[#E8E0D2] hover:border-[#8C6423]'
                }`}
              >
                {cat}
              </button>
            ))}
            <label className="ml-2 inline-flex items-center gap-1.5 text-xs text-[#141210]/80 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#8C6423]"
              />
              In stock only
            </label>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-[#141210]/60">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'newest')
              }
              className="text-xs border border-[#8C6423]/30 rounded-[8px] px-2.5 py-1.5 bg-[#FAF8F4] text-[#141210] focus:outline-none focus:border-[#8C6423] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <div className="hidden lg:flex items-center border border-[#E8E0D2] rounded-[4px] overflow-hidden">
              <button
                type="button"
                aria-label="2 columns"
                onClick={() => setColumns(2)}
                className={`p-1.5 cursor-pointer ${
                  columns === 2 ? 'bg-[#8C6423] text-white' : 'bg-[#FAF8F4] text-[#141210]/70'
                }`}
              >
                <Rows2 size={15} />
              </button>
              <button
                type="button"
                aria-label="3 columns"
                onClick={() => setColumns(3)}
                className={`p-1.5 cursor-pointer text-xs font-medium px-2 ${
                  columns === 3 ? 'bg-[#8C6423] text-white' : 'bg-[#FAF8F4] text-[#141210]/70'
                }`}
              >
                3
              </button>
              <button
                type="button"
                aria-label="4 columns"
                onClick={() => setColumns(4)}
                className={`p-1.5 cursor-pointer ${
                  columns === 4 ? 'bg-[#8C6423] text-white' : 'bg-[#FAF8F4] text-[#141210]/70'
                }`}
              >
                <LayoutGrid size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-lg text-[#141210]/70">No garments match your active filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setInStockOnly(false);
              }}
              className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className={`grid ${gridColsClass} gap-x-5 gap-y-10`}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
