import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, formatPrice, setQuickAddProduct } = useStore();
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);

  const activeSwatch = product.swatches[selectedSwatchIdx] || product.swatches[0];
  const displayImage = activeSwatch?.image || product.images[0];
  const isOnSale = typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price;

  return (
    <article className="group flex flex-col gap-2">
      <div className="relative aspect-square overflow-hidden bg-[#f5f7f8]">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', handle: product.handle })}
          className="block w-full h-full cursor-pointer"
          aria-label={`View ${product.title}`}
        >
          <img
            src={displayImage}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        {/* Status Badges matching scheme-5 & scheme-1 top-right */}
        <div className="absolute top-2.5 right-2.5 flex flex-col items-end gap-1 pointer-events-none">
          {!product.inStock ? (
            <span className="px-2 py-0.5 text-[11px] font-medium bg-white text-[#041116] border border-[#eef4f6] rounded-[2px]">
              Sold out
            </span>
          ) : isOnSale ? (
            <span className="px-2 py-0.5 text-[11px] font-medium bg-[#333333] text-white rounded-[2px]">
              Sale
            </span>
          ) : product.isNew ? (
            <span className="px-2 py-0.5 text-[11px] font-medium bg-[#104556] text-[#eef4f6] rounded-[2px]">
              New
            </span>
          ) : null}
        </div>

        {/* Quick Add Trigger */}
        {product.inStock && (
          <button
            type="button"
            onClick={() => setQuickAddProduct(product)}
            aria-label={`Quick add ${product.title}`}
            className="absolute bottom-3 right-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1 px-3 py-1.5 rounded-[37px] bg-[#104556] text-[#eef4f6] hover:bg-[#434d70] text-xs font-medium shadow-md cursor-pointer"
          >
            <Plus size={14} strokeWidth={2} />
            Quick add
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1 pt-1">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', handle: product.handle })}
          className="text-left text-[1.125rem] leading-snug text-[#041116] hover:text-[#104556] transition-colors cursor-pointer"
        >
          {product.title}
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-[#041116]">{formatPrice(product.price)}</span>
          {isOnSale && product.compareAtPrice && (
            <span className="line-through text-[#041116]/50 text-xs">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* 24px circular swatches from settings_data.json */}
        <div className="flex items-center gap-2 pt-1">
          {product.swatches.map((swatch, idx) => (
            <button
              key={swatch.name}
              type="button"
              title={swatch.name}
              aria-label={`Select color ${swatch.name}`}
              data-selected={idx === selectedSwatchIdx}
              onClick={() => setSelectedSwatchIdx(idx)}
              style={{ backgroundColor: swatch.hex }}
              className="swatch-dot border border-black/15 cursor-pointer"
            />
          ))}
        </div>
      </div>
    </article>
  );
}
