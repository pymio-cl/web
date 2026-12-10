'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import StoriesSection from './components/StoriesSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import CTABannerSection from './components/CTABannerSection';
import WaitlistSection from './components/WaitlistSection';
import DemoModal from './components/DemoModal';

export default function HomePage() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = () => setDemoOpen(true);

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} onOpenDemo={openDemo} />

      <main>
        <HeroSection lang={lang} onOpenDemo={openDemo} />
        <StoriesSection lang={lang} />
        <FeaturesSection lang={lang} />
        <HowItWorksSection lang={lang} onOpenDemo={openDemo} />
        <TestimonialsSection lang={lang} />
        <PricingSection lang={lang} onOpenDemo={openDemo} />
        <FAQSection lang={lang} />
        <CTABannerSection lang={lang} onOpenDemo={openDemo} />
        <WaitlistSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} lang={lang} />
    </div>
  );
}
