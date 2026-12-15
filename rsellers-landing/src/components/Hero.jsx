import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Zap,
  Shield,
  Truck,
} from 'lucide-react';
import { DEVICE_CATALOG, CONDITION_MULTIPLIERS } from '../data/oursellersData';

const CATEGORIES = Object.keys(DEVICE_CATALOG);

export default function Hero({ onBookDevice }) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [modelIndex, setModelIndex] = useState(0);
  const [conditionId, setConditionId] = useState('flawless');

  const models = DEVICE_CATALOG[category] || [];
  const selectedModel = models[modelIndex] || models[0];
  const condition =
    CONDITION_MULTIPLIERS.find((c) => c.id === conditionId) ||
    CONDITION_MULTIPLIERS[0];

  const estimatedPayout = selectedModel
    ? Math.round((selectedModel.basePayout * condition.factor) / 100) * 100
    : 0;

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setModelIndex(0);
  };

  return (
    <section className="relative overflow-hidden bg-[#0B1120] text-white pt-14 pb-20 lg:pt-20 lg:pb-28">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[480px] h-[360px] rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-wide text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            INDIA&apos;S MODERN RECOMMERCE PLATFORM
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
            Peak Value for Your Tech.{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Sell, Buy &amp; Exchange
            </span>{' '}
            in Minutes.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Turn old smartphones, MacBooks, tablets, and pro cameras into
            instant UPI cash—or upgrade to 45-point certified refurbished gear
            with up to 12 months warranty.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#book-pickup"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-emerald-500/25"
            >
              Sell Device Now
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all"
            >
              Browse Refurbished
            </a>
          </div>

          {/* Trust metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold font-tabular text-white">
                3.4L+
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Devices Handled</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold font-tabular text-emerald-400">
                60 Sec
              </p>
              <p className="text-xs text-slate-400 mt-0.5">AI Valuation</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold font-tabular text-white">
                45-Pt
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Certified QA</p>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Instant Quote Estimator */}
        <div className="lg:col-span-5">
          <div
            id="quote-estimator"
            className="rounded-3xl bg-slate-900/90 border border-white/15 p-6 sm:p-7 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Live AI Estimator
                </p>
                <h2 className="text-lg font-extrabold text-white">
                  Check Your Instant Payout
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-500/25">
                Zero Fees
              </span>
            </div>

            {/* Category pills */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">
                  1. Select Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        category === cat
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model select */}
              <div>
                <label
                  htmlFor="hero-model-select"
                  className="block text-xs font-semibold text-slate-400 mb-2"
                >
                  2. Select Device Model
                </label>
                <select
                  id="hero-model-select"
                  value={modelIndex}
                  onChange={(e) => setModelIndex(Number(e.target.value))}
                  className="w-full rounded-xl bg-slate-800 border border-white/15 px-3.5 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {models.map((m, idx) => (
                    <option key={m.name} value={idx}>
                      {m.brand} {m.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Condition selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">
                  3. Physical Condition
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {CONDITION_MULTIPLIERS.map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      onClick={() => setConditionId(cond.id)}
                      className={`p-2.5 rounded-xl text-left border transition-all ${
                        conditionId === cond.id
                          ? 'bg-emerald-500/15 border-emerald-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <p className="text-xs font-bold">{cond.label}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                        {cond.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Payout Result */}
              <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-300">
                    Estimated Instant Cash
                  </p>
                  <p className="text-3xl font-extrabold font-tabular text-white mt-0.5">
                    ₹{estimatedPayout.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onBookDevice(
                      `${selectedModel?.brand} ${selectedModel?.name} (${condition.label})`
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shrink-0 transition-all"
                >
                  Lock Price →
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                <span className="inline-flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" /> Spot UPI
                </span>
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-400" /> Free Pickup
                </span>
                <span className="inline-flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" /> DoD Data Wipe
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
