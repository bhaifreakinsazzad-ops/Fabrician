import { ArrowRight, Check } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FABRICIAN_LOGO_SRC } from './Header';

export function Footer() {
  const { navigate } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [policyModal, setPolicyModal] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#141210] text-[#FAF8F4] pt-16 pb-8 border-t border-[#D8B36A]/25">
      <div className="page-width">
        <div className="flex flex-col lg:flex-row justify-between gap-12 pb-16">
          {/* Left: Official Crest + Shop + Houses */}
          <div className="flex flex-wrap items-start gap-12 md:gap-16">
            <div className="flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="cursor-pointer hover:opacity-90 transition-opacity"
              >
                <img
                  src={FABRICIAN_LOGO_SRC}
                  alt="FABRICIAN — Made in Bangladesh"
                  referrerPolicy="no-referrer"
                  className="h-24 w-auto object-contain"
                />
              </button>
              <p className="text-xs text-[#FAF8F4]/60 max-w-[200px] leading-relaxed">
                The House of Many Identities. Contemporary Bangladeshi fashion &amp; craft.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-heading text-lg font-semibold text-[#D8B36A]">Shop</h3>
              <ul className="flex flex-col gap-2 text-sm text-[#FAF8F4]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'all' })}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'outerwear' })}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Structured Outerwear
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'separates' })}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Tactile Separates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'contact' })}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Atelier &amp; Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-heading text-lg font-semibold text-[#D8B36A]">Connect</h3>
              <ul className="flex flex-col gap-2 text-sm text-[#FAF8F4]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'houses' })}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Our Houses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal('Instagram — @fabrician.official')}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Instagram
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal('Facebook — @fabrician.official')}
                    className="hover:text-[#D8B36A] transition-colors cursor-pointer"
                  >
                    Facebook
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Join the Atelier Newsletter */}
          <div className="w-full lg:w-[40%] flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-heading text-xl font-semibold text-[#D8B36A]">
                Join the Atelier
              </h3>
              <p className="text-xs text-[#FAF8F4]/65">
                Receive seasonal releases, house dispatches, and private lookbook previews.
              </p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 py-3 border-b border-[#D8B36A] text-sm font-medium text-[#D8B36A]">
                <Check size={16} />
                <span>Welcome to the Fabrician dispatch.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-[#D8B36A]/60 pb-2 gap-3"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-base md:text-lg text-[#FAF8F4] placeholder:text-[#FAF8F4]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2 text-[#D8B36A] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight size={20} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Utilities Bar */}
        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F4]/60">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} FABRICIAN · Made in Bangladesh</span>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'All orders ship within 2 business days from Dhaka in plastic-free packaging. Returns accepted within 30 days on unworn garments.',
                )
              }
              className="hover:text-[#D8B36A] cursor-pointer"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'Fabrician respects your privacy. All personal data is handled strictly for order fulfillment and requested studio dispatches.',
                )
              }
              className="hover:text-[#D8B36A] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'Every Fabrician textile celebrates Bangladeshi craft heritage alongside certified global natural fibers.',
                )
              }
              className="hover:text-[#D8B36A] cursor-pointer"
            >
              Craft Provenance
            </button>
          </div>
          <span className="text-[#D8B36A]/80">The House of Many Identities</span>
        </div>
      </div>

      {/* Policy / Info Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-[#FAF8F4] text-[#141210] max-w-md w-full p-6 rounded-[4px] border border-[#D8B36A]/40 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-heading text-xl font-semibold text-[#141210]">
              Atelier Information
            </h4>
            <p className="text-sm leading-relaxed text-[#141210]/85">{policyModal}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="btn-fabrician-primary bg-[#23170D] text-[#FAF8F4] hover:bg-[#8C6423] text-xs py-2 px-5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
