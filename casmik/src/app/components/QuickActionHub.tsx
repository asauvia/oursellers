'use client';
import React from 'react';
import Link from 'next/link';
import {
  Zap,
  ShoppingBag,
  ArrowLeftRight,
  Camera,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

const ACTION_CARDS = [
  {
    title: 'Instant Cash Trade-In',
    tag: 'SELL',
    description:
      'Turn used smartphones, MacBooks, tablets, and cameras into spot UPI cash with free doorstep inspection.',
    href: '/sell-device-get-quote',
    cta: 'Get Instant Quote',
    icon: Zap,
    accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    featured: true,
  },
  {
    title: 'Verified Refurbished Store',
    tag: 'BUY',
    description:
      'Shop 45-point lab-tested flagships up to 70% off retail, backed by a 6–12 month warranty.',
    href: '/buy-refurbished',
    cta: 'Browse Catalog',
    icon: ShoppingBag,
    accent: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    btnClass: 'bg-slate-900 hover:bg-indigo-600 text-white',
    featured: false,
  },
  {
    title: '1-Step Doorstep Swap',
    tag: 'EXCHANGE',
    description:
      'Upgrade in a single visit. Hand over your old device and receive your certified upgrade on the spot.',
    href: '/exchange-device',
    cta: 'Start Exchange',
    icon: ArrowLeftRight,
    accent: 'text-amber-600 bg-amber-50 border-amber-200',
    btnClass: 'bg-slate-900 hover:bg-amber-600 text-white',
    featured: false,
  },
  {
    title: 'Creator Gear Rentals',
    tag: 'RENT',
    description:
      'Book sensor-cleaned mirrorless cameras, cinema bodies, and prime lenses for shoots and productions.',
    href: '/rental-cameras',
    cta: 'Explore Rentals',
    icon: Camera,
    accent: 'text-rose-600 bg-rose-50 border-rose-200',
    btnClass: 'bg-slate-900 hover:bg-rose-600 text-white',
    featured: false,
  },
];

export default function QuickActionHub() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 max-w-screen-2xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-1.5">
            oursellers ReCommerce Suite
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Choose How You Want to Move Tech
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          100% Transparent • Zero Hidden Fees
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {ACTION_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bento-card p-6 flex flex-col justify-between bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider border ${card.accent}`}
                  >
                    {card.tag}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <Link
                href={card.href}
                className={`mt-6 w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all ${card.btnClass}`}
              >
                <span>{card.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
