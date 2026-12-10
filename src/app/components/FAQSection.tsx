'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FAQSectionProps {
  lang: 'es' | 'en';
}

const t = {
  es: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Tus dudas, respondidas en simple.',
    faqs: [
      {
        q: '¿Necesito saber de tecnología para usar Pymio?',
        a: 'Para nada. Estamos diseñando Pymio justamente para personas que quieren dedicarse a su negocio y no pelear con el celular. Usa palabras de todos los días, pasos cortos y tú siempre revisas y confirmas antes de guardar.',
      },
      {
        q: '¿Cómo funciona Habla con Pimi? ¿Me va a entender?',
        a: 'Le hablas con naturalidad, en español de Chile, como a alguien de confianza. Con conexión a internet, Pimi ordena lo que dijiste en un borrador de venta o gasto para que lo revises con calma y decidas si guardarlo. Nunca guardamos grabaciones de tu voz.',
      },
      {
        q: '¿Pymio emite boletas, facturas y PDFs con timbre del SII?',
        a: 'Sí. En la app ya puedes guardar borradores y emitir boletas, facturas, notas de débito y notas de crédito, además de descargar y compartir sus PDFs con timbre electrónico aprobado por el SII. También puedes emitir órdenes de compra personalizadas con tu logo. Para abrir la emisión real al público general estamos cerrando el último trámite formal ante el SII; cuando te sumes, cada negocio activa su propia autorización con nuestra guía paso a paso. Este recorrido web solo usa ejemplos.',
      },
      {
        q: '¿Pymio declara o paga mis impuestos (F29) por mí?',
        a: 'No. Pymio te muestra una referencia ordenada de tu mes para que sepas dónde estás parado y te acompaña hacia sii.cl para que revises y declares con tranquilidad o junto a tu contador. Nunca te pediremos tu Clave Tributaria ni tu ClaveÚnica.',
      },
      {
        q: '¿Mis datos y mis claves están seguros?',
        a: 'Sí. Tus datos son tuyos y nunca los vendemos ni los compartimos con publicidad. Nunca te pediremos claves personales del SII y nada importante se guarda o envía sin tu confirmación explícita.',
      },
      {
        q: '¿Cuándo estará disponible y cuánto cuesta?',
        a: 'Hoy puedes explorar este recorrido web gratis y anotarte en la lista de espera al final de la página para que te avisemos por correo cuando abramos cupos de prueba. Cuando lancemos en las tiendas publicaremos nuestros planes con total claridad.',
      },
    ],
  },
  en: {
    eyebrow: 'Frequently asked questions',
    title: 'Your questions, answered simply.',
    faqs: [
      {
        q: 'Do I need to be good with technology to use Pymio?',
        a: 'Not at all. We’re designing Pymio for people who want to focus on their business instead of fighting with an app. It uses everyday language, short steps, and you always review and confirm before saving.',
      },
      {
        q: 'How does Talk to Pimi work? Will it understand me?',
        a: 'You speak naturally, in everyday Chilean Spanish. With an internet connection, Pimi turns what you say into a neat sales or expense draft so you can review it calmly and choose whether to save it. We never store voice recordings.',
      },
      {
        q: 'Does Pymio issue receipts, invoices, and SII-stamped PDFs?',
        a: 'Yes. The app already lets you save drafts and issue receipts, invoices, debit notes, and credit notes, plus download and share their PDFs with an SII-approved electronic stamp. You can also issue custom purchase orders with your own logo. Before opening live public issuance, we are completing the final formal step with the SII; when you join, each business activates its own SII authorization with our step-by-step guidance. This web tour uses examples only.',
      },
      {
        q: 'Does Pymio file or pay my taxes (F29) for me?',
        a: 'No. Pymio shows an organized monthly estimate so you know where you stand and guides you to sii.cl to review and file calmly yourself or with your accountant. We will never ask for your Clave Tributaria or ClaveÚnica.',
      },
      {
        q: 'Are my data and passwords safe?',
        a: 'Yes. Your data belongs to you, and we never sell it or share it with advertisers. We never ask for your SII passwords, and nothing important is saved or sent without your explicit confirmation.',
      },
      {
        q: 'When will it be available and how much does it cost?',
        a: 'Today you can explore this web tour for free and join the waitlist at the bottom of the page so we can email you when demo spots open. Once we launch in app stores, we will publish clear plans.',
      },
    ],
  },
};

export default function FAQSection({ lang }: FAQSectionProps) {
  const tx = t[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(null);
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

  const toggle = (idx: number) => setOpenIdx(openIdx === idx ? null : idx);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8 relative z-10">
        {/* Header */}
        <div
          className="text-center mb-14 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 0.7s ease-out 0s both' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-foreground mb-3">
            {tx.eyebrow}
          </p>
          <h2 className="text-hero-md text-foreground">{tx.title}</h2>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {tx.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="animate-on-scroll opacity-100 bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/25 transition-all duration-300"
              style={{ animation: `fadeSlideIn 0.6s ease-out ${0.05 + idx * 0.08}s both` }}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[44px]"
                aria-expanded={openIdx === idx}
              >
                <span className="text-base font-bold text-foreground pr-4 group-hover:text-primary transition-colors leading-snug">
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all duration-300 ${
                    openIdx === idx
                      ? 'bg-primary border-primary rotate-45'
                      : 'group-hover:border-primary/40'
                  }`}
                >
                  <Icon
                    name="PlusIcon"
                    size={16}
                    className={
                      openIdx === idx
                        ? 'text-white'
                        : 'text-muted-foreground group-hover:text-primary'
                    }
                  />
                </div>
              </button>

              <div className={`faq-answer ${openIdx === idx ? 'open' : ''}`}>
                <div className="px-6 pb-6 pt-0">
                  <div className="h-px bg-border mb-4" />
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-12 text-center animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 0.7s ease-out 0.5s both' }}
        >
          <p className="text-sm text-muted-foreground mb-4">
            {lang === 'es' ? '¿Te quedó alguna duda?' : 'Still have a question?'}
          </p>
          <a
            href="mailto:hola@pymio.cl"
            className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors text-sm border-b border-primary/30 hover:border-accent pb-0.5"
          >
            <Icon name="EnvelopeIcon" size={16} />
            {lang === 'es' ? 'Escríbenos a hola@pymio.cl' : 'Write to us at hola@pymio.cl'}
          </a>
          <p className="text-xs text-muted-foreground mt-6">
            {lang === 'es' ? (
              <>
                ¿Quieres revisar los detalles legales o de privacidad? Mira nuestra{' '}
                <Link href="/privacy" className="underline hover:text-foreground">
                  Política de Privacidad
                </Link>{' '}
                y{' '}
                <Link href="/terms" className="underline hover:text-foreground">
                  Términos de Servicio
                </Link>
                .
              </>
            ) : (
              <>
                Want the full legal or privacy details? Read our{' '}
                <Link href="/privacy" className="underline hover:text-foreground">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link href="/terms" className="underline hover:text-foreground">
                  Terms of Service
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
