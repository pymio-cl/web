'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import TourPreview from './TourPreview';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'es' | 'en';
}

const t = {
  es: {
    title: 'Recorrido por Pymio',
    subtitle: 'Conoce la app con ilustraciones y datos de ejemplo',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente',
    finish: 'Volver al sitio',
    stepOf: (current: number, total: number) => `Paso ${current} de ${total}`,
    steps: [
      {
        id: 'home',
        tag: 'Inicio',
        title: 'Tu negocio, de un vistazo',
        description:
          'Desde el inicio puedes comenzar una venta, registrar un gasto y revisar tus ventas aceptadas y gastos por período. También encontrarás la estimación mensual del F29.',
        note: 'La estimación no declara ni paga impuestos por ti.',
        icon: 'HomeIcon',
        preview: 'Ilustración de la pantalla de inicio de Pymio con un resumen de ejemplo.',
      },
      {
        id: 'sale',
        tag: 'Nueva venta',
        title: 'Prepara una venta paso a paso',
        description:
          'Elige boleta o factura, ingresa los datos del cliente y agrega productos o servicios. Antes de continuar, puedes revisar y guardar el borrador.',
        note: 'Guardar un borrador no emite ni envía un documento al SII.',
        icon: 'DocumentTextIcon',
        preview:
          'Ilustración de Nueva venta, con la selección del documento y los datos del cliente.',
      },
      {
        id: 'sales',
        tag: 'Ventas y compras',
        title: 'Encuentra lo que necesitas',
        description:
          'En Ventas puedes revisar tus documentos y acceder a tu inventario, clientes y compras. En Compras puedes organizar gastos y crear órdenes para tus proveedores.',
        note: 'Una orden de compra es comercial: no es un documento tributario.',
        icon: 'RectangleStackIcon',
        preview:
          'Ilustración de Ventas con pestañas de inventario, clientes y compras y una venta de ejemplo.',
      },
      {
        id: 'voice',
        tag: 'Habla con Pymi',
        title: 'Cuéntale a Pymi lo que necesitas',
        description:
          'Habla o escribe para preparar una venta o un gasto. Pymi puede pedirte más información y te muestra la propuesta para que decidas si guardarla. Ningún documento se envía al SII sin tu aprobación.',
        note: 'Requiere internet y una configuración disponible de Gemini.',
        icon: 'MicrophoneIcon',
        preview:
          'Ilustración de Habla con Pymi con una solicitud y un borrador de venta de ejemplo.',
      },
    ],
  },
  en: {
    title: 'Explore Pymio',
    subtitle: 'Get to know the app with illustrations and sample data',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    finish: 'Back to the site',
    stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
    steps: [
      {
        id: 'home',
        tag: 'Home',
        title: 'Your business at a glance',
        description:
          'From home, start a sale, record an expense, and review accepted sales and expenses by period. You can also find your monthly F29 estimate.',
        note: 'The estimate does not file or pay taxes for you.',
        icon: 'HomeIcon',
        preview: 'Illustration of the Pymio home screen with a sample summary.',
      },
      {
        id: 'sale',
        tag: 'New sale',
        title: 'Prepare a sale step by step',
        description:
          'Choose a receipt or invoice, enter customer details, and add products or services. You can review and save the draft before continuing.',
        note: 'Saving a draft does not issue or send a document to the SII.',
        icon: 'DocumentTextIcon',
        preview: 'Illustration of New sale, showing document selection and customer details.',
      },
      {
        id: 'sales',
        tag: 'Sales & purchases',
        title: 'Find what you need',
        description:
          'Under Sales, review your documents and access your inventory, customers, and purchases. Under Purchases, organize expenses and create orders for your suppliers.',
        note: 'A purchase order is commercial, not a tax document.',
        icon: 'RectangleStackIcon',
        preview:
          'Illustration of Sales with inventory, customer, and purchase tabs and a sample sale.',
      },
      {
        id: 'voice',
        tag: 'Talk to Pymi',
        title: 'Tell Pymi what you need',
        description:
          'Speak or type to prepare a sale or expense. Pymi may ask for more information and shows you the proposal so you can decide whether to save it. No document is sent to the SII without your approval.',
        note: 'Requires an internet connection and an available Gemini configuration.',
        icon: 'MicrophoneIcon',
        preview: 'Illustration of Talk to Pymi with a sample request and sales draft.',
      },
    ],
  },
} as const;

export default function DemoModal({ isOpen, onClose, lang }: DemoModalProps) {
  const tx = t[lang];
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = tx.steps.length;

  useEffect(() => {
    if (isOpen) setCurrentStep(0);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const step = tx.steps[currentStep];
  const isLast = currentStep === totalSteps - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={tx.title}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-card shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-foreground">{tx.title}</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">{tx.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted transition-colors hover:bg-secondary"
            aria-label={tx.close}
          >
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2 px-5 pt-4 sm:px-7">
            {tx.steps.map((item, index) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setCurrentStep(index)}
                aria-current={index === currentStep ? 'step' : undefined}
                className={`rounded-full px-3 py-2 text-xs font-bold transition-colors ${
                  index === currentStep
                    ? 'bg-foreground text-white'
                    : 'bg-[#E8F4F2] text-[#1D4253] hover:bg-[#CBEDE8]'
                }`}
              >
                {item.tag}
              </button>
            ))}
            <span className="ml-auto text-xs font-medium text-muted-foreground">
              {tx.stepOf(currentStep + 1, totalSteps)}
            </span>
          </div>

          <div className="grid items-center gap-6 px-5 py-5 sm:px-7 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DDF5F1] px-3 py-1.5 text-xs font-bold text-[#1D4253]">
                <Icon name={step.icon} size={15} />
                {step.tag}
              </div>
              <h3 className="text-2xl font-extrabold leading-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              <p className="rounded-xl bg-[#FFF6E9] px-3 py-2 text-xs leading-relaxed text-[#674D2F]">
                {step.note}
              </p>
            </div>
            <TourPreview screen={step.id} lang={lang} description={step.preview} />
          </div>
        </div>

        <div className="h-1 bg-muted">
          <div
            className="h-full bg-brand-turquoise transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between border-t border-border bg-muted/50 px-5 py-3 sm:px-7">
          <button
            type="button"
            onClick={() => setCurrentStep(currentStep - 1)}
            disabled={currentStep === 0}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Icon name="ChevronLeftIcon" size={16} />
            {tx.prev}
          </button>
          <button
            type="button"
            onClick={isLast ? onClose : () => setCurrentStep(currentStep + 1)}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-colors hover:bg-secondary"
          >
            {isLast ? tx.finish : tx.next}
            <Icon name={isLast ? 'CheckIcon' : 'ChevronRightIcon'} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
