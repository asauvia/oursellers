import React from 'react';
import {
  Banknote,
  ShoppingBag,
  ArrowLeftRight,
  Camera,
  Check,
} from 'lucide-react';

const SERVICES = [
  {
    title: 'Sell for Instant Cash',
    subtitle: '60-Sec AI Quote',
    description:
      'Get the highest guaranteed resale value for phones, laptops & cameras with free doorstep pickup and spot UPI payout.',
    icon: Banknote,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    accentBorder: 'border-emerald-200',
    perks: ['Zero hidden deductions', 'Spot UPI / IMPS payout', 'Certified DoD data wipe'],
  },
  {
    title: 'Buy Certified Refurbished',
    subtitle: 'Up to 70% Off Retail',
    description:
      'Shop 45-point lab-tested flagships with 90%+ battery health, genuine parts, and up to 12 months comprehensive warranty.',
    icon: ShoppingBag,
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-600',
    accentBorder: 'border-indigo-200',
    perks: ['45-point QA report', '6-12 months warranty', '7-day replacement'],
  },
  {
    title: '1-Step Doorstep Exchange',
    subtitle: '+₹5,000 Upgrade Bonus',
    description:
      'Zero downtime upgrades. Hand over your old gadget to our executive and receive your certified upgrade in one visit.',
    icon: ArrowLeftRight,
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    accentBorder: 'border-violet-200',
    perks: ['Extra exchange bonus', 'Pay difference only', 'Single doorstep swap'],
  },
  {
    title: 'Pro Camera & Gear Rentals',
    subtitle: 'Daily & Weekly Plans',
    description:
      'Rent cinema cameras, mirrorless bodies, and G-Master lenses calibrated and delivered ready-to-shoot for your next production.',
    icon: Camera,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    accentBorder: 'border-amber-200',
    perks: ['Sensor-cleaned kits', 'Flexible rental slots', 'Insured pro gear'],
  },
];

export default function ServicesHub() {
  return (
    <section id="services" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2">
          All-in-One ReCommerce Hub
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Four Powerful Ways to Move Tech with oursellers
        </h2>
        <p className="text-slate-600 mt-3 text-base">
          Built for speed, transparency, and trust—whether you&apos;re cashing out,
          buying verified tech, or upgrading on the spot.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div key={svc.title} className="bento-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${svc.accentBg} border ${svc.accentBorder} flex items-center justify-center ${svc.accentText}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${svc.accentBg} ${svc.accentText}`}
                  >
                    {svc.subtitle}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900">
                  {svc.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {svc.description}
                </p>
              </div>

              <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                {svc.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                  >
                    <Check className={`w-3.5 h-3.5 shrink-0 ${svc.accentText}`} />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
