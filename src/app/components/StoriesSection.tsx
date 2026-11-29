import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';

interface StoriesSectionProps {
  lang: 'es' | 'en';
}

const copy = {
  es: {
    eyebrow: 'Historias para acompañarte',
    title: 'Tres maneras de emprender. Un pequeño compañero.',
    intro:
      'Conoce a Tía Pili, Nacho y Kami. Sus historias son ficticias, creadas con IA, y se inspiran en los desafíos cotidianos de quienes emprenden.',
    pimiTitle: 'Y este es Pimi',
    pimiText:
      'Pimi acompaña sus historias. Pymio es la app que estamos construyendo para ayudarles a llevar su negocio, con una interfaz sencilla y la voz como una forma de comenzar.',
    appLink: 'Conoce la app en desarrollo',
    chapter: 'Conoce su historia',
    stories: [
      {
        name: 'Tía Pili',
        role: 'Panadera · Para cafés y vecinos',
        title: 'Un día que empieza entre harina y pedidos.',
        description:
          'En su panadería de barrio, Pili prepara pan y pasteles para cafés, negocios y vecinos. Entre el horno y el mesón, busca una forma más simple de ordenar la parte administrativa de su trabajo.',
        detail:
          'Pimi la acompaña mientras imagina registrar una venta por voz y revisar sus datos antes de guardar un borrador.',
        image: '/assets/images/stories/pili-sonriente.webp',
        alt: 'Tía Pili sonríe en su panadería junto a Pimi.',
      },
      {
        name: 'Nacho',
        role: 'Guía · Experiencias para equipos',
        title: 'Una aventura también necesita organización.',
        description:
          'Nacho organiza salidas guiadas para equipos de empresas y también recibe grupos particulares. Antes de salir, prepara su mochila y se ocupa de los detalles de su emprendimiento.',
        detail:
          'Junto a Pimi, imagina dictar una venta y revisar la información en Pymio, sin perder de vista lo que más disfruta: estar al aire libre.',
        image: '/assets/images/stories/nacho-sonriente.webp',
        alt: 'Nacho sonríe junto a Pimi y su mochila.',
      },
      {
        name: 'Kami',
        role: 'Diseñadora · Ideas para negocios',
        title: 'De una idea en papel a algo propio.',
        description:
          'Kami tiene un estudio de diseño donde crea identidades y envases para otros negocios, además de aceptar encargos personales. Entre bocetos y conversaciones, también necesita espacio para ordenar su trabajo.',
        detail:
          'Con Pimi a su lado, imagina usar su voz para preparar un borrador de venta y revisarlo con calma en Pymio.',
        image: '/assets/images/stories/kami.webp',
        alt: 'Kami sonríe en su mesa de trabajo junto a Pimi.',
      },
    ],
  },
  en: {
    eyebrow: 'Stories to follow',
    title: 'Three ways to build a business. One little companion.',
    intro:
      'Meet Tía Pili, Nacho, and Kami. Their fictional, AI-created stories are inspired by the everyday challenges of running a business.',
    pimiTitle: 'Meet Pimi',
    pimiText:
      'Pimi is their companion. Pymio is the app we are building to help with business tasks, with a simple interface and voice as one way to get started.',
    appLink: 'Explore the app in development',
    chapter: 'Meet',
    stories: [
      {
        name: 'Tía Pili',
        role: 'Baker · For cafés and neighbors',
        title: 'A day that starts with flour and orders.',
        description:
          'At her neighborhood bakery, Pili prepares bread and pastries for cafés, businesses, and neighbors. Between the oven and the counter, she looks for a simpler way to organize the business side of her work.',
        detail:
          'Pimi joins her as she imagines dictating a sale and reviewing its details before saving a draft.',
        image: '/assets/images/stories/pili-sonriente.webp',
        alt: 'Tía Pili smiles at her bakery with Pimi beside her.',
      },
      {
        name: 'Nacho',
        role: 'Guide · Experiences for teams',
        title: 'An adventure needs a little organization, too.',
        description:
          'Nacho organizes guided outings for company teams and welcomes private groups too. Before heading out, he packs his bag and takes care of the details of his business.',
        detail:
          'With Pimi beside him, he imagines dictating a sale and reviewing the information in Pymio, leaving more room for the outdoors.',
        image: '/assets/images/stories/nacho-sonriente.webp',
        alt: 'Nacho smiles with Pimi and his bag beside him.',
      },
      {
        name: 'Kami',
        role: 'Designer · Ideas for businesses',
        title: 'From an idea on paper to something of her own.',
        description:
          'Kami runs a design studio creating identities and packaging for other businesses, while also taking individual commissions. Between sketches and conversations, she makes time to organize her work.',
        detail:
          'With Pimi at her side, she imagines using her voice to prepare a sales draft and review it in Pymio.',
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
          <a
            href="#features"
            className="soft-button-primary shrink-0 self-start px-6 py-4 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {tx.appLink}
            <Icon name="ArrowRightIcon" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
