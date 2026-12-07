import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import type { CurrencyCode } from '../types/store';

export function Header() {
  const { route, navigate, cartCount, setIsCartOpen, setIsSearchOpen, currency, setCurrency } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = route.page === 'home';
  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { label: string; action: () => void; active: boolean }[] = [
    {
      label: 'Shop',
      action: () => navigate({ page: 'collection', handle: 'all' }),
      active: route.page === 'collection',
    },
    {
      label: 'Collections',
      action: () => navigate({ page: 'collections' }),
      active: route.page === 'collections',
    },
    {
      label: 'Outerwear',
      action: () => navigate({ page: 'collection', handle: 'outerwear' }),
      active: route.page === 'collection' && route.handle === 'outerwear',
    },
    {
      label: 'Contact',
      action: () => navigate({ page: 'contact' }),
      active: route.page === 'contact',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent text-white'
          : 'bg-[#121212] text-[#eef4f6] shadow-sm'
      }`}
    >
      <div className="page-width h-16 md:h-[72px] grid grid-cols-3 items-center">
        {/* Left: Desktop Menu or Mobile Hamburger */}
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 -ml-2 hover:opacity-75 transition-opacity cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm tracking-wide">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`transition-opacity hover:opacity-100 cursor-pointer pb-0.5 ${
                  item.active
                    ? 'opacity-100 border-b border-current font-medium'
                    : 'opacity-80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Center: Brand Logo */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="font-heading text-xl md:text-2xl font-bold tracking-tight lowercase cursor-pointer hover:opacity-85 transition-opacity"
          >
            fabrician
          </button>
        </div>

        {/* Right: Localization + Search + Cart */}
        <div className="flex items-center justify-end gap-3 md:gap-5">
          <label className="sr-only" htmlFor="currency-select">
            Currency
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="hidden sm:inline-block bg-transparent text-xs tracking-wider uppercase opacity-85 hover:opacity-100 focus:outline-none cursor-pointer pr-1"
          >
            <option value="USD" className="bg-[#121212] text-white">
              USD $
            </option>
            <option value="EUR" className="bg-[#121212] text-white">
              EUR €
            </option>
            <option value="GBP" className="bg-[#121212] text-white">
              GBP £
            </option>
          </select>

          <button
            type="button"
            aria-label="Search catalog"
            onClick={() => setIsSearchOpen(true)}
            className="p-1.5 hover:opacity-75 transition-opacity cursor-pointer"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Open shopping bag"
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 hover:opacity-75 transition-opacity flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-semibold rounded-full bg-[#add8e6] text-[#041116]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121212] text-[#eef4f6] border-t border-white/10 px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.action();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-lg py-1.5 border-b border-white/10 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex items-center justify-between text-sm opacity-80">
            <span>Currency</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-[#1e1e1e] text-white px-2.5 py-1 rounded border border-white/20"
            >
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
