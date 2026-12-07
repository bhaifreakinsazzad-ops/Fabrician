import { Search, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, navigate, formatPrice } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate({ page: 'search', query: query.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-start justify-center pt-16 md:pt-28 p-4"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F4] text-[#141210] rounded-[4px] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 border-b border-[#E8E0D2]"
        >
          <Search size={18} className="text-[#8C6423]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search wool coats, linen tunics, merino trousers..."
            className="w-full text-sm md:text-base focus:outline-none text-black placeholder:text-[#141210]/45"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-[#141210]/60 hover:text-black cursor-pointer"
          >
            <X size={18} />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#141210]/55 mb-3">
              {query.trim() ? `Matching Garments (${results.length})` : 'Popular in the Atelier'}
            </p>
            {results.length === 0 ? (
              <p className="text-sm text-[#141210]/70 py-4">
                No garments found for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate({ page: 'product', handle: p.handle });
                    }}
                    className="flex items-center gap-3 p-2 hover:bg-[#E8E0D2]/60 transition-colors text-left cursor-pointer"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 object-cover bg-[#F2ECE1] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black truncate">{p.title}</p>
                      <p className="text-xs text-[#141210]/65">{formatPrice(p.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-[#E8E0D2] pt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#141210]/55 mr-1">Collections:</span>
            {COLLECTIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigate({ page: 'collection', handle: c.handle });
                }}
                className="px-3 py-1 rounded-[37px] bg-[#E8E0D2] hover:bg-[#D8B36A] text-xs text-[#141210] cursor-pointer"
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
