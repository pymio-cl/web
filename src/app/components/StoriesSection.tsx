import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';

interface StoriesSectionProps {
  lang: 'es' | 'en';
}

const copy = {
  es: {
    eyebrow: 'Historias que nos inspiran',
    title: 'Tres maneras de emprender. Un pequeño compañero.',
    intro:
      'Tía Pili, Nacho y Kami son historias creadas por nuestro equipo para reflejar el día a día de emprender en Chile (no son testimonios de clientes reales).',
    pimiTitle: 'Y este es Pimi',
    pimiText:
      'Pimi es nuestro pequeño compañero en la app y también tiene su propia cuenta en Instagram (@pimi.pymio). Con Habla con Pimi podrás contarle una venta con tus propias palabras y revisar un borrador claro antes de guardar, sin menús complicados. Todas las historias se reúnen en @pymio_cl.',
    watchStory: 'Ver su historia',
    pimiLink: 'Ver su historia · @pimi.pymio',
    pimiUrl: 'https://www.instagram.com/pimi.pymio/',
    officialLink: 'Seguir a @pymio_cl',
    officialUrl: 'https://www.instagram.com/pymio_cl/',
    chapter: 'Conoce su historia',
    stories: [
      {
        name: 'Tía Pili',
        handle: '@tiapily.pymio',
        instagramUrl: 'https://www.instagram.com/tiapily.pymio/',
        role: 'Panadera · Para cafés y vecinos',
        title: 'Un día que empieza entre harina y pedidos.',
        description:
          'En su panadería de barrio, Pili prepara pan y pasteles para cafés, negocios y vecinos. Entre el horno y el mesón, busca una forma simple de llevar sus cuentas sin perder tiempo.',
        detail:
          'Pimi la acompaña mientras anota una venta con su voz, emite su boleta y comparte el PDF con timbre del SII en segundos, o prepara una orden de compra con el logo de su panadería.',
        image: '/assets/images/stories/pili-sonriente.webp',
        alt: 'Tía Pili sonríe en su panadería junto a Pimi.',
      },
      {
        name: 'Nacho',
        handle: '@nacho.pymio',
        instagramUrl: 'https://www.instagram.com/nacho.pymio/',
        role: 'Guía · Experiencias para equipos',
        title: 'Una aventura también necesita organización.',
        description:
          'Nacho organiza salidas guiadas para equipos de empresas y también recibe grupos particulares. Antes de salir, prepara su mochila y se ocupa de los detalles de su emprendimiento.',
        detail:
          'Junto a Pimi, cuenta una venta en voz alta, revisa los datos con calma y descarga la factura en PDF lista para enviar al equipo que lo contrató.',
        image: '/assets/images/stories/nacho-sonriente.webp',
        alt: 'Nacho sonríe junto a Pimi y su mochila.',
      },
      {
        name: 'Kami',
        handle: '@kamy.pymio',
        instagramUrl: 'https://www.instagram.com/kamy.pymio/',
        role: 'Diseñadora · Ideas para negocios',
        title: 'De una idea en papel a algo propio.',
        description:
          'Kami tiene un estudio de diseño donde crea identidades y envases para otros negocios, además de aceptar encargos personales. Entre bocetos y reuniones, busca mantener sus números claros sin enredos.',
        detail:
          'Con Pimi a su lado, usa su voz para preparar facturas, notas o borradores de venta y revisa todo con tranquilidad en Pymio.',
        image: '/assets/images/stories/kami.webp',
        alt: 'Kami sonríe en su mesa de trabajo junto a Pimi.',
      },
    ],
  },
  en: {
    eyebrow: 'Stories that inspire us',
    title: 'Three ways to build a business. One little companion.',
    intro:
      'Tía Pili, Nacho, and Kami are stories created by our team to reflect everyday small-business life in Chile (not real customer testimonials).',
    pimiTitle: 'And this is Pimi',
    pimiText:
      'Pimi is our friendly little companion in the app and also has an Instagram account (@pimi.pymio). With Talk to Pimi, you can describe a sale in your own words and review a clear draft before saving, without confusing menus. All stories come together at @pymio_cl.',
    watchStory: 'See their story',
    pimiLink: 'See Pimi’s story · @pimi.pymio',
    pimiUrl: 'https://www.instagram.com/pimi.pymio/',
    officialLink: 'Follow @pymio_cl',
    officialUrl: 'https://www.instagram.com/pymio_cl/',
    chapter: 'Meet',
    stories: [
      {
        name: 'Tía Pili',
        handle: '@tiapily.pymio',
        instagramUrl: 'https://www.instagram.com/tiapily.pymio/',
        role: 'Baker · For cafés and neighbors',
        title: 'A day that starts with flour and orders.',
        description:
          'At her neighborhood bakery, Pili prepares bread and pastries for cafés, businesses, and neighbors. Between the oven and the counter, she wants a simple way to keep track of her numbers without losing time.',
        detail:
          'Pimi joins her as she notes down a sale by voice, issues her receipt and shares the SII-stamped PDF in seconds, or prepares a purchase order with her bakery logo.',
        image: '/assets/images/stories/pili-sonriente.webp',
        alt: 'Tía Pili smiles at her bakery with Pimi beside her.',
      },
      {
        name: 'Nacho',
        handle: '@nacho.pymio',
        instagramUrl: 'https://www.instagram.com/nacho.pymio/',
        role: 'Guide · Experiences for teams',
        title: 'An adventure needs a little organization, too.',
        description:
          'Nacho organizes guided outings for company teams and welcomes private groups too. Before heading out, he packs his bag and takes care of the details of his business.',
        detail:
          'With Pimi beside him, he speaks a sale out loud, reviews the details calmly, and downloads the PDF invoice ready to send to the team that hired him.',
        image: '/assets/images/stories/nacho-sonriente.webp',
        alt: 'Nacho smiles with Pimi and his bag beside him.',
      },
      {
        name: 'Kami',
        handle: '@kamy.pymio',
        instagramUrl: 'https://www.instagram.com/kamy.pymio/',
        role: 'Designer · Ideas for businesses',
        title: 'From an idea on paper to something of her own.',
        description:
          'Kami runs a design studio creating identities and packaging for other businesses, while also taking individual commissions. Between sketches and meetings, she wants her numbers clear without any fuss.',
        detail:
          'With Pimi at her side, she uses her voice to prepare invoices, notes, or sales drafts and reviews everything calmly in Pymio.',
        image: '/assets/images/stories/kami.webp',
        alt: 'Kami smiles at her worktable with Pimi beside her.',
      },
    ],
  },
};

export default function StoriesSection({ lang }: StoriesSectionProps) {
  const tx = copy[lang];

  return (
    <section id="historias" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-secondary-foreground">
            {tx.eyebrow}
          </p>
          <h2 className="text-hero-md text-foreground">{tx.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {tx.intro}
          </p>
        </div>

        <div className="mt-14 space-y-8 md:mt-20 md:space-y-12">
          {tx.stories.map((story, index) => (
            <article
              key={story.name}
              className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_20px_60px_rgba(31,47,58,0.06)] md:grid md:grid-cols-2"
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden bg-secondary md:aspect-auto md:min-h-[520px] ${index === 1 ? 'md:order-2' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 scale-110 bg-cover bg-center opacity-30 blur-xl"
                  style={{ backgroundImage: `url("${story.image}")` }}
                />
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground">
                  {tx.chapter} · {story.name}
                </p>
                <p className="mb-3 text-sm font-bold text-muted-foreground">{story.role}</p>
                <h3 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight text-foreground lg:text-4xl">
                  {story.title}
                </h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {story.description}
                </p>
                <p className="mt-4 max-w-lg border-l-2 border-brand-turquoise pl-4 text-sm leading-relaxed text-foreground">
                  {story.detail}
                </p>
                <a
                  href={story.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soft-button-secondary mt-6 self-start px-5 py-3 text-sm min-h-[46px]"
                >
                  <span>
                    {tx.watchStory} · {story.handle}
                  </span>
                  <Icon name="ArrowTopRightOnSquareIcon" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 rounded-[2rem] bg-secondary p-7 md:mt-16 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-extrabold text-secondary-foreground">{tx.pimiTitle}</h3>
            <p className="mt-3 text-base leading-relaxed text-secondary-foreground">
              {tx.pimiText}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 self-start md:self-center">
            <a
              href={tx.pimiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-button-primary px-6 py-4 text-sm min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>{tx.pimiLink}</span>
              <Icon name="ArrowTopRightOnSquareIcon" size={16} />
            </a>
            <a
              href={tx.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-button-secondary px-6 py-4 text-sm min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>{tx.officialLink}</span>
              <Icon name="ArrowTopRightOnSquareIcon" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
