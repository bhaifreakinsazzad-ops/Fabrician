import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CURRENCY_RATES, PRODUCTS } from '../data/catalog';
import type { CartItem, CurrencyCode, LocaleCode, Product, RouteView } from '../types/store';

interface StoreContextValue {
  route: RouteView;
  navigate: (next: RouteView) => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  locale: LocaleCode;
  setLocale: (loc: LocaleCode) => void;
  formatPrice: (usdAmount: number) => string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  discountCode: string;
  setDiscountCode: (code: string) => void;
  discountAmount: number;
  orderNote: string;
  setOrderNote: (note: string) => void;
  addToCart: (product: Product, size: string, colorName: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  quickAddProduct: Product | null;
  setQuickAddProduct: (product: Product | null) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'fabrician_cart_v1';

function parseHashToRoute(): RouteView {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  if (hash === '/houses') return { page: 'houses' };
  if (hash === '/collections') return { page: 'collections' };
  if (hash.startsWith('/collections/')) {
    return { page: 'collection', handle: hash.slice('/collections/'.length) || 'all' };
  }
  if (hash.startsWith('/products/')) {
    return { page: 'product', handle: hash.slice('/products/'.length) };
  }
  if (hash === '/cart') return { page: 'cart' };
  if (hash.startsWith('/search')) {
    const q = new URLSearchParams(hash.split('?')[1] || '').get('q') || '';
    return { page: 'search', query: q };
  }
  if (hash === '/contact') return { page: 'contact' };
  return { page: 'home' };
}

function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'houses':
      return '#/houses';
    case 'collections':
      return '#/collections';
    case 'collection':
      return `#/collections/${route.handle}`;
    case 'product':
      return `#/products/${route.handle}`;
    case 'cart':
      return '#/cart';
    case 'search':
      return `#/search?q=${encodeURIComponent(route.query)}`;
    case 'contact':
      return '#/contact';
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute());
  const [currency, setCurrency] = useState<CurrencyCode>('BDT');
  const [locale, setLocale] = useState<LocaleCode>('en');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [discountCode, setDiscountCode] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: RouteView) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const formatPrice = (usdAmount: number) => {
    const { symbol, rate } = CURRENCY_RATES[currency];
    const converted = usdAmount * rate;
    if (currency === 'BDT') {
      return `${symbol}${Math.round(converted).toLocaleString('en-US')}`;
    }
    return `${symbol}${converted.toFixed(2)}`;
  };

  const addToCart = (product: Product, size: string, colorName: string, quantity = 1) => {
    if (!product.inStock) return;
    const swatch = product.swatches.find((s) => s.name === colorName) || product.swatches[0];
    const key = `${product.id}__${size}__${swatch.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          handle: product.handle,
          title: product.title,
          size,
          colorName: swatch.name,
          colorHex: swatch.hex,
          price: product.price,
          image: swatch.image || product.images[0] || PRODUCTS[0].images[0],
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setDiscountCode('');
    setOrderNote('');
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart],
  );

  const discountAmount = useMemo(() => {
    const normalized = discountCode.trim().toUpperCase();
    if (normalized === 'ATELIER10' || normalized === 'FABRICIAN10') {
      return cartSubtotal * 0.1;
    }
    return 0;
  }, [discountCode, cartSubtotal]);

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        currency,
        setCurrency,
        locale,
        setLocale,
        formatPrice,
        cart,
        cartCount,
        cartSubtotal,
        discountCode,
        setDiscountCode,
        discountAmount,
        orderNote,
        setOrderNote,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickAddProduct,
        setQuickAddProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
