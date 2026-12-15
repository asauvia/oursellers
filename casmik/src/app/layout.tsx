import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/contexts/AuthContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'oursellers — Buy, Sell & Exchange Used Smartphones, Laptops, MacBooks, Tablets & Cameras | Instant Cash & Free Doorstep Pickup',
  description: "India's leading ReCommerce platform. Sell, buy certified refurbished, or exchange old smartphones, iPhones, MacBooks, laptops, iPads, tablets, DSLRs, mirrorless cameras & lenses with instant AI valuation, free doorstep pickup, 45-point testing & certified warranty.",
  keywords: 'sell old phone, sell used iphone, sell laptop, sell macbook, sell used tablet, sell dslr camera, buy refurbished iphone, buy refurbished macbook, 1-step device exchange, oursellers recommerce, apple, samsung, sony, canon, dell',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ '--font-plus-jakarta-sans': "'Plus Jakarta Sans', system-ui, sans-serif" } as React.CSSProperties}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
