import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import type { CurrencyCode } from '../types/store';

export const FABRICIAN_LOGO_SRC = '/assets/aistudio/Untitled_design_a468bd14_a468bd14.png';

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    currency,
    setCurrency,
    locale,
    setLocale,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = route.page === 'home';
  const isTransparent = isHome && !scrolled && !mobileMenuOpen;
  const isBn = locale === 'bn';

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
      label: isBn ? 'শপ' : 'Shop',
      action: () => navigate({ page: 'collection', handle: 'all' }),
      active: route.page === 'collection',
    },
    {
      label: isBn ? 'আমাদের ব্র্যান্ড' : 'Our Houses',
      action: () => navigate({ page: 'houses' }),
      active: route.page === 'houses',
    },
    {
      label: isBn ? 'কালেকশন' : 'Collections',
      action: () => navigate({ page: 'collections' }),
      active: route.page === 'collections',
    },
    {
      label: isBn ? 'যোগাযোগ' : 'Contact',
      action: () => navigate({ page: 'contact' }),
      active: route.page === 'contact',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#141210]/80 to-transparent text-[#FAF8F4]'
          : 'bg-[#141210]/98 backdrop-blur-md text-[#FAF8F4] border-b border-[#D8B36A]/20 shadow-sm'
      }`}
    >
      <div className="page-width h-20 md:h-[84px] grid grid-cols-3 items-center">
        {/* Left: Desktop Menu or Mobile Hamburger */}
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 -ml-2 hover:text-[#D8B36A] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm tracking-wide">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`transition-colors hover:text-[#D8B36A] cursor-pointer pb-0.5 ${
                  item.active
                    ? 'text-[#D8B36A] border-b border-[#D8B36A] font-medium'
                    : 'text-[#FAF8F4]/90'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Center: Official FABRICIAN Gold & Jamdani Crest Logo */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="FABRICIAN — Made in Bangladesh Home"
            className="flex items-center justify-center py-1 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <img
              src={FABRICIAN_LOGO_SRC}
              alt="FABRICIAN — Made in Bangladesh"
              referrerPolicy="no-referrer"
              className="h-14 md:h-16 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            />
          </button>
        </div>

        {/* Right: Language + Currency + Search + Cart */}
        <div className="flex items-center justify-end gap-2.5 md:gap-4">
          <button
            type="button"
            onClick={() => setLocale(isBn ? 'en' : 'bn')}
            aria-label="Toggle language between English and Bangla"
            className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-medium tracking-wider border border-[#D8B36A]/45 text-[#FAF8F4]/90 hover:border-[#D8B36A] hover:text-[#D8B36A] transition-colors cursor-pointer"
          >
            {isBn ? 'EN' : 'বাংলা'}
          </button>

          <label className="sr-only" htmlFor="currency-select">
            Currency
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="hidden sm:inline-block bg-transparent text-xs tracking-wider uppercase text-[#FAF8F4]/85 hover:text-[#D8B36A] focus:outline-none cursor-pointer pr-1"
          >
            <option value="BDT" className="bg-[#141210] text-[#FAF8F4]">
              BDT ৳
            </option>
            <option value="USD" className="bg-[#141210] text-[#FAF8F4]">
              USD $
            </option>
            <option value="EUR" className="bg-[#141210] text-[#FAF8F4]">
              EUR €
            </option>
            <option value="GBP" className="bg-[#141210] text-[#FAF8F4]">
              GBP £
            </option>
          </select>

          <button
            type="button"
            aria-label="Search catalog"
            onClick={() => setIsSearchOpen(true)}
            className="p-1.5 hover:text-[#D8B36A] transition-colors cursor-pointer"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Open shopping bag"
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 hover:text-[#D8B36A] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-semibold rounded-full bg-[#D8B36A] text-[#141210]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141210] text-[#FAF8F4] border-t border-[#D8B36A]/20 px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.action();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-lg py-1.5 border-b border-white/10 hover:text-[#D8B36A] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex items-center justify-between text-sm opacity-85">
            <button
              type="button"
              onClick={() => setLocale(isBn ? 'en' : 'bn')}
              className="bg-[#23170D] text-[#D8B36A] px-3 py-1 border border-[#D8B36A]/40 cursor-pointer"
            >
              {isBn ? 'Switch to English' : 'বাংলা সংস্করণ'}
            </button>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-[#23170D] text-[#FAF8F4] px-2.5 py-1 rounded border border-[#D8B36A]/40"
            >
              <option value="BDT">BDT ৳</option>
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
