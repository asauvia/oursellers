import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';
import { ECOSYSTEM_APPS } from '../data/oursellersData';

const ACCENT_MAP = {
  emerald: {
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dot: 'text-emerald-400',
    border: 'hover:border-emerald-500/40',
  },
  blue: {
    pill: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    dot: 'text-blue-400',
    border: 'hover:border-blue-500/40',
  },
  orange: {
    pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    dot: 'text-orange-400',
    border: 'hover:border-orange-500/40',
  },
  violet: {
    pill: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    dot: 'text-violet-400',
    border: 'hover:border-violet-500/40',
  },
};

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="py-16 lg:py-24 bg-[#0B1120] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-2">
            <Layers className="w-4 h-4" />
            Complete 4-App Suite + Web Platform
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            One Connected Ecosystem. Built for Scale.
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Every order flows seamlessly across Customer, Partner Store,
            Doorstep Delivery Executive, and Central Admin Command.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ECOSYSTEM_APPS.map((app) => {
            const style = ACCENT_MAP[app.accent] || ACCENT_MAP.emerald;
            return (
              <div
                key={app.name}
                className={`rounded-2xl bg-slate-900/90 border border-white/10 p-6 transition-all duration-200 ${style.border}`}
              >
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold border ${style.pill}`}
                >
                  {app.badge}
                </span>
                <h3 className="text-lg font-extrabold text-white mt-4">
                  {app.name}
                </h3>
                <p className="text-xs font-semibold text-slate-400 mt-0.5">
                  {app.role}
                </p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  {app.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                  {app.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300"
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${style.dot}`} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
