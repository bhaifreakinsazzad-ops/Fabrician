import { Check } from 'lucide-react';
import { FormEvent, useState } from 'react';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F4] text-[#141210]">
      <div className="page-width max-w-2xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-black tracking-tight">
            Atelier &amp; Contact
          </h1>
          <p className="text-base text-[#141210]/75 leading-relaxed">
            For bespoke textile inquiries, studio appointments, or garment care guidance, write to
            our atelier team directly.
          </p>
        </div>

        {sent ? (
          <div className="bg-[#F2ECE1] text-[#141210] p-8 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#8C6423] text-white mx-auto flex items-center justify-center">
              <Check size={20} />
            </div>
            <h2 className="font-heading text-xl font-bold text-black">Message Received</h2>
            <p className="text-sm text-[#141210]/80">
              Our studio concierge will reply within one business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-[#8C6423]/40 rounded-[8px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8C6423]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full border border-[#8C6423]/40 rounded-[8px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8C6423]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-msg" className="block text-xs uppercase tracking-wider">
                Message *
              </label>
              <textarea
                id="contact-msg"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about the garment or textile inquiry..."
                className="w-full border border-[#8C6423]/40 rounded-[8px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8C6423]"
              />
            </div>

            <button
              type="submit"
              className="btn-fabrician-primary bg-[#8C6423] text-[#E8E0D2] hover:bg-[#23170D]"
            >
              Send inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
