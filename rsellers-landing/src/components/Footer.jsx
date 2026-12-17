import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer({ prefilledDevice, onOpenPrivacy }) {
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState(prefilledDevice || '');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefilledDevice) {
      setDevice(prefilledDevice);
      setSubmitted(false);
    }
  }, [prefilledDevice]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <footer className="bg-[#0B1120] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Book Pickup / Callback CTA */}
        <div
          id="book-pickup"
          className="rounded-3xl bg-gradient-to-br from-emerald-600/20 via-slate-900 to-indigo-600/20 border border-white/15 p-7 sm:p-10 mb-14 grid lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> Free Doorstep Pickup
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Sell, Buy, or Exchange on oursellers?
            </h2>
            <p className="text-sm text-slate-300">
              Enter your mobile number and device name—our team will lock your
              quote and schedule a doorstep visit.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-5 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-white">
                    Quote request received!
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Our oursellers specialist will contact {phone} shortly
                    {device ? ` for ${device}` : ''}.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    placeholder="Device (e.g. iPhone 15 Pro)"
                    aria-label="Device model"
                    className="w-full rounded-xl bg-slate-900/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit Mobile Number"
                    aria-label="Mobile number"
                    className="w-full rounded-xl bg-slate-900/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition-all"
                >
                  Request Instant Callback
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <img
              src="/app_logo.png"
              alt="OurSeller"
              className="h-8 w-auto object-contain bg-white rounded-lg px-2 py-0.5"
            />
            <span>· Verified ReCommerce Ecosystem</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#catalog" className="hover:text-white transition-colors">Catalog</a>
            <a href="#ecosystem" className="hover:text-white transition-colors">Apps</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                if (onOpenPrivacy) {
                  e.preventDefault();
                  onOpenPrivacy();
                }
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
          </div>
          <p>© {new Date().getFullYear()} oursellers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
