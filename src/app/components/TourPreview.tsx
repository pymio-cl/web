'use client';

import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';

type Screen = 'home' | 'sale' | 'sales' | 'voice';

const labels = {
  es: {
    home: 'Inicio',
    sales: 'Ventas',
    sale: 'Nueva venta',
    calendar: 'Agenda',
    settings: 'Ajustes',
    greeting: '¡Hola!',
    overview: 'Tu negocio, de un vistazo',
    expense: 'Registrar gasto',
    voice: 'Habla con Pymi',
    day: 'Día',
    week: 'Semana',
    month: 'Mes',
    year: 'Año',
    period: 'Ventas aceptadas del período',
    expenses: 'Gastos registrados del período',
    salesNotice: 'Las ventas aceptadas no son dinero recibido ni utilidad.',
    estimate: 'Estimación F29',
    taxNotice: 'Estimación mensual · Revisa los detalles',
    customer: 'Cliente',
    products: 'Productos o servicios',
    review: 'Revisar',
    emptyItems: 'Sin productos aún',
    intent: '¿Qué necesita tu cliente?',
    receipt: 'Una boleta por su compra',
    invoice: 'Una factura para su negocio',
    customerDetails: 'Datos del Cliente',
    selectCustomer: 'Seleccionar cliente guardado',
    next: 'Siguiente',
    catalog: 'Inventario',
    customers: 'Clientes',
    purchases: 'Compras',
    search: 'Buscar por cliente, RUT o folio',
    status: 'Estado',
    all: 'Todos',
    date: 'Fecha',
    allDates: 'Todas',
    draft: 'Borrador',
    purchaseOrders: 'Órdenes de compra',
    pimiIntro: 'Habla o escribe en español.',
    message: 'Tu mensaje',
    exampleMessage: 'Vendí doce empanadas por dieciocho mil pesos',
    prepared: 'Borrador preparado · aún no guardado',
    saleDescription: 'Venta de doce empanadas',
    reviewDetails: 'Revisar datos',
    sample: 'Ilustración · datos de ejemplo',
  },
  en: {
    home: 'Home',
    sales: 'Sales',
    sale: 'New sale',
    calendar: 'Calendar',
    settings: 'Settings',
    greeting: 'Hello!',
    overview: 'Your business at a glance',
    expense: 'Record expense',
    voice: 'Talk to Pymi',
    day: 'Day',
    week: 'Week',
    month: 'Month',
    year: 'Year',
    period: 'Accepted sales for the period',
    expenses: 'Expenses recorded for the period',
    salesNotice: 'Accepted sales are not money received or profit.',
    estimate: 'F29 estimate',
    taxNotice: 'Monthly estimate · Review details',
    customer: 'Customer',
    products: 'Products or services',
    review: 'Review',
    emptyItems: 'No products yet',
    intent: 'What does your customer need?',
    receipt: 'A receipt for their purchase',
    invoice: 'An invoice for their business',
    customerDetails: 'Customer details',
    selectCustomer: 'Select saved customer',
    next: 'Next',
    catalog: 'Inventory',
    customers: 'Customers',
    purchases: 'Purchases',
    search: 'Search by customer, RUT or folio',
    status: 'Status',
    all: 'All',
    date: 'Date',
    allDates: 'All',
    draft: 'Draft',
    purchaseOrders: 'Purchase orders',
    pimiIntro: 'Speak or type in Spanish.',
    message: 'Your message',
    exampleMessage: 'I sold twelve empanadas for eighteen thousand pesos',
    prepared: 'Draft prepared · not saved yet',
    saleDescription: 'Sale of twelve empanadas',
    reviewDetails: 'Review details',
    sample: 'Illustration · sample data',
  },
};

type Labels = (typeof labels)[keyof typeof labels];

const panel = 'rounded-xl border border-[#DFEAE9] bg-white p-3';
const chip = 'rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold';

function HomeScreen({ text }: { text: Labels }) {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-lg font-bold leading-tight">{text.greeting}</p>
        <p className="text-xs">{text.overview}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold">
        <div className="rounded-full bg-brand-sky px-2 py-2">+ &nbsp;{text.sale}</div>
        <div className="rounded-full border border-[#99C4CE] bg-[#DDF5F1] px-2 py-2">
          {text.expense}
        </div>
      </div>
      <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-turquoise px-3 py-2 text-[10px] font-bold">
        <Icon name="MicrophoneIcon" size={13} /> {text.voice}
      </div>
      <div className="flex flex-wrap gap-1.5 text-[#526874]">
        {[text.day, text.week, text.month, text.year].map((item, index) => (
          <span
            key={item}
            className={`${chip} ${index === 2 ? 'bg-[#DDF5F1] text-[#1D4253]' : ''}`}
          >
            {index === 2 ? '✓ ' : ''}
            {item}
          </span>
        ))}
      </div>
      <div className={panel}>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-[10px] font-semibold">{text.period}</p>
            <p className="mt-1 text-base font-bold">$180.000 CLP</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold">{text.expenses}</p>
            <p className="mt-1 text-base font-bold">$45.000 CLP</p>
          </div>
        </div>
        <p className="mt-2 text-[9px] text-[#526874]">{text.salesNotice}</p>
      </div>
      <div className={panel}>
        <p className="text-xs font-bold">{text.estimate}</p>
        <p className="mt-1 text-[10px] text-[#526874]">{text.taxNotice}</p>
      </div>
    </div>
  );
}

function SaleScreen({ text }: { text: Labels }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold">{text.sale}</p>
      <div className="flex items-start gap-1 text-center text-[9px] font-bold">
        {[text.customer, text.products, text.review].map((item, index) => (
          <div key={item} className="flex-1">
            <span
              className={`mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full ${index === 0 ? 'bg-brand-sky' : 'bg-[#E3EAE9]'}`}
            >
              {index + 1}
            </span>
            {item}
          </div>
        ))}
      </div>
      <div className="text-[10px] text-[#526874]">
        <strong className="text-[#1F2F3A]">1/3 · {text.customer}</strong>
        <p className="mt-1">
          {text.receipt} · {text.emptyItems}
        </p>
      </div>
      <div className={`${panel} space-y-2`}>
        <p className="text-xs font-bold">{text.intent}</p>
        <p className="text-[10px]">
          <span className="mr-2 text-[#168D90]">◉</span>
          {text.receipt}
        </p>
        <p className="text-[10px]">
          <span className="mr-2 text-[#80979A]">○</span>
          {text.invoice}
        </p>
      </div>
      <div className={`${panel} space-y-2`}>
        <p className="text-xs font-bold">{text.customerDetails}</p>
        <div className="rounded-lg border border-[#CAD9D9] px-2.5 py-2 text-[10px] text-[#526874]">
          {text.selectCustomer} <span className="float-right">⌄</span>
        </div>
      </div>
      <div className="rounded-full bg-brand-sky py-2 text-center text-[10px] font-bold">
        {text.next} →
      </div>
    </div>
  );
}

function SalesScreen({ text }: { text: Labels }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold">{text.sales}</p>
      <div className="flex flex-wrap gap-1 rounded-2xl bg-[#E8EFEE] p-1 text-[9px] font-bold">
        {[text.sales, text.catalog, text.customers, text.purchases].map((item, index) => (
          <span
            key={item}
            className={`rounded-full px-2 py-1.5 ${index === 0 ? 'bg-[#D5F1F8]' : ''}`}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="rounded-xl bg-[#E8EFEE] px-3 py-2 text-[10px] text-[#526874]">
        ⌕ &nbsp;{text.search}
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div className={panel}>
          <span className="text-[#526874]">{text.status}</span>
          <p className="mt-1 font-bold">{text.all} ⌄</p>
        </div>
        <div className={panel}>
          <span className="text-[#526874]">{text.date}</span>
          <p className="mt-1 font-bold">{text.allDates} ⌄</p>
        </div>
      </div>
      <div className={`${panel} flex items-center justify-between gap-2`}>
        <div>
          <p className="text-xs font-bold">{text.sale}</p>
          <p className="mt-1 text-[10px] text-[#526874]">12 × Empanadas</p>
          <span className="mt-2 inline-block rounded-full bg-[#FFF1D8] px-2 py-1 text-[9px] font-bold text-[#805314]">
            {text.draft}
          </span>
        </div>
        <p className="text-xs font-bold">$18.000</p>
      </div>
      <div className="rounded-xl bg-[#DDF5F1] px-3 py-2 text-[10px] font-bold">
        {text.purchases} · {text.purchaseOrders}
      </div>
    </div>
  );
}

function VoiceScreen({ text }: { text: Labels }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-turquoise">
          <Icon name="MicrophoneIcon" size={18} />
        </div>
        <div>
          <p className="text-sm font-bold">Pymi</p>
          <p className="text-[10px] text-[#526874]">{text.pimiIntro}</p>
        </div>
      </div>
      <div className={`${panel} space-y-2`}>
        <p className="text-[10px] font-bold text-[#526874]">{text.message}</p>
        <p className="text-xs leading-relaxed">{text.exampleMessage}</p>
      </div>
      <div className="rounded-xl border border-[#F2DBAE] bg-[#FFF8E9] p-3">
        <p className="text-[10px] font-bold text-[#805314]">{text.prepared}</p>
        <p className="mt-2 text-xs font-bold">{text.saleDescription}</p>
        <p className="mt-1 text-sm font-bold">$18.000 CLP</p>
      </div>
      <div className="rounded-full bg-brand-sky py-2 text-center text-[10px] font-bold">
        {text.reviewDetails}
      </div>
    </div>
  );
}

export default function TourPreview({
  screen,
  lang,
  description,
}: {
  screen: Screen;
  lang: 'es' | 'en';
  description: string;
}) {
  const text = labels[lang];
  const navigation = [
    { label: text.home, icon: 'HomeIcon', selected: screen === 'home' || screen === 'voice' },
    { label: text.sales, icon: 'ReceiptPercentIcon', selected: screen === 'sales' },
    { label: text.sale, icon: 'DocumentTextIcon', selected: screen === 'sale' },
    { label: text.calendar, icon: 'CalendarDaysIcon', selected: false },
    { label: text.settings, icon: 'Cog6ToothIcon', selected: false },
  ];

  return (
    <div
      role="img"
      aria-label={description}
      className="relative w-full rounded-[26px] bg-gradient-to-br from-[#D8F4F5] via-[#F6F6F3] to-[#FBE2EB] px-4 pb-4 pt-14 sm:px-5 sm:pb-5"
    >
      <Image
        src="/assets/images/pymi-greeting.png"
        alt=""
        aria-hidden="true"
        width={285}
        height={360}
        className="pointer-events-none absolute right-5 top-1 z-10 h-24 w-auto drop-shadow-md"
      />
      <div
        aria-hidden="true"
        className="mx-auto max-w-[360px] overflow-hidden rounded-[20px] border border-white bg-[#F6F6F3] text-[#1F2F3A] shadow-[0_14px_36px_rgba(31,47,58,0.16)]"
      >
        <div className="px-4 pb-3 pt-4">
          <Image
            src="/assets/images/pymio-logo-horizontal.png"
            alt=""
            width={100}
            height={30}
            className="mb-3"
            style={{ width: 100, height: 'auto' }}
          />
          {screen === 'home' && <HomeScreen text={text} />}
          {screen === 'sale' && <SaleScreen text={text} />}
          {screen === 'sales' && <SalesScreen text={text} />}
          {screen === 'voice' && <VoiceScreen text={text} />}
        </div>
        <div className="grid grid-cols-5 gap-0.5 border-t border-[#E1EAE9] bg-white px-1 py-1.5">
          {navigation.map((item) => (
            <div
              key={item.label}
              className={`flex min-w-0 flex-col items-center gap-1 rounded-lg px-0.5 py-1 ${item.selected ? 'bg-brand-sky' : ''}`}
            >
              <Icon name={item.icon} size={15} />
              <span className="text-center text-[8px] font-semibold leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[10px] font-semibold text-[#526874]">{text.sample}</p>
    </div>
  );
}
