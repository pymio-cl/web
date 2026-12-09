'use client';

import React, { useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TestimonialsSectionProps {
  lang: 'es' | 'en';
}

const personas = {
  es: [
    {
      icon: 'BuildingStorefrontIcon' as const,
      title: 'Si prefieres lo simple',
      desc: 'Pantallas limpias, letras claras y pasos cortos para ordenar tus ventas y productos sin abrumarte.',
    },
    {
      icon: 'MicrophoneIcon' as const,
      title: 'Si tienes las manos ocupadas',
      desc: 'En el mesón, en la cocina o en terreno, háblale a Pimi con naturalidad y revisa el borrador cuando tengas un minuto.',
    },
    {
      icon: 'CalculatorIcon' as const,
      title: 'Si trabajas con un contador o familia',
      desc: 'Mantén tus ventas y borradores ordenados y fáciles de entender para revisarlos juntos cuando lo necesiten.',
    },
  ],
  en: [
    {
      icon: 'BuildingStorefrontIcon' as const,
      title: 'If you prefer simple tools',
      desc: 'Clean screens, clear text, and short steps to organize your sales and products without feeling overwhelmed.',
    },
    {
      icon: 'MicrophoneIcon' as const,
      title: 'When your hands are full',
      desc: 'At the counter, in the kitchen, or out in the field, talk naturally to Pimi and review the draft whenever you have a minute.',
    },
    {
      icon: 'CalculatorIcon' as const,
      title: 'If you work with an accountant or family',
      desc: 'Keep your sales and drafts tidy and easy to understand so you can review them together whenever needed.',
    },
  ],
};

export default function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const items = personas[lang];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('animate');
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current
      ?.querySelectorAll('.animate-on-scroll')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 section-glow pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-foreground mb-3">
            {lang === 'es' ? 'Pensado para ti' : 'Built around you'}
          </p>
          <h2 className="text-hero-md text-foreground mb-3">
            {lang === 'es'
              ? 'Tecnología amable, hecha para dar tranquilidad.'
              : 'Friendly technology built for peace of mind.'}
          </h2>
          <p className="text-pretty text-sm text-muted-foreground max-w-xl mx-auto">
            {lang === 'es'
              ? 'No hace falta ser experto en tecnología ni en trámites. Diseñamos Pymio para acompañarte con respeto, claridad y sin apuros.'
              : 'You don’t need to be a tech or tax expert. We design Pymio to support you with clarity, respect, and zero rush.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <Icon name={item.icon} size={24} className="text-primary" />
              </div>
              <h3 className="font-extrabold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
