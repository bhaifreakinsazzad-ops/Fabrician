import { ArrowRight, Check } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useStore } from '../context/StoreContext';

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
    <footer className="bg-[#add8e6] text-[#041116] pt-16 pb-6">
      <div className="page-width">
        <div className="flex flex-col md:flex-row justify-between gap-12 pb-16">
          {/* Left Columns: Shop + Connect */}
          <div className="flex flex-wrap gap-14 md:gap-20">
            <div className="flex flex-col gap-3">
              <h3 className="font-heading text-[1.125rem] font-semibold text-black">Shop</h3>
              <ul className="flex flex-col gap-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'all' })}
                    className="hover:text-[#343c56] transition-colors cursor-pointer"
                  >
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'outerwear' })}
                    className="hover:text-[#343c56] transition-colors cursor-pointer"
                  >
                    Structured Outerwear
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collection', handle: 'separates' })}
                    className="hover:text-[#343c56] transition-colors cursor-pointer"
                  >
                    Tactile Separates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'contact' })}
                    className="hover:text-[#343c56] transition-colors cursor-pointer"
                  >
                    Atelier &amp; Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-heading text-[1.125rem] font-semibold text-black">Connect</h3>
              <ul className="flex flex-col gap-2 text-sm">
                <li>
                  <a
                    href="#facebook"
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyModal('Facebook — @fabrician.atelier');
                    }}
                    className="hover:text-[#343c56] underline-offset-4 hover:underline"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="#instagram"
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyModal('Instagram — @fabrician.atelier');
                    }}
                    className="hover:text-[#343c56] underline-offset-4 hover:underline"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#tiktok"
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicyModal('TikTok — @fabrician.atelier');
                    }}
                    className="hover:text-[#343c56] underline-offset-4 hover:underline"
                  >
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Join the Atelier Newsletter */}
          <div className="w-full md:w-[46%] flex flex-col justify-between gap-4">
            <h3 className="font-heading text-[1.125rem] font-semibold text-black">
              join the atelier
            </h3>
            {subscribed ? (
              <div className="flex items-center gap-2 py-3 border-b border-[#090b11] text-sm font-medium text-[#090b11]">
                <Check size={16} />
                <span>Welcome to the Fabrician atelier dispatch. Use code ATELIER10 in your bag.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-[#090b11] pb-2 gap-3"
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
                  className="w-full bg-transparent text-lg md:text-xl text-[#090b11] placeholder:text-[#041116]/55 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2 text-[#090b11] hover:text-[#343c56] transition-colors cursor-pointer"
                >
                  <ArrowRight size={20} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Utilities Bar */}
        <div className="border-t border-[#eef4f6]/70 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#041116]/80">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Fabrician</span>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'All orders ship within 2 business days from our studio in carbon-neutral packaging. Complimentary returns within 30 days on unworn garments.',
                )
              }
              className="hover:underline cursor-pointer"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'Fabrician respects your privacy. Order preferences and bag contents are stored locally in your browser session.',
                )
              }
              className="hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal(
                  'Every Fabrician textile is woven from certified natural or recycled fibers with full mill traceability.',
                )
              }
              className="hover:underline cursor-pointer"
            >
              Textile Provenance
            </button>
          </div>
          <span className="opacity-70">Woven in small seasonal editions</span>
        </div>
      </div>

      {/* Policy / Info Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white text-[#041116] max-w-md w-full p-6 rounded-[4px] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-heading text-lg font-semibold text-black">Atelier Information</h4>
            <p className="text-sm leading-relaxed">{policyModal}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="btn-fabrician-primary bg-[#104556] text-[#eef4f6] hover:bg-[#434d70] text-xs py-2 px-5"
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
