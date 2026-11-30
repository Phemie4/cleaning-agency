import { useState } from 'react';
import { Check } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [spaceType, setSpaceType] = useState('Home or Apartment');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ id: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please describe your space or inquiry in a few words.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, spaceType, message }),
      });
      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || 'Unable to send your message. Please try again.');
        return;
      }

      setSuccessInfo(payload);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while contacting dispatch. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 lg:py-20 scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Dispatch Info */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#666666] mb-3">
              Contact Dispatch
            </p>
            <h2 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              Start a{' '}
              <span className="highlight-mark">conversation</span> with our team.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#666666] max-w-[42ch]">
              Planning a recurring home schedule, an office cleaning contract, or a
              post-renovation cleanup? Reach our booking desk directly.
            </p>

            <dl className="mt-10 space-y-6 border-t border-[#111111]/10 pt-8 text-[15px]">
              <div>
                <dt className="text-[12px] font-medium text-[#666666]">
                  Dispatch Email
                </dt>
                <dd className="mt-1 font-medium text-[#111111]">
                  dispatch@lusterstudio.co
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#666666]">
                  Telephone
                </dt>
                <dd className="mt-1 font-mono text-[#111111] tabular-nums">
                  +1 (212) 555-0194
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#666666]">
                  Operating Windows
                </dt>
                <dd className="mt-1 text-[#111111]">
                  Monday – Saturday · 07:00 – 21:00 EST
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#666666]">
                  Service Headquarters
                </dt>
                <dd className="mt-1 text-[#111111]">
                  148 Lafayette St, Suite 6B, New York
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#111111]/12 p-6 sm:p-10">
            {successInfo ? (
              <div className="py-8 flex flex-col items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#FFD91A] flex items-center justify-center text-[#111111]">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-[Manrope] font-bold text-[24px] text-[#111111]">
                  Inquiry Logged ({successInfo.id})
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#666666] max-w-[46ch]">
                  {successInfo.message}
                </p>
                <button
                  type="button"
                  onClick={() => setSuccessInfo(null)}
                  className="mt-2 px-5 py-2.5 rounded-full border border-[#111111] text-[14px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="pb-4 border-b border-[#111111]/10">
                  <h3 className="font-[Manrope] font-bold text-[20px] text-[#111111]">
                    Direct Booking &amp; Support Inquiry
                  </h3>
                  <p className="text-[14px] text-[#666666] mt-1">
                    For custom home plans, recurring office contracts, or walk-through requests.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#FFF5F5] border border-[#C53030]/35 text-[13px] text-[#9B2C2C] font-medium"
                  >
                    Error: {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#111111] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Julian Mercer"
                      className="w-full px-4 py-3 border border-[#111111]/18 bg-[#F8F8F5] text-[15px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#111111] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="julian@example.com"
                      className="w-full px-4 py-3 border border-[#111111]/18 bg-[#F8F8F5] text-[15px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-space"
                    className="block text-[13px] font-medium text-[#111111] mb-1.5"
                  >
                    Space Category
                  </label>
                  <select
                    id="contact-space"
                    value={spaceType}
                    onChange={(e) => setSpaceType(e.target.value)}
                    className="w-full px-4 py-3 border border-[#111111]/18 bg-[#F8F8F5] text-[15px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                  >
                    <option value="Home or Apartment">Home or Apartment</option>
                    <option value="Office or Commercial Space">Office or Commercial Space</option>
                    <option value="Retail Shop or Clinic">Retail Shop or Clinic</option>
                    <option value="Post-Renovation or Move-Out">Post-Renovation or Move-Out</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#111111] mb-1.5"
                  >
                    How Can We Help?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your approximate home or office size, number of rooms, and preferred schedule..."
                    className="w-full px-4 py-3 border border-[#111111]/18 bg-[#F8F8F5] text-[15px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-3.5 rounded-full bg-[#111111] text-white text-[15px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
