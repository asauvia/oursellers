'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Smartphone,
  Laptop,
  Camera,
  Tablet,
  Zap,
  RefreshCw,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react';
import { deviceModels } from '@/lib/casmikData';

interface ShowcaseItem {
  id: string;
  category: string;
  headline: string;
  highlight: string;
  subtext: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  payoutLabel: string;
  turnaround: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'phones',
    category: 'Smartphones',
    headline: 'Unlock Peak Value for Your ',
    highlight: 'Flagship Phone',
    subtext:
      'Skip classifieds and lowball offers. Get an AI-backed valuation in under 60 seconds with same-day doorstep verification and instant UPI settlement.',
    ctaLabel: 'Estimate Phone Value',
    ctaHref: '/sell-device-get-quote?cat=cat-smartphone',
    image: '/assets/images/categories/smartphone-banner.png',
    payoutLabel: 'Up to ₹85,000 Payout',
    turnaround: '15-Min Doorstep Check',
  },
  {
    id: 'laptops',
    category: 'MacBooks & Laptops',
    headline: 'Turn Unused ',
    highlight: 'MacBooks & Laptops',
    subtext:
      'Transparent diagnostics for Apple Silicon, Dell XPS, ThinkPad, and creator workstations—zero last-minute price cuts and free pickup.',
    ctaLabel: 'Estimate Laptop Value',
    ctaHref: '/sell-device-get-quote?cat=cat-laptop',
    image: '/assets/images/categories/laptop.png',
    payoutLabel: 'Up to ₹1,10,000 Payout',
    turnaround: 'Free Insured Pickup',
  },
  {
    id: 'cameras',
    category: 'Cameras & Lenses',
    headline: 'Trade Pro ',
    highlight: 'Mirrorless & Cinema Gear',
    subtext:
      'Built for creators and studios. Objective shutter-count and optics evaluation for Sony Alpha, Canon RF, Nikon Z, and Fujifilm bodies.',
    ctaLabel: 'Estimate Camera Value',
    ctaHref: '/sell-device-get-quote?cat=cat-dslr',
    image: 'https://camsik.com/img/Category/a44c5d48-0f22-4db2-bef9-f0edb0fb54f7.png',
    payoutLabel: 'Up to ₹1,45,000 Payout',
    turnaround: 'Specialist Verification',
  },
  {
    id: 'tablets',
    category: 'iPads & Tablets',
    headline: 'Cash Out Your ',
    highlight: 'iPads & Pro Tablets',
    subtext:
      'Fast, certified trade-in for iPad Pro, iPad Air, and Galaxy Tab series with military-grade data erasure before resale.',
    ctaLabel: 'Estimate Tablet Value',
    ctaHref: '/sell-device-get-quote?cat=cat-tablet',
    image: '/assets/images/categories/tablet.png',
    payoutLabel: 'Up to ₹62,000 Payout',
    turnaround: 'Instant Bank / UPI',
  },
];

const HERO_MODES = [
  { id: 'sell', label: 'Sell Gear', icon: Zap, href: '/sell-device-get-quote' },
  { id: 'buy', label: 'Buy Certified', icon: ShoppingBag, href: '/buy-refurbished' },
  { id: 'swap', label: '1-Step Swap', icon: RefreshCw, href: '/exchange-device' },
];

const CATEGORY_ICONS = [Smartphone, Laptop, Camera, Tablet];

export default function HeroBannerCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeMode, setActiveMode] = useState('sell');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const item = SHOWCASE_ITEMS[activeIdx];
  const filteredModels = searchQuery.trim()
    ? deviceModels.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-white pt-10 pb-16 lg:pt-14 lg:pb-20">
      {/* Subtle architectural dot & warm-amber/emerald radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 w-[560px] h-[560px] rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Mode Switcher + Editorial Copy + Search */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mode Switcher Tabs */}
            <div className="inline-flex items-center p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              {HERO_MODES.map((m) => {
                const Icon = m.icon;
                const isSelected = activeMode === m.id;
                return (
                  <Link
                    key={m.id}
                    href={m.href}
                    onMouseEnter={() => setActiveMode(m.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-md'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label}</span>
                  </Link>
                );
              })}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] tracking-tight text-balance">
              {item.headline}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                {item.highlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">
              {item.subtext}
            </p>

            {/* Unified Search + Primary CTA */}
            <div className="max-w-xl space-y-3">
              <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-center bg-white rounded-2xl p-1.5 shadow-2xl gap-1.5 sm:gap-0">
                  <div className="flex items-center flex-1 min-w-0">
                    <Search className="w-4 h-4 text-slate-400 ml-3 flex-shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowDropdown(true);
                      }}
                      onFocus={() => {
                        if (searchQuery) setShowDropdown(true);
                      }}
                      placeholder="Search your device (e.g. iPhone 16 Pro, MacBook M3, Sony A7)..."
                      className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <Link
                    href={item.ctaHref}
                    className="w-full sm:w-auto justify-center px-5 py-3 rounded-xl bg-[#0F172A] hover:bg-emerald-600 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all flex items-center gap-2"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                {showDropdown && filteredModels.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-100">
                    {filteredModels.map((m) => (
                      <Link
                        key={m.id}
                        href={`/sell-device-get-quote?model=${m.slug}`}
                        onClick={() => setShowDropdown(false)}
                        className="flex items-center justify-between p-3 hover:bg-emerald-50/70 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 p-1 flex items-center justify-center">
                            <img src={m.image} alt={m.name} className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{m.name}</p>
                            <p className="text-xs text-slate-500">
                              Est. up to ₹{m.basePrice.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-emerald-600">Lock Price →</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Assurance Micro-badges */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Zero Hidden Deductions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  DoD Military Data Wipe
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  200+ Cities Coverage
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Product Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
              {/* Top Category Selector inside card */}
              <div className="grid grid-cols-4 gap-1.5 mb-5">
                {SHOWCASE_ITEMS.map((s, idx) => {
                  const Icon = CATEGORY_ICONS[idx] || Smartphone;
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-[11px] font-bold transition-all border ${
                        active
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="truncate max-w-full">{s.category.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Product Display */}
              <div className="relative h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 flex items-center justify-center p-4">
                <img
                  src={item.image}
                  alt={item.category}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Bottom Info Bar */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-emerald-400">{item.payoutLabel}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.turnaround}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs font-semibold text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>oursellers Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
