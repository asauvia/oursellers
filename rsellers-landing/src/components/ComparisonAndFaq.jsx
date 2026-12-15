import React, { useState } from 'react';
import { Check, X, ChevronDown } from 'lucide-react';
import { FAQS } from '../data/oursellersData';

const COMPARISON_ROWS = [
  { feature: 'Instant 60-Sec AI Valuation', oursellers: true, local: false, classifieds: false },
  { feature: 'Free Doorstep Pickup & Spot UPI', oursellers: true, local: false, classifieds: false },
  { feature: 'Certified DoD Data Wipe', oursellers: true, local: false, classifieds: false },
  { feature: '45-Point QA & 6–12 Mo Warranty', oursellers: true, local: false, classifieds: false },
  { feature: 'Zero Bargaining / No Time-Wasters', oursellers: true, local: false, classifieds: false },
];

export default function ComparisonAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="compare" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Comparison Table */}
      <div>
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2">
            Why Choose oursellers
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            oursellers vs. Traditional Alternatives
          </h2>
        </div>

        <div className="bento-card overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Capability
                </th>
                <th className="py-4 px-6 text-sm font-extrabold text-emerald-700 bg-emerald-50/70">
                  oursellers
                </th>
                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Local Shops
                </th>
                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Classifieds
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="py-4 px-6 font-semibold text-slate-800">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 bg-emerald-50/40">
                    <span className="inline-flex w-6 h-6 rounded-full bg-emerald-500 text-white items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex w-6 h-6 rounded-full bg-slate-200 text-slate-500 items-center justify-center">
                      <X className="w-3.5 h-3.5" />
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex w-6 h-6 rounded-full bg-slate-200 text-slate-500 items-center justify-center">
                      <X className="w-3.5 h-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div id="faq" className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2">
            Got Questions?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Everything you need to know about instant valuations, doorstep
            pickups, data security, and certified refurbished warranties.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="bento-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
