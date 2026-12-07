import { Check, Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export function CartPageView() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    discountCode,
    setDiscountCode,
    discountAmount,
    orderNote,
    setOrderNote,
    updateQuantity,
    removeFromCart,
    clearCart,
    formatPrice,
    navigate,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  const total = Math.max(0, cartSubtotal - discountAmount);

  return (
    <div className="pt-24 pb-20 bg-white text-[#041116]">
      <div className="page-width space-y-12">
        <div className="flex items-end justify-between border-b border-[#eef4f6] pb-4">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-black">
            Cart ({cartCount})
          </h1>
          <button
            type="button"
            onClick={() => navigate({ page: 'collection', handle: 'all' })}
            className="text-sm text-[#104556] hover:underline cursor-pointer"
          >
            Continue shopping
          </button>
        </div>

        {checkedOut ? (
          <div className="py-16 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e1edf5] text-[#104556] mx-auto flex items-center justify-center">
              <Check size={24} />
            </div>
            <h2 className="font-heading text-2xl font-bold text-black">Order Confirmed</h2>
            <p className="text-sm text-[#041116]/75 max-w-md mx-auto">
              Thank you for shopping with Fabrician. Your seasonal garments have been reserved.
            </p>
            <button
              type="button"
              onClick={() => {
                setCheckedOut(false);
                navigate({ page: 'home' });
              }}
              className="btn-fabrician-primary bg-[#104556] text-[#eef4f6]"
            >
              Return home
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-lg text-[#041116]/70">Your cart is empty.</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'collection', handle: 'all' })}
              className="btn-fabrician-primary bg-[#104556] text-[#eef4f6]"
            >
              Shop featured collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 divide-y divide-[#eef4f6]">
              {cart.map((item) => (
                <div key={item.key} className="py-6 flex gap-6 items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-24 h-32 object-cover bg-[#f5f7f8] shrink-0"
                  />
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', handle: item.handle })}
                        className="font-medium text-base text-black hover:text-[#104556] cursor-pointer text-left"
                      >
                        {item.title}
                      </button>
                      <p className="text-xs text-[#041116]/65 mt-1">
                        {item.colorName} · Size {item.size}
                      </p>
                      <p className="text-xs text-[#041116]/75 mt-1">{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center gap-5">
                      <div className="inline-flex items-center border border-[#eef4f6] rounded-[8px]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-2 hover:bg-[#eef4f6] cursor-pointer"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-2 hover:bg-[#eef4f6] cursor-pointer"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span className="text-sm font-semibold min-w-[4.5rem] text-right">
                        {formatPrice(item.price * item.quantity)}
                      </span>

                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => removeFromCart(item.key)}
                        className="p-1.5 text-[#041116]/50 hover:text-[#041116] cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary in Scheme 2 (#121212) matching templates/cart.json */}
            <div className="lg:col-span-4 bg-[#121212] text-[#eef4f6] p-7 space-y-5">
              <h2 className="font-heading text-xl font-bold text-white">Order Summary</h2>

              <div className="space-y-1.5">
                <label htmlFor="cart-note" className="block text-xs uppercase tracking-wider opacity-75">
                  Atelier Note
                </label>
                <textarea
                  id="cart-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Tailoring or delivery notes..."
                  className="w-full bg-[#333333] text-white border border-[#cddfe5]/40 rounded-[8px] px-3 py-2 text-xs focus:outline-none focus:border-[#cddfe5]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cart-discount" className="block text-xs uppercase tracking-wider opacity-75">
                  Discount Code (try ATELIER10)
                </label>
                <input
                  id="cart-discount"
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="ATELIER10"
                  className="w-full bg-[#333333] text-white border border-[#cddfe5]/40 rounded-[8px] px-3 py-2 text-xs focus:outline-none focus:border-[#cddfe5]"
                />
              </div>

              <div className="space-y-2 text-sm border-t border-white/15 pt-4">
                <div className="flex justify-between opacity-80">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#add8e6]">
                    <span>Atelier Discount (10%)</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/15">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCheckedOut(true);
                  clearCart();
                }}
                className="w-full btn-fabrician-primary bg-[#cddfe5] text-[#041116] hover:bg-[#add8e6]"
              >
                Check out
              </button>
            </div>
          </div>
        )}

        {/* Featured Recommendations below cart */}
        <section className="pt-10 border-t border-[#eef4f6]">
          <h2 className="font-heading text-xl font-bold text-black mb-6">Featured Collection</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
