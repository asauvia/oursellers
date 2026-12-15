import React, { useState } from 'react';
import { Smartphone, Laptop, Camera, Tablet, ArrowUpRight } from 'lucide-react';
import { DEVICE_CATALOG } from '../data/oursellersData';

const TAB_ICONS = {
  Smartphones: Smartphone,
  Laptops: Laptop,
  Cameras: Camera,
  Tablets: Tablet,
};

export default function CategoriesSection({ onSelectDevice }) {
  const categories = Object.keys(DEVICE_CATALOG);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const devices = DEVICE_CATALOG[activeTab] || [];

  return (
    <section id="catalog" className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2">
              Live Market Rates
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Top Trending Devices on oursellers
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = TAB_ICONS[cat] || Smartphone;
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveTab(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    isActive
                      ? 'bg-[#0B1120] text-white border-[#0B1120] shadow-md'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {devices.map((item) => (
            <div
              key={item.name}
              className="bento-card p-5 flex flex-col justify-between bg-[#F8FAFC]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    {item.brand}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {item.name}
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-400">
                      Sell Up To
                    </p>
                    <p className="text-sm font-extrabold font-tabular text-emerald-600 mt-0.5">
                      ₹{item.basePayout.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-400">
                      Buy Refurb
                    </p>
                    <p className="text-sm font-extrabold font-tabular text-slate-900 mt-0.5">
                      ₹{item.buyPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectDevice(`${item.brand} ${item.name}`)}
                className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white hover:bg-[#0B1120] text-slate-900 hover:text-white border border-slate-200 font-bold text-xs transition-all"
              >
                Get Exact Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
