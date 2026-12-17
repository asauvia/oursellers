import React from 'react';
import { ArrowLeft, ShieldCheck, Lock, Smartphone, Mail } from 'lucide-react';

export default function PrivacyPolicyPage({ onBack }) {
  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900">
      <header className="sticky top-0 z-40 bg-[#0B1120] text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-200 hover:text-emerald-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/app_logo.png"
              alt="OurSeller"
              className="h-8 w-auto object-contain bg-white rounded-lg px-2 py-0.5"
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" /> Official Ecosystem Privacy Policy
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Privacy Policy — OurSeller Applications
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Effective Date: December 2026 • Applies to <strong>OurSeller User</strong>,{' '}
              <strong>OurSeller Partner</strong>, <strong>OurSeller Delivery</strong>, and{' '}
              <strong>OurSeller Admin</strong>
            </p>
          </div>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-extrabold text-slate-900">1. Overview</h2>
            <p>
              OurSeller (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates a
              connected ReCommerce platform for buying, selling, exchanging, and renting verified
              electronics. This Privacy Policy explains how we collect, use, store, and protect
              information across our mobile applications (OurSeller User, OurSeller Partner,
              OurSeller Delivery, and OurSeller Admin) and web services.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              2. Information We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Account &amp; Profile Details:</strong> Name, phone number, email address,
                and store/agent verification details when you register or sign in.
              </li>
              <li>
                <strong>Location &amp; Address Data:</strong> Pickup/delivery addresses and pincode
                serviceability information to schedule doorstep inspections and deliveries.
              </li>
              <li>
                <strong>Device &amp; Diagnostic Information:</strong> Device model, IMEI/serial
                number, hardware condition, and inspection photos captured during buyback, exchange,
                or quality checks.
              </li>
              <li>
                <strong>Payout &amp; Transaction Data:</strong> UPI IDs, bank account details (for
                seller payouts and partner settlements), order history, and transaction references.
              </li>
              <li>
                <strong>App Permissions:</strong> Camera/gallery access (for uploading device
                condition photos) and notification permissions (for live order and pickup updates).
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600" />
              3. How We Use &amp; Protect Your Data
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide accurate device valuations, process orders, and complete doorstep pickups.</li>
              <li>To verify device authenticity, prevent fraud, and issue instant UPI/bank payouts.</li>
              <li>
                <strong>Certified Data Sanitization:</strong> All pre-owned devices sold through
                OurSeller undergo multi-pass data erasure before resale so no personal data remains.
              </li>
              <li>
                We use encrypted HTTPS communication and secure token-based authentication. We never
                sell your personal information to third-party advertisers.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-extrabold text-slate-900">4. Data Retention &amp; Your Rights</h2>
            <p>
              We retain order and transaction records only as long as necessary to fulfill services,
              warranty obligations, and legal compliance. You may request access, correction, or
              deletion of your account and personal data at any time.
            </p>
          </section>

          <section className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2 text-sm text-slate-700">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-600" />
              5. Contact &amp; Grievance Officer
            </h2>
            <p>
              For privacy questions, data deletion requests, or support regarding any OurSeller
              application, contact us at{' '}
              <a
                href="mailto:support@oursellers.in"
                className="font-bold text-emerald-700 hover:underline"
              >
                support@oursellers.in
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
