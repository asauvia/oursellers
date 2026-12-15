import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesHub from './components/ServicesHub';
import CategoriesSection from './components/CategoriesSection';
import EcosystemSection from './components/EcosystemSection';
import ComparisonAndFaq from './components/ComparisonAndFaq';
import Footer from './components/Footer';

export default function App() {
  const [selectedDevice, setSelectedDevice] = useState('');

  const handleSelectDevice = (deviceLabel) => {
    setSelectedDevice(deviceLabel);
    const el = document.getElementById('book-pickup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('quote-estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900">
      <Navbar onOpenQuote={scrollToEstimator} />
      <main className="flex-1">
        <Hero onBookDevice={handleSelectDevice} />
        <ServicesHub />
        <CategoriesSection onSelectDevice={handleSelectDevice} />
        <EcosystemSection />
        <ComparisonAndFaq />
      </main>
      <Footer prefilledDevice={selectedDevice} />
    </div>
  );
}
