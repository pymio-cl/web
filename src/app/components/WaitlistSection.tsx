'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface WaitlistSectionProps {
  lang: 'es' | 'en';
}

type BusinessType = '' | 'bakery_grocery' | 'services' | 'retail' | 'professional' | 'other';
type PrimaryInterest = '' | 'dte' | 'voice' | 'purchase_orders' | 'sales_inventory';
type SubmitState = 'idle' | 'submitting' | 'pending_confirmation' | 'subscribed';

interface TurnstileRenderOptions {
  sitekey: string;
  execution?: 'execute' | 'render';
  appearance?: 'always' | 'execute' | 'interaction-only';
  language?: string;
  callback?: (token: string) => void;
  'error-callback'?: () => void;
  'expired-callback'?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const WAITLIST_ENDPOINT = (process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT || '').trim();
const TURNSTILE_SITE_KEY = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '').trim();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const copy = {
  es: {
    eyebrow: 'Lista de espera para la demo',
    title: '¿Quieres ser de los primeros en probar Pymio?',
    subtitle:
      'Déjanos tu nombre y correo. Te avisaremos con calma cuando abramos cupos para probar la demo de Pymio en tu negocio, gratis y sin compromiso.',
    reassurance:
      'Solo te escribiremos para invitarte y contarte avances. Nunca te pediremos tu RUT, claves del SII ni datos bancarios aquí.',
    nameLabel: 'Tu nombre',
    namePlaceholder: 'Ej: María González',
    emailLabel: 'Tu correo electrónico',
    emailPlaceholder: 'Ej: maria@minegocio.cl',
    businessLabel: '¿Qué tipo de negocio tienes? (opcional)',
    businessOptions: [
      { value: 'bakery_grocery' as const, label: 'Almacén o panadería' },
      { value: 'services' as const, label: 'Servicios u oficios' },
      { value: 'retail' as const, label: 'Tienda o comercio' },
      { value: 'professional' as const, label: 'Diseño o profesional' },
      { value: 'other' as const, label: 'Otro negocio' },
    ],
    interestLabel: '¿Qué te gustaría probar primero? (opcional)',
    interestOptions: [
      { value: 'dte' as const, label: 'Boletas y facturas' },
      { value: 'voice' as const, label: 'Habla con Pimi (voz)' },
      { value: 'purchase_orders' as const, label: 'Órdenes de compra con logo' },
      { value: 'sales_inventory' as const, label: 'Ventas y productos' },
    ],
    consentPrefix:
      'Quiero recibir novedades y la invitación cuando se abra la demo de Pymio. Puedo darme de baja cuando quiera (ver ',
    consentLink: 'Política de Privacidad',
    consentSuffix: ').',
    submit: 'Anotarme en la lista de espera',
    submitting: 'Guardando tu lugar...',
    mailtoSubmit: 'Escribir por correo para anotarme',
    mailtoHint:
      'Estamos terminando de conectar el registro automático. Si quieres, puedes dejarnos tu nombre y correo directo por email.',
    errName: 'Por favor escribe tu nombre (al menos 2 letras).',
    errEmail: 'Por favor revisa que tu correo esté bien escrito.',
    errConsent: 'Marca esta casilla para que podamos escribirte cuando abramos cupos.',
    errVerification:
      'No pudimos completar la verificación de seguridad. Inténtalo nuevamente en un segundo.',
    errNetwork:
      'Tuvimos un problema al guardar tu inscripción. Revisa tu conexión o inténtalo otra vez.',
    successConfirmTitle: '¡Listo! Revisa tu correo para confirmar.',
    successConfirmBody:
      'Te enviamos un mensaje corto de confirmación. Al confirmarlo, quedarás en la lista de espera para probar la demo de Pymio.',
    successSubscribedTitle: '¡Listo! Ya estás en la lista de espera.',
    successSubscribedBody:
      'Guardamos tu lugar. Te escribiremos cuando abramos nuevos cupos para que pruebes Pymio con calma.',
    successEmailLabel: 'Correo anotado:',
    successNote:
      'No otorga acceso inmediato ni activa emisión real ante el SII; te avisaremos por correo cuando haya cupo.',
    registerAnother: 'Anotar otro correo',
  },
  en: {
    eyebrow: 'Demo waitlist',
    title: 'Want to be among the first to try Pymio?',
    subtitle:
      'Leave your name and email. We will write calmly when we open spots to test the Pymio demo in your business—free and with no obligation.',
    reassurance:
      'We will only contact you with demo invites and updates. We will never ask for your RUT, SII passwords, or banking details here.',
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. María González',
    emailLabel: 'Your email address',
    emailPlaceholder: 'e.g. maria@mybusiness.cl',
    businessLabel: 'What kind of business do you run? (optional)',
    businessOptions: [
      { value: 'bakery_grocery' as const, label: 'Bakery or corner store' },
      { value: 'services' as const, label: 'Services or trades' },
      { value: 'retail' as const, label: 'Shop or retail' },
      { value: 'professional' as const, label: 'Design or consulting' },
      { value: 'other' as const, label: 'Other business' },
    ],
    interestLabel: 'What would you like to try first? (optional)',
    interestOptions: [
      { value: 'dte' as const, label: 'Receipts & invoices' },
      { value: 'voice' as const, label: 'Talk to Pimi (voice)' },
      { value: 'purchase_orders' as const, label: 'Custom-logo purchase orders' },
      { value: 'sales_inventory' as const, label: 'Sales & products' },
    ],
    consentPrefix:
      'I want to receive updates and an invitation when the Pymio demo opens. I can unsubscribe anytime (see ',
    consentLink: 'Privacy Policy',
    consentSuffix: ').',
    submit: 'Join the waitlist',
    submitting: 'Saving your spot...',
    mailtoSubmit: 'Send email to join the waitlist',
    mailtoHint:
      'We are finishing connecting automatic signup. You can send your name and email directly by email in one click.',
    errName: 'Please enter your name (at least 2 characters).',
    errEmail: 'Please check that your email address looks right.',
    errConsent: 'Please check this box so we can email you when demo spots open.',
    errVerification: 'We could not complete the security check. Please try again in a moment.',
    errNetwork: 'We ran into a snag saving your spot. Please check your connection and try again.',
    successConfirmTitle: 'All set! Check your email to confirm.',
    successConfirmBody:
      'We sent a short confirmation email. Once you confirm, your spot on the Pymio demo waitlist is saved.',
    successSubscribedTitle: 'All set! You are on the waitlist.',
    successSubscribedBody:
      'We saved your spot. We will write when new spots open so you can try Pymio calmly.',
    successEmailLabel: 'Saved email:',
    successNote:
      'Joining the waitlist does not grant immediate access or live SII issuance; we will email you when spots open.',
    registerAnother: 'Add another email',
  },
};

export default function WaitlistSection({ lang }: WaitlistSectionProps) {
  const tx = copy[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState<BusinessType>('');
  const [primaryInterest, setPrimaryInterest] = useState<PrimaryInterest>('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [savedEmail, setSavedEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    consent?: string;
  }>({});
  const [formError, setFormError] = useState('');

  const sectionRef = useRef<HTMLElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const pendingResolveRef = useRef<((token: string) => void) | null>(null);
  const pendingRejectRef = useRef<((err: Error) => void) | null>(null);

  const renderTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !WAITLIST_ENDPOINT) return;
    if (!window.turnstile || !turnstileContainerRef.current) return;

    if (widgetIdRef.current) {
      try {
        window.turnstile.remove(widgetIdRef.current);
      } catch {
        // Ignore cleanup errors during language switch
      }
      widgetIdRef.current = null;
    }

    widgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      execution: 'execute',
      appearance: 'interaction-only',
      language: lang,
      callback: (token: string) => {
        pendingResolveRef.current?.(token);
        pendingResolveRef.current = null;
        pendingRejectRef.current = null;
      },
      'error-callback': () => {
        pendingRejectRef.current?.(new Error('turnstile_error'));
        pendingResolveRef.current = null;
        pendingRejectRef.current = null;
      },
      'expired-callback': () => {
        pendingRejectRef.current?.(new Error('turnstile_expired'));
        pendingResolveRef.current = null;
        pendingRejectRef.current = null;
      },
    });
  }, [lang]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !WAITLIST_ENDPOINT) return;

    if (window.turnstile) {
      renderTurnstile();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-pymio-turnstile="true"]'
    );
    const handleLoad = () => renderTurnstile();

    if (existingScript) {
      existingScript.addEventListener('load', handleLoad);
      return () => existingScript.removeEventListener('load', handleLoad);
    }

    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.pymioTurnstile = 'true';
    script.addEventListener('load', handleLoad);
    document.head.appendChild(script);

    return () => {
      script.removeEventListener('load', handleLoad);
    };
  }, [renderTurnstile]);

  useEffect(() => {
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore unmount cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  const requestTurnstileToken = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!window.turnstile || !widgetIdRef.current) {
        reject(new Error('turnstile_not_ready'));
        return;
      }

      const timeoutId = window.setTimeout(() => {
        if (pendingRejectRef.current) {
          pendingRejectRef.current(new Error('turnstile_timeout'));
          pendingResolveRef.current = null;
          pendingRejectRef.current = null;
        }
      }, 15000);

      pendingResolveRef.current = (token: string) => {
        window.clearTimeout(timeoutId);
        resolve(token);
      };
      pendingRejectRef.current = (err: Error) => {
        window.clearTimeout(timeoutId);
        reject(err);
      };

      try {
        window.turnstile.reset(widgetIdRef.current);
        window.turnstile.execute(widgetIdRef.current);
      } catch {
        window.clearTimeout(timeoutId);
        pendingResolveRef.current = null;
        pendingRejectRef.current = null;
        reject(new Error('turnstile_execute_failed'));
      }
    });
  };

  const validate = (): boolean => {
    const nextErrors: { name?: string; email?: string; consent?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = tx.errName;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = tx.errEmail;
    }
    if (!consent) {
      nextErrors.consent = tx.errConsent;
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleMailtoFallback = () => {
    const businessLabel =
      tx.businessOptions.find((item) => item.value === businessType)?.label || '-';
    const interestLabel =
      tx.interestOptions.find((item) => item.value === primaryInterest)?.label || '-';
    const subject = lang === 'es' ? 'Lista de espera demo Pymio' : 'Pymio demo waitlist signup';
    const body = [
      `${tx.nameLabel}: ${name.trim()}`,
      `${tx.emailLabel}: ${email.trim()}`,
      `${lang === 'es' ? 'Tipo de negocio' : 'Business type'}: ${businessLabel}`,
      `${lang === 'es' ? 'Interés principal' : 'First interest'}: ${interestLabel}`,
    ].join('\n');

    window.location.href = `mailto:hola@pymio.cl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!validate()) return;

    if (!WAITLIST_ENDPOINT) {
      handleMailtoFallback();
      return;
    }

    setSubmitState('submitting');

    try {
      const turnstileToken = TURNSTILE_SITE_KEY ? await requestTurnstileToken() : '';
      if (!turnstileToken) {
        setFormError(tx.errVerification);
        setSubmitState('idle');
        return;
      }

      const response = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          businessType,
          primaryInterest,
          lang,
          consent: true,
          website,
          turnstileToken,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        status?: 'pending_confirmation' | 'subscribed';
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setFormError(data?.error === 'verification_failed' ? tx.errVerification : tx.errNetwork);
        setSubmitState('idle');
        return;
      }

      setSavedEmail(email.trim().toLowerCase());
      setSubmitState(data.status === 'subscribed' ? 'subscribed' : 'pending_confirmation');
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      setFormError(message.startsWith('turnstile_') ? tx.errVerification : tx.errNetwork);
      setSubmitState('idle');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setBusinessType('');
    setPrimaryInterest('');
    setConsent(false);
    setWebsite('');
    setFieldErrors({});
    setFormError('');
    setSavedEmail('');
    setSubmitState('idle');
  };

  const isSuccess = submitState === 'pending_confirmation' || submitState === 'subscribed';

  useEffect(() => {
    if (!isSuccess) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    successHeadingRef.current?.focus({ preventScroll: true });
  }, [isSuccess]);

  return (
    <section
      id="lista-espera"
      ref={sectionRef}
      className="scroll-mt-24 py-20 md:py-28 bg-muted relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8 relative z-10">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-foreground mb-3">
            {tx.eyebrow}
          </p>
          <h2 className="text-hero-md text-foreground mb-4">{tx.title}</h2>
          <p className="text-pretty text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {tx.subtitle}
          </p>
        </div>

        <div className="rounded-[2rem] border border-border bg-card shadow-[0_24px_70px_rgba(31,47,58,0.08)] p-7 sm:p-10 md:p-12">
          {isSuccess ? (
            <div role="status" aria-live="polite" className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-secondary text-secondary-foreground flex items-center justify-center mx-auto">
                <Icon name="CheckCircleIcon" size={36} variant="solid" className="text-[#168574]" />
              </div>
              <h3
                ref={successHeadingRef}
                tabIndex={-1}
                className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight focus:outline-none"
              >
                {submitState === 'pending_confirmation'
                  ? tx.successConfirmTitle
                  : tx.successSubscribedTitle}
              </h3>
              <p className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
                {submitState === 'pending_confirmation'
                  ? tx.successConfirmBody
                  : tx.successSubscribedBody}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">
                <span>{tx.successEmailLabel}</span>
                <span>{savedEmail}</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                {tx.successNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="soft-button-secondary px-6 py-3 text-sm min-h-[46px]"
                >
                  {tx.registerAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="waitlist-website">Website</label>
                <input
                  id="waitlist-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Hidden Turnstile widget mount */}
              <div ref={turnstileContainerRef} className="hidden" aria-hidden="true" />

              {/* Required fields: Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="waitlist-name"
                    className="block text-base font-bold text-foreground mb-2"
                  >
                    {tx.nameLabel} <span className="text-[#C74757]">*</span>
                  </label>
                  <input
                    id="waitlist-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name)
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={tx.namePlaceholder}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-xl border bg-background text-foreground text-base placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                      fieldErrors.name ? 'border-[#C74757]' : 'border-input'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-sm font-medium text-[#C74757]">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block text-base font-bold text-foreground mb-2"
                  >
                    {tx.emailLabel} <span className="text-[#C74757]">*</span>
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder={tx.emailPlaceholder}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-xl border bg-background text-foreground text-base placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                      fieldErrors.email ? 'border-[#C74757]' : 'border-input'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-sm font-medium text-[#C74757]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Optional 1: Business Type (1-tap pills) */}
              <div>
                <p className="text-base font-bold text-foreground mb-2.5">{tx.businessLabel}</p>
                <div className="flex flex-wrap gap-2.5">
                  {tx.businessOptions.map((option) => {
                    const active = businessType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBusinessType(active ? '' : option.value)}
                        className={`min-h-[46px] px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                          active
                            ? 'bg-secondary text-secondary-foreground border-primary shadow-sm'
                            : 'bg-background text-foreground border-border hover:border-primary/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional 2: First Interest (1-tap pills) */}
              <div>
                <p className="text-base font-bold text-foreground mb-2.5">{tx.interestLabel}</p>
                <div className="flex flex-wrap gap-2.5">
                  {tx.interestOptions.map((option) => {
                    const active = primaryInterest === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPrimaryInterest(active ? '' : option.value)}
                        className={`min-h-[46px] px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                          active
                            ? 'bg-secondary text-secondary-foreground border-primary shadow-sm'
                            : 'bg-background text-foreground border-border hover:border-primary/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Explicit Consent Checkbox */}
              <div>
                <label className="flex items-start gap-3 min-h-[48px] cursor-pointer rounded-xl bg-muted/60 p-4 border border-border">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (fieldErrors.consent) {
                        setFieldErrors((prev) => ({ ...prev, consent: undefined }));
                      }
                    }}
                    className="mt-1 h-5 w-5 rounded border-input text-primary focus:ring-ring flex-shrink-0"
                  />
                  <span className="text-sm text-foreground leading-relaxed font-medium">
                    {tx.consentPrefix}
                    <Link href="/privacy" className="underline font-bold hover:text-primary">
                      {tx.consentLink}
                    </Link>
                    {tx.consentSuffix}
                  </span>
                </label>
                {fieldErrors.consent && (
                  <p className="mt-1.5 text-sm font-medium text-[#C74757]">{fieldErrors.consent}</p>
                )}
              </div>

              {/* Error banner */}
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C74757]/30 bg-[#C74757]/10 px-4 py-3 text-sm font-semibold text-[#C74757]"
                >
                  {formError}
                </div>
              )}

              {/* Submit button */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full soft-button-primary min-h-[56px] px-7 py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Icon
                    name={WAITLIST_ENDPOINT ? 'SparklesIcon' : 'EnvelopeIcon'}
                    size={20}
                    variant="solid"
                  />
                  {submitState === 'submitting'
                    ? tx.submitting
                    : WAITLIST_ENDPOINT
                      ? tx.submit
                      : tx.mailtoSubmit}
                </button>
                {!WAITLIST_ENDPOINT && (
                  <p className="mt-3 text-xs text-center text-muted-foreground leading-relaxed">
                    {tx.mailtoHint}
                  </p>
                )}
              </div>

              {/* Trust & no-sensitive-data note */}
              <div className="flex items-center justify-center gap-2 pt-2 text-xs text-muted-foreground font-medium text-center">
                <Icon name="LockClosedIcon" size={14} className="text-[#168574] flex-shrink-0" />
                <span>{tx.reassurance}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
