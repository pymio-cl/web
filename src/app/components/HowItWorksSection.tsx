'use client';

import React, { useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HowItWorksSectionProps {
  lang: 'es' | 'en';
  onOpenDemo: () => void;
}

const t = {
  es: {
    eyebrow: 'Simple y a tu ritmo',
    title: 'Tres pasos para sentirte tranquilo.',
    subtitle:
      'No necesitas saber de computación ni memorizar menús. Así estamos pensando el día a día con Pymio (con ejemplos para que lo conozcas hoy).',
    steps: [
      {
        number: '01',
        icon: 'MicrophoneIcon' as const,
        title: 'Habla o anota a tu manera',
        desc: 'Dile a Pimi lo que vendiste con tus propias palabras, o escríbelo con botones grandes y claros.',
        cta: 'Sin palabras técnicas',
        color: 'primary',
      },
      {
        number: '02',
        icon: 'CheckCircleIcon' as const,
        title: 'Revisa y emite con tranquilidad',
        desc: 'Revisa el borrador con calma y, cuando estés listo, guarda la venta, emite tu boleta, factura o nota, o genera una orden de compra con tu logo.',
        cta: 'Tú siempre decides',
        color: 'accent',
      },
      {
        number: '03',
        icon: 'DocumentArrowDownIcon' as const,
        title: 'Descarga, comparte y sigue tu día',
        desc: 'Descarga o comparte el PDF con timbre electrónico aprobado por el SII con tu cliente, y mira tus ventas y productos ordenados en un solo lugar.',
        cta: 'PDF listo para compartir',
        color: 'primary',
      },
    ],
    cta: 'Ver el recorrido',
  },
  en: {
    eyebrow: 'Simple and at your pace',
    title: 'Three steps to peace of mind.',
    subtitle:
      'No computer skills or confusing menus needed. Here is how we’re shaping everyday life with Pymio (with examples you can explore today).',
    steps: [
      {
        number: '01',
        icon: 'MicrophoneIcon' as const,
        title: 'Speak or type your way',
        desc: 'Tell Pimi what you sold in your own words, or enter it with large, clear buttons.',
        cta: 'No tech jargon',
        color: 'primary',
      },
      {
        number: '02',
        icon: 'CheckCircleIcon' as const,
        title: 'Review and issue with confidence',
        desc: 'Review the draft calmly and, when ready, save the sale, issue your receipt, invoice, or note, or create a purchase order with your logo.',
        cta: 'You’re always in control',
        color: 'accent',
      },
      {
        number: '03',
        icon: 'DocumentArrowDownIcon' as const,
        title: 'Download, share, and carry on',
        desc: 'Download or share the PDF with an SII-approved electronic stamp with your client, and see your sales and products neatly in one place.',
        cta: 'PDF ready to share',
        color: 'primary',
      },
    ],
    cta: 'Take the tour',
  },
};

export default function HowItWorksSection({ lang, onOpenDemo }: HowItWorksSectionProps) {
  const tx = t[lang];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('animate');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    sectionRef.current
      ?.querySelectorAll('.animate-on-scroll')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 md:py-28 bg-foreground relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg-dark opacity-100 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blob-accent opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 0.7s ease-out 0s both' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3">
            {tx.eyebrow}
          </p>
          <h2 className="text-hero-md text-white mb-4">{tx.title}</h2>
          <p className="text-pretty text-base text-white/80 max-w-xl mx-auto leading-relaxed">
            {tx.subtitle}
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {tx.steps.map((step, idx) => (
            <div
              key={idx}
              className="animate-on-scroll opacity-100 relative group"
              style={{ animation: `fadeSlideIn 0.7s ease-out ${0.1 + idx * 0.12}s both` }}
            >
              {/* Connector line (between cards) */}
              {idx < tx.steps.length - 1 && (
                <div className="hidden md:block absolute top-14 left-full w-full h-px border-t border-dashed border-white/15 z-0 -translate-x-4" />
              )}

              <div className="relative z-10 bg-card border border-border rounded-2xl p-7 hover:border-primary transition-all duration-300 h-full flex flex-col">
                {/* Number + icon row */}
                <div className="flex items-start justify-between mb-5">
                  <span className="text-5xl font-extrabold text-secondary-foreground tracking-tighter leading-none select-none">
                    {step.number}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                      step.color === 'accent'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <Icon name={step.icon} size={24} />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-foreground mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {step.desc}
                </p>

                {/* CTA tag */}
                <div className="flex items-center gap-2 mt-auto">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${step.color === 'accent' ? 'bg-accent' : 'bg-primary'}`}
                  />
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      step.color === 'accent'
                        ? 'text-accent-foreground'
                        : 'text-secondary-foreground'
                    }`}
                  >
                    {step.cta}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 0.7s ease-out 0.45s both' }}
        >
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-2xl text-base font-bold hover:bg-secondary transition-all duration-300 shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Icon name="PlayCircleIcon" size={20} variant="solid" />
            {tx.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
