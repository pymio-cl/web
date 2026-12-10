'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  lang: 'es' | 'en';
  onOpenDemo: () => void;
}

const t = {
  es: {
    badge: 'En desarrollo · Pensado para tu tranquilidad',
    headline1: 'Cada negocio',
    headline2: 'tiene una historia.',
    sub: 'Llevar tu negocio no tiene por qué ser complicado. En Pymio puedes emitir boletas, facturas, notas y órdenes de compra con tu logo, compartir PDFs con timbre del SII y registrar ventas usando tu voz.',
    cta1: 'Unirme a la lista de espera',
    cta2: 'Ver el recorrido',
    stats: [
      { value: 'Pili', label: 'Panadería de barrio' },
      { value: 'Nacho', label: 'Salidas guiadas' },
      { value: 'Kami', label: 'Estudio de diseño' },
    ],

    comingSoon: 'Próximamente',
    trust: 'Gratis y sin compromiso · Te avisamos cuando abramos cupos de la demo',
  },
  en: {
    badge: 'In development · Built for peace of mind',
    headline1: 'Every business',
    headline2: 'has a story.',
    sub: 'Running your business shouldn’t feel overwhelming. With Pymio you can issue receipts, invoices, notes, and custom purchase orders with your logo, share SII-stamped PDFs, and log sales with your voice.',
    cta1: 'Join the waitlist',
    cta2: 'Take the tour',
    stats: [
      { value: 'Pili', label: 'Neighborhood bakery' },
      { value: 'Nacho', label: 'Guided outings' },
      { value: 'Kami', label: 'Design studio' },
    ],

    comingSoon: 'Coming soon',
    trust: 'Free, no commitment · We’ll email you when demo spots open',
  },
};

const statImages = [
  '/assets/images/stories/pili-sonriente.webp',
  '/assets/images/stories/nacho-sonriente.webp',
  '/assets/images/stories/kami.webp',
];

export default function HeroSection({ lang, onOpenDemo }: HeroSectionProps) {
  const tx = t[lang];
  const [activeStatIdx, setActiveStatIdx] = useState(0);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-background"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg-light opacity-60 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] blob-primary animate-morph motion-reduce:animate-none pointer-events-none" />

      <div
        className="absolute -bottom-20 -right-20 w-[500px] h-[500px] blob-accent animate-morph motion-reduce:animate-none pointer-events-none"
        style={{ animationDelay: '3s' }}
      />

      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      {/* Beam border bottom */}
      <div className="beam-border-h" />

      {/* Main grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-28 pb-16 items-center">
        {/* ── LEFT: Headline + CTAs ── */}
        <div className="lg:col-span-5 flex flex-col justify-center z-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 text-foreground px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6 self-start border border-primary/15 shadow-[0_10px_25px_rgba(124,207,232,0.18)]">
            <span className="w-2 h-2 rounded-full bg-brand-turquoise animate-pulse motion-reduce:animate-none" />
            {tx.badge}
          </div>

          <h1 className="text-hero-xl text-foreground mb-6">
            <span className="block">{tx.headline1}</span>
            <span className="block text-secondary-foreground">{tx.headline2}</span>
          </h1>

          <p className="text-pretty text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md font-medium">
            {tx.sub}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <a href="#lista-espera" className="soft-button-primary px-7 py-4 text-base">
              <Icon name="SparklesIcon" size={20} variant="solid" />
              {tx.cta1}
            </a>
            <button
              type="button"
              id="download"
              onClick={onOpenDemo}
              className="soft-button-secondary px-7 py-4 text-base"
            >
              <Icon name="PlayCircleIcon" size={20} />
              {tx.cta2}
            </button>
          </div>

          {/* Trust line */}
          <p className="text-xs text-muted-foreground font-medium">{tx.trust}</p>

          {/* Platform badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5 max-w-md">
            {[
              { icon: 'DevicePhoneMobileIcon' as const, label: tx.comingSoon, sub: 'iOS' },
              { icon: 'DevicePhoneMobileIcon' as const, label: tx.comingSoon, sub: 'Android' },
              { icon: 'GlobeAltIcon' as const, label: tx.comingSoon, sub: 'Web' },
              { icon: 'ComputerDesktopIcon' as const, label: tx.comingSoon, sub: 'macOS' },
              { icon: 'ComputerDesktopIcon' as const, label: tx.comingSoon, sub: 'Windows' },
              { icon: 'ComputerDesktopIcon' as const, label: tx.comingSoon, sub: 'Linux' },
            ].map((platform) => (
              <a
                key={platform.sub}
                href="#lista-espera"
                className="flex items-center gap-2.5 bg-white/80 text-foreground px-3.5 py-2.5 rounded-xl border border-border shadow-[0_10px_25px_rgba(31,47,58,0.05)] hover:bg-primary hover:text-primary-foreground transition-all duration-200 group"
              >
                <Icon name={platform.icon} size={18} className="opacity-80 flex-shrink-0" />
                <div>
                  <div className="text-[9px] opacity-60 uppercase tracking-wider leading-none">
                    {platform.sub}
                  </div>
                  <div className="text-xs font-bold leading-tight">{platform.label}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── CENTER: Phone mockup ── */}
        <div className="lg:col-span-4 flex items-center justify-center relative py-10 lg:py-0">
          {/* Glow rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-64 rounded-full border border-primary/10 animate-pulse-ring motion-reduce:animate-none" />
            <div
              className="w-80 h-80 rounded-full border border-accent/8 animate-pulse-ring motion-reduce:animate-none absolute"
              style={{ animationDelay: '0.8s' }}
            />
          </div>

          {/* Phone container — oval shape */}
          <div className="relative z-10 w-56 md:w-64 aspect-[9/19] rounded-[3rem] overflow-hidden phone-shadow border-4 border-white/80 animate-float-phone motion-reduce:animate-none">
            <Image
              src={statImages[activeStatIdx]}
              alt={`${tx.stats[activeStatIdx].value} ${lang === 'es' ? 'con Pimi' : 'with Pimi'}`}
              fill
              sizes="256px"
              className="object-cover"
              priority
            />

            {/* Character label */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {lang === 'es' ? 'Historia de ejemplo' : 'Example story'}
                  </span>
                </div>
                <div className="text-white font-extrabold text-lg leading-none">
                  {tx.stats[activeStatIdx].value}
                </div>
                <div className="text-white/70 text-[10px] mt-0.5">
                  {tx.stats[activeStatIdx].label}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Interactive stats sidebar ── */}
        <div className="lg:col-span-3 flex flex-col relative z-20 lg:pl-6">
          {/* Vertical beam border */}
          <div className="beam-border-v hidden lg:block" />

          <div className="flex flex-row lg:flex-col gap-4 lg:gap-0 justify-around lg:justify-between h-full lg:pb-8 lg:pt-8">
            {tx.stats.map((stat, idx) => (
              <button
                type="button"
                key={idx}
                aria-pressed={activeStatIdx === idx}
                className={`stat-item focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${activeStatIdx === idx ? 'active' : ''} ${
                  idx > 0 ? 'lg:border-t border-border/40 lg:border-dashed lg:pt-8' : ''
                } flex-1 lg:flex-none text-center lg:text-left`}
                onClick={() => setActiveStatIdx(idx)}
              >
                <span className="stat-value block text-3xl md:text-5xl font-extrabold tracking-tighter text-muted-foreground transition-colors leading-none">
                  {stat.value}
                </span>
                <span className="block text-xs text-muted-foreground uppercase tracking-wider mt-1.5 font-semibold">
                  {stat.label}
                </span>
              </button>
            ))}

            {/* Profile / trust signal */}
            <div className="hidden lg:block lg:border-t border-border/40 border-dashed lg:pt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                {lang === 'es' ? 'Sin enredos técnicos' : 'No tech jargon'}
              </p>
              <p className="text-sm text-foreground font-semibold leading-snug max-w-[180px]">
                {lang === 'es'
                  ? 'Hecho para que te sientas tranquilo con la tecnología.'
                  : 'Made so technology feels calm and approachable.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
            {lang === 'es' ? 'Sigue explorando' : 'Keep exploring'}
          </span>
          <Icon
            name="ChevronDownIcon"
            size={20}
            className="text-muted-foreground animate-bounce motion-reduce:animate-none"
          />
        </div>
      </div>
    </section>
  );
}
