import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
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
    isCartOpen,
    setIsCartOpen,
    formatPrice,
    navigate,
  } = useStore();

  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const total = Math.max(0, cartSubtotal - discountAmount);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex justify-end"
      onClick={() => {
        setCheckedOut(false);
        setIsCartOpen(false);
      }}
    >
      <aside
        className="w-full max-w-md bg-[#FAF8F4] text-[#141210] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8E0D2] flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-black">
            Cart ({cartCount})
          </h2>
          <button
            type="button"
            aria-label="Close cart drawer"
            onClick={() => {
              setCheckedOut(false);
              setIsCartOpen(false);
            }}
            className="p-1.5 hover:opacity-70 cursor-pointer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {checkedOut ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#F2ECE1] text-[#8C6423] mx-auto flex items-center justify-center">
                <Check size={24} />
              </div>
              <h3 className="font-heading text-xl font-bold text-black">
                Thank you for your order
              </h3>
              <p className="text-sm text-[#141210]/75 leading-relaxed">
                Your Fabrician atelier order has been recorded for this storefront session.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  setIsCartOpen(false);
                  navigate({ page: 'collection', handle: 'all' });
                }}
                className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2]"
              >
                Continue browsing
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-base text-[#141210]/70">Your shopping bag is currently empty.</p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate({ page: 'collection', handle: 'all' });
                }}
                className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2]"
              >
                Explore collection
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#E8E0D2]">
                {cart.map((item) => (
                  <div key={item.key} className="py-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate({ page: 'product', handle: item.handle });
                      }}
                      className="w-20 h-24 bg-[#F2ECE1] shrink-0 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-medium text-black">{item.title}</h3>
                          <p className="text-xs text-[#141210]/65 mt-0.5">
                            {item.colorName} · Size {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.title}`}
                          onClick={() => removeFromCart(item.key)}
                          className="text-[#141210]/45 hover:text-[#141210] p-1 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-[#E8E0D2] rounded-[6px]">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="p-1.5 hover:bg-[#E8E0D2] cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="p-1.5 hover:bg-[#E8E0D2] cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-sm font-medium">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Note */}
              <div className="pt-2 space-y-1.5">
                <label
                  htmlFor="drawer-order-note"
                  className="block text-xs uppercase tracking-wider text-[#141210]/70"
                >
                  Atelier Note
                </label>
                <textarea
                  id="drawer-order-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Gift note or garment tailoring instructions..."
                  className="w-full border border-[#8C6423]/30 rounded-[8px] px-3 py-2 text-xs focus:outline-none focus:border-[#8C6423]"
                />
              </div>

              {/* Discount Code */}
              <div className="space-y-1.5">
                <label
                  htmlFor="drawer-discount"
                  className="block text-xs uppercase tracking-wider text-[#141210]/70"
                >
                  Discount Code (try ATELIER10)
                </label>
                <input
                  id="drawer-discount"
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Enter code"
                  className="w-full border border-[#8C6423]/30 rounded-[8px] px-3 py-2 text-xs focus:outline-none focus:border-[#8C6423]"
                />
              </div>
            </>
          )}
        </div>

        {/* Summary Footer in Scheme 2 (#141210) */}
        {cart.length > 0 && !checkedOut && (
          <div className="bg-[#141210] text-[#E8E0D2] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between opacity-80">
                <span>Subtotal</span>
                <span>{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#D8B36A]">
                  <span>Discount (10%)</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-white pt-1 border-t border-white/10">
                <span>Estimated Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full btn-fabrician-primary bg-[#D8B36A] text-[#141210] hover:bg-[#D8B36A]"
              >
                Check out
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate({ page: 'cart' });
                }}
                className="w-full text-center text-xs text-[#D8B36A] hover:underline py-1 cursor-pointer"
              >
                View full cart page
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
