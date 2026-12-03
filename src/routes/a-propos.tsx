import { createFileRoute } from "@tanstack/react-router";
import { Award, Briefcase, CheckCircle2, Globe, GraduationCap, Phone } from "lucide-react";

import { WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { CONTACT_PHONE_HREF, WHATSAPP_LINKS } from "@/lib/contact-links";

const pageTitle = "Imad Chenouni, Gérant de WordOptique | Expert optique B2B au Maroc";
const pageDescription =
  "Découvrez le parcours d'Imad Chenouni, Gérant de WordOptique : plus de 20 ans d'expérience dans l'optique-lunetterie au Maroc au service des opticiens et pharmacies.";

const careerTimeline = [
  {
    period: "2018 - Aujourd'hui",
    role: "Gérant, WordOptique",
    description:
      "Direction générale et pilotage stratégique, financier et opérationnel. Management de plus de 20 collaborateurs.",
  },
  {
    period: "2015 - 2018",
    role: "Directeur Commercial, ABoptique",
    description:
      "Définition de la stratégie commerciale, pilotage des ventes et développement du portefeuille clients.",
  },
  {
    period: "2005 - 2014",
    role: "Chef d'Agence, Multi Service Optic Professionnel",
    description: "Gestion de l'agence, supervision des activités commerciales et opérationnelles.",
  },
  {
    period: "2004 - 2006",
    role: "Responsable Commercial, ABoptique",
    description: "Développement des ventes, prospection et fidélisation de la clientèle.",
  },
] as const;

const educationItems = [
  "Opticien-Optométriste — IPIAB",
  "Licence d'études fondamentales en droit privé",
  "DEUG",
  "Technicien en informatique de gestion — ELOSIG",
  "Formations professionnelles — INDO et ABlens",
] as const;

const keySkills = [
  "Direction d'entreprise",
  "Management d'équipes",
  "Gestion financière",
  "Stratégie commerciale",
  "Développement de marchés",
  "Optique-lunetterie et lentilles de contact",
] as const;

const languages = [
  "Arabe (langue maternelle)",
  "Français (courant)",
  "Anglais (courant)",
  "Espagnol (courant)",
] as const;

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FounderAboutPage,
});

export function FounderAboutPage() {
  return (
    <main className="bg-background text-foreground">
      <section
        className="border-b border-border bg-surface-muted"
        aria-labelledby="founder-hero-title"
      >
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A99D]">
            LE DIRIGEANT
          </p>
          <h1
            id="founder-hero-title"
            className="mt-3 mb-6 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            Imad Chenouni, un expert de l'optique au service de votre officine
          </h1>
          <p className="max-w-[44rem] text-lg leading-[1.7] text-[#475467]">
            Plus de 20 ans d'expérience dans le secteur de l'optique-lunetterie, de la vente à la
            direction générale.
          </p>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-24"
        aria-labelledby="founder-bio-title"
        data-reveal
      >
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-12">
          <figure
            data-reveal-item
            className="mx-auto w-full max-w-[240px] shrink-0 lg:mx-0 lg:w-[320px] lg:max-w-[320px]"
          >
            <div className="overflow-hidden rounded-[12px] bg-transparent shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
              <img
                src="/imad.jpg"
                alt="Imad Chenouni, Gérant de WordOptique"
                loading="lazy"
                decoding="async"
                className="h-[380px] w-full rounded-[12px] object-cover object-top transition-transform duration-300 ease-out hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 text-center text-[13px] text-[#475467]">
              Imad Chenouni, Gérant de WordOptique
            </figcaption>
          </figure>

          <div data-reveal-item className="flex-1">
            <h2
              id="founder-bio-title"
              className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
            >
              Un parcours dédié à l'optique marocaine
            </h2>
            <div className="mt-6 space-y-5 text-base leading-[1.7] text-[#475467]">
              <p>
                Dirigeant et entrepreneur dans le secteur de l'optique-lunetterie, Imad Chenouni a
                bâti son expertise au fil de plus de 20 ans d'expérience. De ses débuts en tant que
                responsable commercial chez ABoptique à la direction de WordOptique, il a toujours
                eu à cœur de comprendre les réalités du terrain et les besoins des opticiens.
              </p>
              <p>
                Aujourd'hui, il pilote l'ensemble de l'activité de WordOptique avec une vision
                claire : offrir aux professionnels de la santé visuelle un approvisionnement fiable,
                traçable et adapté aux défis quotidiens de leurs officines.
              </p>
              <p>
                Son engagement : mettre son expérience de terrain, sa connaissance du marché
                marocain et son réseau de partenaires internationaux au service de votre croissance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-border bg-surface-muted py-24"
        aria-labelledby="founder-career-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto max-w-[50rem]">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                <Briefcase className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h2
                id="founder-career-title"
                className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
              >
                Parcours professionnel
              </h2>
            </div>

            <ol className="relative mt-10 space-y-6 border-l-2 border-[#00A99D]/35 pl-7">
              {careerTimeline.map((item) => (
                <li
                  key={`${item.period}-${item.role}`}
                  data-reveal-item
                  className="relative rounded-xl border border-[#E4E7EC] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#0B3B6F]/35 hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[37px] flex size-4 items-center justify-center rounded-full border-2 border-[#00A99D] bg-white"
                  >
                    <span className="size-1.5 rounded-full bg-[#00A99D]" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 text-lg leading-7 font-semibold tracking-tight text-[#0B3B6F]">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#475467]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-24"
        aria-label="Formation, compétences clés et langues"
        data-reveal
      >
        <div className="grid gap-8 md:grid-cols-2">
          <article
            data-reveal-item
            className="rounded-xl border border-[#E4E7EC] bg-white p-7 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                <GraduationCap className="size-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h2 className="text-2xl leading-8 font-semibold tracking-tight text-[#0B3B6F]">
                Formation
              </h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {educationItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#475467]"
                >
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-[#00A99D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            data-reveal-item
            className="rounded-xl border border-[#E4E7EC] bg-white p-7 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                <Award className="size-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h2 className="text-2xl leading-8 font-semibold tracking-tight text-[#0B3B6F]">
                Compétences clés
              </h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {keySkills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#475467]"
                >
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-[#00A99D]"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div
          data-reveal-item
          className="mt-8 rounded-xl border border-[#E4E7EC] bg-surface-muted p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#00A99D] shadow-xs">
                <Globe className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h2 className="text-xl leading-7 font-semibold tracking-tight text-[#0B3B6F]">
                Langues
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2.5" aria-label="Langues parlées">
              {languages.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-[#E4E7EC] bg-white px-4 py-1.5 text-sm font-medium text-[#0B3B6F]"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="bg-[#0B3B6F] px-6 py-24 text-center text-white"
        aria-labelledby="founder-cta-title"
        data-reveal
      >
        <div className="mx-auto max-w-[48rem]">
          <h2
            id="founder-cta-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight lg:text-[2rem] lg:leading-10"
          >
            Discutons de vos besoins
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-white/90">
            Vous souhaitez échanger avec notre équipe ou recevoir notre catalogue professionnel ?
          </p>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-3">
            <div className="flex flex-col items-center">
              <WhatsAppButton href={WHATSAPP_LINKS.founder}>
                Contacter Imad sur WhatsApp
              </WhatsAppButton>
              <WhatsAppMicroCopy variant="dark" className="mt-2 max-w-[20rem] text-center" />
            </div>
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white px-6 text-base font-semibold text-[#0B3B6F] shadow-xs transition-all duration-200 hover:bg-white/90 hover:shadow-md"
            >
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              Appeler le 06 79 61 36 53
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
