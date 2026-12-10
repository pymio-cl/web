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
    disclaimer: 'Acceso anticipado pronto · Ejemplos e historias de referencia.',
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
    disclaimer: 'Early access coming soon · Reference examples and stories.',
  },
};

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pymio_cl/',
    label: 'Instagram @pymio_cl',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-[18px] h-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/pymio-cl/',
    label: 'LinkedIn Pymio',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597405800542',
    label: 'Facebook Pymio',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.48 3.01 14.31 3.01C11.87 3.01 10.2 4.5 10.2 7.23V9.6H7.45V12.8H10.2V21H13.5Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@Pymio-l9i/videos',
    label: 'YouTube Pymio',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@pymio.cl',
    label: 'TikTok @pymio.cl',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.82C15.9 5.02 15.5 3.98 15.5 2.85H12.45V15.32C12.45 16.71 11.32 17.85 9.92 17.85C8.52 17.85 7.39 16.71 7.39 15.32C7.39 13.93 8.52 12.79 9.92 12.79C10.18 12.79 10.43 12.83 10.67 12.9V9.79C10.42 9.75 10.17 9.73 9.92 9.73C6.83 9.73 4.33 12.23 4.33 15.32C4.33 18.41 6.83 20.91 9.92 20.91C13.01 20.91 15.51 18.41 15.51 15.32V9.02C16.7 9.88 18.16 10.38 19.74 10.38V7.33C18.53 7.33 17.41 6.76 16.6 5.82Z" />
      </svg>
    ),
  },
];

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
            {/* Contact & official social icon links */}
            <div className="flex flex-wrap items-center gap-2.5 mt-2">
              <a
                href="mailto:hola@pymio.cl"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full border border-border text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Email hola@pymio.cl"
              >
                <Icon name="EnvelopeIcon" size={16} />
                <span>hola@pymio.cl</span>
              </a>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {social.icon}
                </a>
              ))}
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
