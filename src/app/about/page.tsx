'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';

const t = {
  es: {
    // Hero
    badge: 'Sobre Pymio',
    heroTitle: 'Tecnología amable para llevar tu negocio con tranquilidad.',
    heroSubtitle:
      'En Pymio puedes guardar borradores o emitir boletas, facturas, notas y órdenes de compra con tu logo, descargar PDFs con timbre electrónico aprobado por el SII y llevar tus ventas en palabras simples. El recorrido web usa ejemplos para mostrártelo.',

    // Mission
    missionLabel: 'Qué estamos creando',
    missionTitle: 'Que la tecnología te acompañe, no que te complique',
    missionBody:
      'Sabemos que llevar un negocio ya toma bastante energía entre clientes, proveedores y el día a día. Por eso Pymio reúne boletas, facturas, notas de débito y crédito, órdenes de compra personalizadas con tu logo y PDFs con timbre electrónico aprobado por el SII en pasos cortos y claros en español de Chile. El recorrido web presenta ejemplos para conocer la experiencia.',

    // Why
    whyLabel: 'Qué encontrarás en el recorrido',
    whyCards: [
      {
        icon: 'MapPinIcon',
        title: 'Boletas, facturas, notas y PDFs con timbre',
        body: 'Guarda borradores o emite boletas, facturas, notas de débito y crédito, y descarga o comparte el PDF con timbre electrónico aprobado por el SII.',
      },
      {
        icon: 'BanknotesIcon',
        title: 'Recorrido gratuito',
        body: 'Puedes explorar el recorrido web sin crear una cuenta ni ingresar datos reales. Publicaremos los planes y precios cuando lancemos.',
      },
      {
        icon: 'MicrophoneIcon',
        title: 'Habla con Pimi',
        body: 'Cuando tengas las manos ocupadas, le cuentas tu venta a Pimi con tu voz y revisas el borrador antes de guardar.',
      },
      {
        icon: 'ShieldCheckIcon',
        title: 'Órdenes de compra con tu logo',
        body: 'Emite órdenes de compra personalizadas con el logo de tu negocio listas en PDF para compartir, y confirma cada paso antes de guardar o enviar.',
      },
    ],

    // Story
    storyLabel: 'Nuestro camino',
    storyTitle: 'Pymio, paso a paso',
    storyBlocks: [
      {
        year: '2025',
        heading: 'Escuchar el día a día',
        text: 'Conversando con emprendedores y dueños de negocios locales en Chile, vimos lo cansador que es pelear con planillas y programas difíciles. Esa experiencia guía cada decisión de Pymio.',
      },
      {
        year: '2026',
        heading: 'Diseñar con calma y claridad',
        text: 'Unimos experiencia en comercio, desarrollo y contabilidad para crear una app donde ya puedes emitir boletas, facturas, notas, órdenes de compra con tu logo y descargar PDFs con timbre aprobado por el SII, además de usar Habla con Pimi. Seguimos afinando el lanzamiento público.',
      },
      {
        year: 'Hoy',
        heading: 'Un recorrido abierto para ti',
        text: 'Mientras afinamos la app, puedes recorrer este sitio web con ejemplos ilustrativos para conocer cómo Pymio busca darte tranquilidad.',
      },
    ],

    // Team
    teamLabel: 'El Equipo',
    teamTitle: 'Personas detrás de Pymio',
    teamSubtitle:
      'Un equipo cercano que une experiencia en comercio, tecnología sencilla y contabilidad en palabras claras.',
    teamMembers: [
      {
        name: 'Fabiana Castro Marcano',
        role: 'Fundadora',
        bio: 'Cuenta con más de 10 años de experiencia en puntos de venta y comercio minorista en Chile.',
        initials: 'FC',
        color: 'bg-primary',
      },
      {
        name: 'Felipe Aguilera Millacura',
        role: 'Fundador y desarrollador',
        bio: 'Trabaja para que la tecnología se sienta amable, clara y fácil de usar para cualquier persona.',
        initials: 'FA',
        color: 'bg-accent',
      },
      {
        name: 'Jonathan Mateluna',
        role: 'Contabilidad',
        bio: 'Ayuda a traducir la normativa tributaria chilena a palabras de todos los días.',
        initials: 'JM',
        color: 'bg-accent/80',
      },
    ],

    // Values
    valuesLabel: 'Lo que nos guía',
    values: [
      { icon: 'HeartIcon', label: 'Empatía con el oficio' },
      { icon: 'LightBulbIcon', label: 'Simplicidad práctica' },
      { icon: 'HandRaisedIcon', label: 'Comunicación clara' },
      { icon: 'UserGroupIcon', label: 'Cercanía' },
    ],

    // CTA
    ctaTitle: '¿Quieres dar una vuelta por Pymio?',
    ctaBody:
      'Descubre ejemplos de boletas, facturas, PDFs con timbre del SII, órdenes de compra con tu logo y Habla con Pimi.',
    ctaBtn: 'Ver el recorrido',
    ctaSecondary: 'Volver al inicio',
  },
  en: {
    badge: 'About Pymio',
    heroTitle: 'Friendly technology to run your business with peace of mind.',
    heroSubtitle:
      'With Pymio you can save drafts or issue receipts, invoices, notes, and custom purchase orders with your logo, download PDFs with an SII-approved electronic stamp, and track sales in plain language. The web tour uses examples to show how it works.',

    missionLabel: 'What we are building',
    missionTitle: 'Technology that supports you, never overwhelms you',
    missionBody:
      'Running a business already takes plenty of energy between customers, suppliers, and daily work. That’s why Pymio brings together receipts, invoices, debit and credit notes, custom purchase orders with your logo, and PDFs with an SII-approved electronic stamp in short, clear steps in plain Chilean Spanish. The web tour uses sample examples to introduce the experience.',

    whyLabel: 'What you will find in the tour',
    whyCards: [
      {
        icon: 'MapPinIcon',
        title: 'Receipts, invoices, notes & stamped PDFs',
        body: 'Save drafts or issue receipts, invoices, debit and credit notes, and download or share the PDF with an SII-approved electronic stamp.',
      },
      {
        icon: 'BanknotesIcon',
        title: 'Free tour',
        body: 'Explore the web tour without creating an account or entering real data. We’ll publish plans and pricing at launch.',
      },
      {
        icon: 'MicrophoneIcon',
        title: 'Talk to Pimi',
        body: 'When your hands are full, tell Pimi about a sale using your voice and review the draft before saving.',
      },
      {
        icon: 'ShieldCheckIcon',
        title: 'Purchase orders with your logo',
        body: 'Issue custom purchase orders with your business logo ready in PDF to share, and confirm every step before saving or sending.',
      },
    ],

    storyLabel: 'Our journey',
    storyTitle: 'Pymio, step by step',
    storyBlocks: [
      {
        year: '2025',
        heading: 'Listening to everyday work',
        text: 'Talking with Chilean entrepreneurs and local shop owners, we saw how exhausting messy spreadsheets and complicated software can be. That guides every choice in Pymio.',
      },
      {
        year: '2026',
        heading: 'Designing for clarity and calm',
        text: 'We brought together retail, software, and accounting experience to build an app where you can already issue receipts, invoices, notes, custom-logo purchase orders, and download SII-stamped PDFs alongside Talk to Pimi. We’re finalizing the public launch.',
      },
      {
        year: 'Today',
        heading: 'An open tour for you',
        text: 'While we keep polishing the app, you can explore this website with illustrative examples to see how Pymio is built for peace of mind.',
      },
    ],

    teamLabel: 'The Team',
    teamTitle: 'The people behind Pymio',
    teamSubtitle:
      'An approachable team bringing together retail, simple technology, and plain-language accounting.',
    teamMembers: [
      {
        name: 'Fabiana Castro Marcano',
        role: 'Founder',
        bio: 'More than 10 years of experience in point-of-sale systems and retail in Chile.',
        initials: 'FC',
        color: 'bg-primary',
      },
      {
        name: 'Felipe Aguilera Millacura',
        role: 'Founder and developer',
        bio: 'Works so technology feels warm, clear, and easy for anyone to use.',
        initials: 'FA',
        color: 'bg-accent',
      },
      {
        name: 'Jonathan Mateluna',
        role: 'Accounting',
        bio: 'Helps translate Chilean tax rules into everyday language.',
        initials: 'JM',
        color: 'bg-accent/80',
      },
    ],

    valuesLabel: 'What guides us',
    values: [
      { icon: 'HeartIcon', label: 'Respect for the craft' },
      { icon: 'LightBulbIcon', label: 'Practical simplicity' },
      { icon: 'HandRaisedIcon', label: 'Clear communication' },
      { icon: 'UserGroupIcon', label: 'Approachability' },
    ],

    ctaTitle: 'Want to take a look around Pymio?',
    ctaBody:
      'Discover examples of receipts, invoices, SII-stamped PDFs, custom-logo purchase orders, and Talk to Pimi.',
    ctaBtn: 'Take the tour',
    ctaSecondary: 'Back to home',
  },
};

export default function AboutPage() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const tx = t[lang];

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      <main className="pt-24">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden py-20 md:py-28">
          {/* Background blobs */}
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative z-10">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <AppLogo size={16} />
              {tx.badge}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-6 tracking-tight">
              {tx.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">
              {tx.heroSubtitle}
            </p>
          </div>
        </section>

        {/* ── Mission ── */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              {/* Left: text */}
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent mb-3 block">
                  {tx.missionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6 leading-tight">
                  {tx.missionTitle}
                </h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  {tx.missionBody}
                </p>
              </div>
              {/* Right: visual stat block */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    value: '10+',
                    label:
                      lang === 'es' ? 'Años de experiencia en retail' : 'Years in Chilean retail',
                  },
                  { value: '2026', label: lang === 'es' ? 'Nacimiento de Pymio' : 'Pymio founded' },
                  { value: 'Demo', label: lang === 'es' ? 'Etapa actual' : 'Current stage' },
                  {
                    value: 'CL',
                    label: lang === 'es' ? 'Desarrollo en Chile' : 'Developed in Chile',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-background border border-border rounded-2xl p-6 flex flex-col gap-1 hover:border-primary/40 transition-colors duration-300"
                  >
                    <span className="text-3xl font-extrabold text-primary">{stat.value}</span>
                    <span className="text-xs text-muted-foreground font-semibold leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Pymio ── */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-3 block">
                {tx.whyLabel}
              </span>
            </div>
            {/* Asymmetric bento grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Large card */}
              <div className="md:col-span-2 bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-10 text-primary-foreground flex flex-col justify-between min-h-[220px]">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[0].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-white"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold mb-2">{tx.whyCards[0].title}</h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed">
                    {tx.whyCards[0].body}
                  </p>
                </div>
              </div>
              {/* Small card */}
              <div className="bg-accent/10 border border-accent/20 rounded-3xl p-7 flex flex-col justify-between min-h-[220px]">
                <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[1].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-accent"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-foreground mb-2">
                    {tx.whyCards[1].title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tx.whyCards[1].body}
                  </p>
                </div>
              </div>
              {/* Small card */}
              <div className="bg-muted/60 border border-border rounded-3xl p-7 flex flex-col justify-between min-h-[200px]">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[2].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-foreground mb-2">
                    {tx.whyCards[2].title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tx.whyCards[2].body}
                  </p>
                </div>
              </div>
              {/* Large card */}
              <div className="md:col-span-2 bg-background border border-border rounded-3xl p-7 flex flex-col justify-between min-h-[200px] hover:border-primary/40 transition-colors duration-300">
                <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[3].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-green-600"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-foreground mb-2">
                    {tx.whyCards[3].title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tx.whyCards[3].body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Story Timeline ── */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-3 block">
                {tx.storyLabel}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                {tx.storyTitle}
              </h2>
            </div>

            {/* Horizontal scroll cards on mobile, grid on desktop */}
            <div className="grid md:grid-cols-3 gap-6">
              {tx.storyBlocks.map((block, i) => (
                <div
                  key={block.year}
                  className="relative bg-background border border-border rounded-3xl p-7 flex flex-col gap-4 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Year badge */}
                  <span className="inline-block bg-primary/10 text-primary text-xs font-extrabold tracking-widest px-3 py-1 rounded-full w-fit">
                    {block.year}
                  </span>
                  {/* Step indicator */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-extrabold flex-shrink-0">
                      {i + 1}
                    </div>
                    <h3 className="font-extrabold text-foreground text-base">{block.heading}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{block.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <section className="py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-3 block">
                {tx.teamLabel}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
                {tx.teamTitle}
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-base">{tx.teamSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tx.teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="bg-background border border-border rounded-3xl p-7 flex flex-col items-center text-center gap-4 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Avatar */}
                  <div
                    className={`w-16 h-16 rounded-2xl ${member.color} flex items-center justify-center text-white font-extrabold text-lg shadow-md`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <p className="font-extrabold text-foreground text-base">{member.name}</p>
                    <p className="text-xs font-bold text-accent uppercase tracking-wider mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values strip ── */}
        <section className="py-10 bg-primary">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <p className="text-center text-primary-foreground/70 text-xs font-bold uppercase tracking-widest mb-8">
              {tx.valuesLabel}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {tx.values.map((v) => (
                <div key={v.label} className="flex flex-col items-center gap-3 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                    <Icon
                      name={v.icon as Parameters<typeof Icon>[0]['name']}
                      size={22}
                      className="text-white"
                    />
                  </div>
                  <span className="text-primary-foreground font-bold text-sm">{v.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 md:py-28">
          <div className="max-w-2xl mx-auto px-5 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
              {tx.ctaTitle}
            </h2>
            <p className="text-muted-foreground text-base mb-10">{tx.ctaBody}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#hero"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-base hover:bg-accent transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                <Icon name="PlayCircleIcon" size={18} variant="solid" />
                {tx.ctaBtn}
              </Link>
              <Link
                href="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold text-sm transition-colors duration-200"
              >
                <Icon name="ArrowLeftIcon" size={16} />
                {tx.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
