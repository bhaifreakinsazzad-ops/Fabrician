import { Check, ChevronDown, Minus, Plus, X, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  handle: string;
}

export function ProductDetailView({ handle }: ProductDetailViewProps) {
  const { navigate, formatPrice, addToCart } = useStore();
  const product = PRODUCTS.find((p) => p.handle === handle) || PRODUCTS[0];

  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<'composition' | 'care' | null>('composition');
  const [instantOrderDone, setInstantOrderDone] = useState(false);

  const activeSwatch = product.swatches[selectedSwatchIdx] || product.swatches[0];
  const galleryImages = Array.from(new Set([activeSwatch.image, ...product.images]));
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    if (!product.inStock) return;
    setInstantOrderDone(true);
  };

  return (
    <div className="pt-20 md:pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
      <div className="page-width">
        {/* Breadcrumb */}
        <nav className="py-4 text-xs text-[#141210]/60 flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#141210] cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'collection', handle: 'all' })}
            className="hover:text-[#141210] cursor-pointer"
          >
            {product.collectionTitle}
          </button>
          <span>/</span>
          <span className="text-[#141210]">{product.title}</span>
        </nav>

        {/* Main 2-column Product Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 2-Column Media Gallery Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {galleryImages.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className="relative aspect-[4/5] bg-[#F2ECE1] overflow-hidden group cursor-zoom-in"
                onClick={() => setZoomImage(imgSrc)}
              >
                <img
                  src={imgSrc}
                  alt={`${product.title} view ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/85 text-[#141210] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={16} />
                </span>
              </div>
            ))}
          </div>

          {/* Right: Sticky Product Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 py-2 space-y-6">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#8C6423]">
                {product.collectionTitle}
              </p>
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-black tracking-tight">
                {product.title}
              </h1>
              <div className="flex items-center gap-3 text-lg">
                <span className="font-semibold text-[#141210]">{formatPrice(product.price)}</span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="line-through text-[#141210]/45 text-base">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                    <span className="px-2 py-0.5 text-xs bg-[#333333] text-white rounded-[2px]">
                      Sale
                    </span>
                  </>
                )}
              </div>
            </div>

            <hr className="border-[#E8E0D2]" />

            {/* Color Swatches */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider text-[#141210]/70">Color</span>
                <span className="font-medium text-[#141210]">{activeSwatch.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.swatches.map((swatch, idx) => (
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

            {/* Equal-width rectangular Size Buttons (border-radius: 0 from settings_data.json) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider text-[#141210]/70">Size</span>
                <span className="text-[#141210]/60">True to relaxed atelier fit</span>
              </div>
              <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${product.sizes.length}, minmax(0, 1fr))` }}
              >
                {product.sizes.map((size) => {
                  const selected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 text-xs font-medium border transition-colors cursor-pointer rounded-none ${
                        selected
                          ? 'bg-black text-white border-black'
                          : 'bg-[#FAF8F4] text-[#141210] border-[#e6e6e6] hover:bg-[#f5f5f5]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Stacked Buy Buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-wider text-[#141210]/70">Qty</span>
                <div className="inline-flex items-center border border-[#8C6423]/40 rounded-[8px]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 hover:bg-[#E8E0D2] transition-colors cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 text-sm font-medium min-w-[2.5rem] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 hover:bg-[#E8E0D2] transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(product, selectedSize, activeSwatch.name, quantity)}
                className={`w-full btn-fabrician-primary ${
                  product.inStock
                    ? 'bg-[#8C6423] text-[#E8E0D2] hover:bg-[#23170D]'
                    : 'bg-[#E8E0D2] text-[#141210]/50 cursor-not-allowed'
                }`}
              >
                {product.inStock ? 'Add to cart' : 'Sold out'}
              </button>

              {product.inStock && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full btn-fabrician-secondary border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-white"
                >
                  Buy it now
                </button>
              )}
            </div>

            {/* Product Description */}
            <p className="text-sm leading-relaxed text-[#141210]/85 pt-2">{product.description}</p>

            {/* Textile Details Accordions */}
            <div className="border-t border-[#E8E0D2] divide-y divide-[#E8E0D2]">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((v) => (v === 'composition' ? null : 'composition'))
                  }
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-left cursor-pointer"
                >
                  <span>Textile &amp; Provenance</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      openAccordion === 'composition' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'composition' && (
                  <p className="pb-4 text-xs leading-relaxed text-[#141210]/75">
                    {product.composition}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion((v) => (v === 'care' ? null : 'care'))}
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-left cursor-pointer"
                >
                  <span>Care Instructions</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${openAccordion === 'care' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <p className="pb-4 text-xs leading-relaxed text-[#141210]/75">{product.care}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* You may also like (product_recommendations_qggXJq) */}
        <section className="pt-16 mt-16 border-t border-[#E8E0D2]">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-black mb-7">
            You may also like
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomImage(null)}
            className="absolute top-5 right-5 p-2 text-white hover:opacity-75 cursor-pointer"
          >
            <X size={24} />
          </button>
          <img
            src={zoomImage}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}

      {/* Express Buy Now Confirmation Modal */}
      {instantOrderDone && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setInstantOrderDone(false)}
        >
          <div
            className="bg-[#FAF8F4] text-[#141210] max-w-md w-full p-7 rounded-[4px] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-[#8C6423]">
              <Check size={20} />
              <h3 className="font-heading text-lg font-bold text-black">Order Reserved</h3>
            </div>
            <p className="text-sm text-[#141210]/80 leading-relaxed">
              Your express reservation for <strong>{quantity} × {product.title}</strong> (
              {activeSwatch.name}, Size {selectedSize}) totaling{' '}
              <strong>{formatPrice(product.price * quantity)}</strong> has been confirmed in this
              preview storefront.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setInstantOrderDone(false)}
                className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2] py-2 px-5 text-xs"
              >
                Continue shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
