import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

export function QuickAddModal() {
  const { quickAddProduct, setQuickAddProduct, addToCart, formatPrice, navigate } = useStore();
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');

  useEffect(() => {
    if (quickAddProduct) {
      setSelectedSwatchIdx(0);
      setSelectedSize(quickAddProduct.sizes[1] || quickAddProduct.sizes[0]);
    }
  }, [quickAddProduct]);

  if (!quickAddProduct) return null;

  const activeSwatch = quickAddProduct.swatches[selectedSwatchIdx] || quickAddProduct.swatches[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
      onClick={() => setQuickAddProduct(null)}
    >
      <div
        className="bg-[#FAF8F4] text-[#141210] max-w-lg w-full p-6 rounded-[4px] shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={activeSwatch.image}
              alt={quickAddProduct.title}
              referrerPolicy="no-referrer"
              className="w-20 h-24 object-cover bg-[#F2ECE1]"
            />
            <div>
              <h3 className="font-heading text-lg font-bold text-black">{quickAddProduct.title}</h3>
              <p className="text-sm font-medium text-[#8C6423] mt-0.5">
                {formatPrice(quickAddProduct.price)}
              </p>
              <button
                type="button"
                onClick={() => {
                  const handle = quickAddProduct.handle;
                  setQuickAddProduct(null);
                  navigate({ page: 'product', handle });
                }}
                className="text-xs underline text-[#141210]/70 hover:text-black mt-1 cursor-pointer"
              >
                View full details
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close quick add"
            onClick={() => setQuickAddProduct(null)}
            className="p-1 text-[#141210]/60 hover:text-black cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="uppercase tracking-wider text-[#141210]/70">Color</span>
            <span className="font-medium">{activeSwatch.name}</span>
          </div>
          <div className="flex items-center gap-2.5">
            {quickAddProduct.swatches.map((swatch, idx) => (
              <button
                key={swatch.name}
                type="button"
                aria-label={`Select color ${swatch.name}`}
                data-selected={idx === selectedSwatchIdx}
                onClick={() => setSelectedSwatchIdx(idx)}
                style={{ backgroundColor: swatch.hex }}
                className="swatch-dot border border-black/15 cursor-pointer"
              />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs uppercase tracking-wider text-[#141210]/70">Size</span>
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${quickAddProduct.sizes.length}, minmax(0, 1fr))`,
            }}
          >
            {quickAddProduct.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`py-2 text-xs font-medium border cursor-pointer ${
                  size === selectedSize
                    ? 'bg-black text-white border-black'
                    : 'bg-[#FAF8F4] text-[#141210] border-[#e6e6e6] hover:bg-[#f5f5f5]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            addToCart(quickAddProduct, selectedSize, activeSwatch.name, 1);
            setQuickAddProduct(null);
          }}
          className="w-full btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2] hover:bg-[#23170D]"
        >
          Add to cart — {formatPrice(quickAddProduct.price)}
        </button>
      </div>
    </div>
  );
}
