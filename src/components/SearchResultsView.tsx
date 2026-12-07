import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface SearchResultsViewProps {
  initialQuery: string;
}

export function SearchResultsView({ initialQuery }: SearchResultsViewProps) {
  const { navigate } = useStore();
  const [query, setQuery] = useState(initialQuery);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
      <div className="page-width space-y-10">
        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-bold text-black">Search</h1>
          <div className="max-w-lg flex items-center gap-3 border border-[#8C6423]/40 rounded-[8px] px-3.5 py-2.5">
            <Search size={16} className="text-[#8C6423]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search garments and textiles..."
              className="w-full text-sm focus:outline-none"
            />
          </div>
          <p className="text-xs text-[#141210]/65">
            {matches.length} {matches.length === 1 ? 'result' : 'results'}
            {query.trim() ? ` for "${query.trim()}"` : ''}
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="py-12 text-center space-y-4">
            <p className="text-base text-[#141210]/70">No products matched your search.</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'collection', handle: 'all' })}
              className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2]"
            >
              Browse all garments
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {matches.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
