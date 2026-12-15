export const DEVICE_CATALOG = {
  Smartphones: [
    { name: 'iPhone 15 Pro Max', brand: 'Apple', basePayout: 84500, buyPrice: 89999, tag: 'Hot Buyback' },
    { name: 'Galaxy S24 Ultra', brand: 'Samsung', basePayout: 72000, buyPrice: 78500, tag: 'AI Flagship' },
    { name: 'iPhone 14 Pro', brand: 'Apple', basePayout: 61500, buyPrice: 64999, tag: 'Top Seller' },
    { name: 'OnePlus 12 5G', brand: 'OnePlus', basePayout: 39000, buyPrice: 44999, tag: 'Fast Moving' },
  ],
  Laptops: [
    { name: 'MacBook Pro 14" M3', brand: 'Apple', basePayout: 108000, buyPrice: 118999, tag: 'Pro Pick' },
    { name: 'MacBook Air M2', brand: 'Apple', basePayout: 64000, buyPrice: 69999, tag: 'Best Value' },
    { name: 'Dell XPS 15 OLED', brand: 'Dell', basePayout: 76000, buyPrice: 84999, tag: 'Creator Spec' },
    { name: 'ThinkPad X1 Carbon', brand: 'Lenovo', basePayout: 54000, buyPrice: 61500, tag: 'Enterprise' },
  ],
  Cameras: [
    { name: 'Sony Alpha A7 IV', brand: 'Sony', basePayout: 142000, buyPrice: 156000, tag: 'Cinema Grade' },
    { name: 'Canon EOS R6 Mark II', brand: 'Canon', basePayout: 138000, buyPrice: 149500, tag: 'Wedding Pro' },
    { name: 'Fujifilm X-T5 Body', brand: 'Fujifilm', basePayout: 96000, buyPrice: 109000, tag: '40MP Sensor' },
    { name: 'Nikon Z6 II Kit', brand: 'Nikon', basePayout: 92000, buyPrice: 104500, tag: 'Full Frame' },
  ],
  Tablets: [
    { name: 'iPad Pro 12.9" M2', brand: 'Apple', basePayout: 62000, buyPrice: 68999, tag: 'Studio Pick' },
    { name: 'Galaxy Tab S9 Ultra', brand: 'Samsung', basePayout: 54000, buyPrice: 59999, tag: 'AMOLED' },
    { name: 'iPad Air 5th Gen', brand: 'Apple', basePayout: 34500, buyPrice: 39999, tag: 'Student Fav' },
    { name: 'iPad Mini 6', brand: 'Apple', basePayout: 29000, buyPrice: 33500, tag: 'Compact' },
  ],
};

export const CONDITION_MULTIPLIERS = [
  { id: 'flawless', label: 'Flawless', desc: 'Zero scratches, 90%+ battery', factor: 1.0 },
  { id: 'good', label: 'Good', desc: 'Minor micro-wear, 100% functional', factor: 0.88 },
  { id: 'fair', label: 'Fair', desc: 'Visible signs of use, working', factor: 0.72 },
];

export const ECOSYSTEM_APPS = [
  {
    name: 'oursellers User App',
    role: 'Customer Mobile App',
    accent: 'emerald',
    badge: 'iOS & Android',
    description: '60-second AI device valuation, live order tracking, 45-point refurbished store, and 1-step doorstep exchange.',
    highlights: ['Instant UPI Payouts', 'Live Executive Tracking', 'In-App Diagnostic Check'],
  },
  {
    name: 'oursellers Partner Hub',
    role: 'Merchant & Store Suite',
    accent: 'blue',
    badge: 'Store Operations',
    description: 'Real-time lead alerts, 45-point inspection workflows, payout float wallet, and rider fleet management.',
    highlights: ['Live SSE Order Alerts', 'Wallet & Ledger Guard', 'Rider Dispatch Control'],
  },
  {
    name: 'oursellers Delivery Fleet',
    role: 'Field Executive App',
    accent: 'orange',
    badge: 'Doorstep Logistics',
    description: 'High-visibility dark-mode field app for doorstep pickup verification, OTP handoffs, and instant customer payouts.',
    highlights: ['Step-by-Step Doorstep QA', 'Instant Payout Verification', 'Hub Deposit Tracking'],
  },
  {
    name: 'oursellers Admin Suite',
    role: 'Central Command Center',
    accent: 'violet',
    badge: 'Enterprise Control',
    description: 'Full catalog & pricing engine, partner approvals, payout settlements, coupon rules, and live revenue analytics.',
    highlights: ['Dynamic Pricing Matrix', 'Payout & Escrow Approval', 'Multi-City Pincode Control'],
  },
];

export const FAQS = [
  {
    q: 'How fast do I receive cash when selling my device on oursellers?',
    a: 'Once our verified field executive completes the 5-minute doorstep diagnostic check, your payout is transferred instantly via UPI, IMPS, or Bank Transfer before they leave your doorstep.',
  },
  {
    q: 'What warranty is included with oursellers Certified Refurbished devices?',
    a: 'Every refurbished smartphone, laptop, tablet, and camera undergoes a strict 45-point quality check and includes a 6 to 12 month comprehensive warranty plus a 7-day hassle-free replacement guarantee.',
  },
  {
    q: 'How does the 1-Step Doorstep Exchange work?',
    a: 'Select your current device for trade-in and pick your certified upgrade. Our executive inspects your old gear, applies the trade-in value + exchange bonus, and hands over your new device in a single visit.',
  },
  {
    q: 'Is my personal data safely erased before resale?',
    a: 'Yes. Every device undergoes a certified DoD-grade multi-pass data wipe with a tamper-proof erasure certificate so zero personal photos, logins, or files remain.',
  },
];
