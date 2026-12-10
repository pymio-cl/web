'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  color: string;
  photo?: string;
  linkedin?: string;
}

const t = {
  es: {
    // Hero
    badge: 'Sobre Pymio',
    heroTitle: 'Nacimos para que la tecnología acompañe tu negocio, no para que te abrume.',
    heroSubtitle:
      'Detrás de Pymio hay un equipo chileno convencido de que llevar tus ventas, documentos y pedidos puede ser claro, amable y sin tecnicismos.',

    // Mission
    missionLabel: 'Por qué existe Pymio',
    missionTitle: 'De ver el desgaste diario a construir un apoyo cercano',
    missionBody:
      'Durante más de 10 años trabajando junto a comercios y emprendedores en Chile, vimos cómo los programas fríos y las planillas complicadas terminan quitando tiempo y tranquilidad. Por eso creamos Pymio en español de Chile y pasos cortos: para que puedas llevar tus ventas, boletas, facturas, órdenes de compra y el apoyo de Habla con Pimi sintiendo siempre que tú tienes el control.',
    stats: [
      { value: '10+', label: 'Años cerca del comercio chileno' },
      { value: '100%', label: 'Pensado en español de Chile' },
      { value: '6', label: 'Plataformas: móvil, web y escritorio' },
      { value: 'CL', label: 'Diseñado y creado en Chile' },
    ],

    // Why / Commitments
    whyLabel: 'Nuestros compromisos contigo',
    whyCards: [
      {
        icon: 'HeartIcon',
        title: 'Sin jerga ni letra chica',
        body: 'Usamos palabras de todos los días y pantallas limpias para que cualquier persona se sienta cómoda desde el primer minuto.',
      },
      {
        icon: 'CheckCircleIcon',
        title: 'Tú siempre confirmas',
        body: 'Ya sea dictando una venta con tu voz o preparando un documento, nada se guarda ni se envía sin tu revisión previa.',
      },
      {
        icon: 'DocumentTextIcon',
        title: 'Hecho para el día a día real',
        body: 'Reúne borradores, emisión de boletas, facturas y notas con PDFs con timbre del SII, además de órdenes de compra personalizadas con tu logo.',
      },
      {
        icon: 'ShieldCheckIcon',
        title: 'Respeto total por tus datos y claves',
        body: 'Tus datos son tuyos: nunca los vendemos ni los usamos para publicidad, y nunca te pediremos tu Clave Tributaria ni tu ClaveÚnica.',
      },
    ],

    // Story
    storyLabel: 'Nuestro camino',
    storyTitle: 'Pymio, paso a paso',
    storyBlocks: [
      {
        year: '<2025',
        heading: 'Escuchar el día a día',
        text: 'Conversando con emprendedores y dueños de negocios locales en Chile, vimos lo cansador que es pelear con planillas y programas difíciles. Esa experiencia guía cada decisión de Pymio.',
      },
      {
        year: '2026',
        heading: 'Construir con calma y claridad',
        text: 'Unimos experiencia en comercio, desarrollo y contabilidad para lograr una app donde ya puedes emitir boletas, facturas, notas, órdenes de compra con tu logo y descargar PDFs con timbre aprobado por el SII, junto a Habla con Pimi.',
      },
      {
        year: 'Hoy',
        heading: 'Rumbo al acceso anticipado',
        text: 'Mientras preparamos la apertura pública y los últimos pasos formales, puedes explorar el recorrido con ejemplos y anotarte gratis en la lista de espera.',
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
        color: 'bg-secondary text-secondary-foreground',
      },
      {
        name: 'Felipe Aguilera Millacura',
        role: 'Fundador y desarrollador',
        bio: 'Trabaja para que la tecnología se sienta amable, clara y fácil de usar para cualquier persona.',
        initials: 'FA',
        color: 'bg-secondary text-secondary-foreground',
        photo: '/assets/images/team/felipe.jpg',
        linkedin: 'https://www.linkedin.com/in/millacurafa/',
      },
      {
        name: 'Jonathan Mateluna',
        role: 'Contabilidad',
        bio: 'Ayuda a traducir la normativa tributaria chilena a palabras de todos los días.',
        initials: 'JM',
        color: 'bg-accent/50 text-accent-foreground',
      },
    ] as TeamMember[],

    // Values
    valuesLabel: 'Lo que nos guía',
    values: [
      { icon: 'HeartIcon', label: 'Empatía con el oficio' },
      { icon: 'LightBulbIcon', label: 'Simplicidad práctica' },
      { icon: 'HandRaisedIcon', label: 'Comunicación clara' },
      { icon: 'UserGroupIcon', label: 'Cercanía' },
    ],

    // CTA
    ctaTitle: '¿Te gustaría probar Pymio apenas abramos cupos?',
    ctaBody:
      'Anota tu nombre y correo en nuestra lista de espera gratuita o escríbenos si quieres conversar con nosotros.',
    ctaBtn: 'Unirme a la lista de espera',
    ctaSecondary: 'Escríbenos',
  },
  en: {
    badge: 'About Pymio',
    heroTitle: 'Built so technology supports your business instead of overwhelming you.',
    heroSubtitle:
      'Behind Pymio is a Chilean team convinced that managing sales, documents, and orders can feel clear, kind, and free of tech jargon.',

    missionLabel: 'Why Pymio exists',
    missionTitle: 'From seeing daily friction to building a calm companion',
    missionBody:
      'After more than 10 years working alongside shops and entrepreneurs in Chile, we saw how cold software and messy spreadsheets drain time and peace of mind. That is why we built Pymio in plain Chilean Spanish with short steps: so you can manage sales, receipts, invoices, purchase orders, and Talk to Pimi while always staying in control.',
    stats: [
      { value: '10+', label: 'Years close to Chilean retail' },
      { value: '100%', label: 'Built in Chilean Spanish' },
      { value: '6', label: 'Platforms: mobile, web & desktop' },
      { value: 'CL', label: 'Designed and built in Chile' },
    ],

    whyLabel: 'Our promises to you',
    whyCards: [
      {
        icon: 'HeartIcon',
        title: 'Plain language, zero fine print',
        body: 'We use everyday words and clean screens so anyone can feel comfortable from the very first minute.',
      },
      {
        icon: 'CheckCircleIcon',
        title: 'You always have the final say',
        body: 'Whether speaking a sale aloud or preparing a document, nothing is saved or sent without your review.',
      },
      {
        icon: 'DocumentTextIcon',
        title: 'Built for everyday business',
        body: 'Brings together drafts, receipts, invoices, and notes with SII-stamped PDFs, plus custom purchase orders with your logo.',
      },
      {
        icon: 'ShieldCheckIcon',
        title: 'Total respect for your data & passwords',
        body: 'Your data belongs to you: we never sell it or use it for ads, and we will never ask for your Clave Tributaria or ClaveÚnica.',
      },
    ],

    storyLabel: 'Our journey',
    storyTitle: 'Pymio, step by step',
    storyBlocks: [
      {
        year: '<2025',
        heading: 'Listening to everyday work',
        text: 'Talking with Chilean entrepreneurs and local shop owners, we saw how exhausting messy spreadsheets and complicated software can be. That guides every choice in Pymio.',
      },
      {
        year: '2026',
        heading: 'Building for clarity and calm',
        text: 'We brought together retail, software, and accounting experience to build an app where you can already issue receipts, invoices, notes, custom-logo purchase orders, and download SII-stamped PDFs alongside Talk to Pimi.',
      },
      {
        year: 'Today',
        heading: 'Heading toward early access',
        text: 'While we prepare public opening and complete final formal steps, you can explore the tour with examples and join the free waitlist.',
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
        color: 'bg-secondary text-secondary-foreground',
      },
      {
        name: 'Felipe Aguilera Millacura',
        role: 'Founder and developer',
        bio: 'Works so technology feels warm, clear, and easy for anyone to use.',
        initials: 'FA',
        color: 'bg-secondary text-secondary-foreground',
        photo: '/assets/images/team/felipe.jpg',
        linkedin: 'https://www.linkedin.com/in/millacurafa/',
      },
      {
        name: 'Jonathan Mateluna',
        role: 'Accounting',
        bio: 'Helps translate Chilean tax rules into everyday language.',
        initials: 'JM',
        color: 'bg-accent/50 text-accent-foreground',
      },
    ] as TeamMember[],

    valuesLabel: 'What guides us',
    values: [
      { icon: 'HeartIcon', label: 'Respect for the craft' },
      { icon: 'LightBulbIcon', label: 'Practical simplicity' },
      { icon: 'HandRaisedIcon', label: 'Clear communication' },
      { icon: 'UserGroupIcon', label: 'Approachability' },
    ],

    ctaTitle: 'Want to try Pymio as soon as spots open?',
    ctaBody:
      'Leave your name and email on our free waitlist or write to us if you would like to chat.',
    ctaBtn: 'Join the waitlist',
    ctaSecondary: 'Write to us',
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
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-accent/15 blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative z-10">
            <span className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6 border border-primary/20">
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
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              {/* Left: text */}
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary-foreground mb-3 block">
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
                {tx.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-background border border-border rounded-2xl p-6 flex flex-col gap-1.5 hover:border-primary/50 transition-colors duration-300"
                  >
                    <span className="text-3xl font-extrabold text-secondary-foreground">
                      {stat.value}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Pymio / Commitments ── */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent-foreground mb-3 block">
                {tx.whyLabel}
              </span>
            </div>
            {/* Asymmetric bento grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Large card */}
              <div className="md:col-span-2 bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-10 text-primary-foreground flex flex-col justify-between min-h-[220px]">
                <div className="w-12 h-12 rounded-2xl bg-white/40 flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[0].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-primary-foreground"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold mb-2">{tx.whyCards[0].title}</h3>
                  <p className="text-primary-foreground/90 text-sm leading-relaxed font-medium">
                    {tx.whyCards[0].body}
                  </p>
                </div>
              </div>
              {/* Small card */}
              <div className="bg-secondary/60 border border-primary/20 rounded-3xl p-7 flex flex-col justify-between min-h-[220px]">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm">
                  <Icon
                    name={tx.whyCards[1].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-[#168574]"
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
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[2].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-secondary-foreground"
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
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                  <Icon
                    name={tx.whyCards[3].icon as Parameters<typeof Icon>[0]['name']}
                    size={24}
                    className="text-[#168574]"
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
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary-foreground mb-3 block">
                {tx.storyLabel}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                {tx.storyTitle}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {tx.storyBlocks.map((block, i) => (
                <div
                  key={block.year}
                  className="relative bg-background border border-border rounded-3xl p-7 flex flex-col gap-4 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Year badge */}
                  <span className="inline-block bg-secondary text-secondary-foreground text-xs font-extrabold tracking-widest px-3 py-1 rounded-full w-fit">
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
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent-foreground mb-3 block">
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
                  {/* Avatar / Portrait */}
                  {member.photo ? (
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-md bg-muted">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-20 h-20 rounded-full ${member.color} flex items-center justify-center font-extrabold text-xl shadow-sm border-2 border-white`}
                    >
                      {member.initials}
                    </div>
                  )}
                  <div>
                    <p className="font-extrabold text-foreground text-base">{member.name}</p>
                    <p className="text-xs font-bold text-secondary-foreground uppercase tracking-wider mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn ${member.name}`}
                      className="mt-auto inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full border border-border text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values strip ── */}
        <section className="py-10 bg-primary">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <p className="text-center text-primary-foreground/85 text-xs font-bold uppercase tracking-widest mb-8">
              {tx.valuesLabel}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {tx.values.map((v) => (
                <div key={v.label} className="flex flex-col items-center gap-3 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white/35 flex items-center justify-center">
                    <Icon
                      name={v.icon as Parameters<typeof Icon>[0]['name']}
                      size={22}
                      className="text-primary-foreground"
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
                href="/#lista-espera"
                className="soft-button-primary px-8 py-4 text-base min-h-[52px]"
              >
                <Icon name="SparklesIcon" size={18} variant="solid" />
                {tx.ctaBtn}
              </Link>
              <Link
                href="/contact"
                className="soft-button-secondary px-8 py-4 text-base min-h-[52px]"
              >
                <Icon name="ChatBubbleLeftRightIcon" size={18} />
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
