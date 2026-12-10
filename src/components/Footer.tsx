'use client';

import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface FooterProps {
  lang: 'es' | 'en';
}

const t = {
  es: {
    tagline: 'Tu compañero de negocios inteligente.',
    features: 'Funciones',
    pricing: 'Precios',
    faq: 'Preguntas',
    waitlist: 'Lista de espera',
    about: 'Nosotros',
    privacy: 'Privacidad',
    terms: 'Términos',
    contact: 'Contacto',
    copyright: '© 2026 Pymio. Hecho con ♥ en Chile.',
    disclaimer: 'App en desarrollo · Este recorrido usa ejemplos para mostrarte la idea.',
  },
  en: {
    tagline: 'The intelligent business companion.',
    features: 'Features',
    pricing: 'Pricing',
    faq: 'FAQ',
    waitlist: 'Waitlist',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    copyright: '© 2026 Pymio. Made with ♥ in Chile.',
    disclaimer: 'App in development · This tour uses examples to show how it works.',
  },
};

export default function Footer({ lang }: FooterProps) {
  const tx = t[lang];

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <AppLogo size={32} />
              <span className="font-extrabold text-lg tracking-tight text-foreground">Pymio</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">{tx.tagline}</p>
            {/* Contact link */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="mailto:hola@pymio.cl"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-border text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200"
                aria-label="Email hola@pymio.cl"
              >
                <Icon name="EnvelopeIcon" size={16} />
                <span>hola@pymio.cl</span>
              </a>
            </div>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { href: '/#features', label: tx.features },
              { href: '/#pricing', label: tx.pricing },
              { href: '/#faq', label: tx.faq },
              { href: '/#lista-espera', label: tx.waitlist },
              { href: '/about', label: tx.about },
              { href: '/privacy', label: tx.privacy },
              { href: '/terms', label: tx.terms },
              { href: '/contact', label: tx.contact },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded min-h-[44px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-medium">{tx.copyright}</p>
          <p className="text-xs text-muted-foreground text-center">{tx.disclaimer}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon name="MapPinIcon" size={13} />
            <span>pymio.cl · Santiago, Chile</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
