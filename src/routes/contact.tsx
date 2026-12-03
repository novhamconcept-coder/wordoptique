import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppMicroCopy } from "@/components/site-shell";
import {
  CALLBACK_TIME_OPTIONS,
  callbackRequestSchema,
  type CallbackRequest,
} from "@/lib/callback-schema";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  HEAD_OFFICE_ADDRESS,
  HEAD_OFFICE_PHONES,
  WHATSAPP_LINKS,
} from "@/lib/contact-links";

const pageTitle = "Contactez WordOptique — Distributeur B2B de lentilles au Maroc";
const pageDescription =
  "Contactez WordOptique sur WhatsApp au 06 79 61 36 53 ou par téléphone au siège de Fès (05 35 65 74 98 / 05 35 65 79 14), ou demandez à être rappelé sous 24h ouvrées.";

const MAPS_EMBED_URL = "https://www.google.com/maps?q=Fes,+Maroc&output=embed";
const MAPS_LINK_URL = "https://www.google.com/maps/search/?api=1&query=Fes,+Maroc";

const INITIAL_VALUES: CallbackRequest = {
  name: "",
  practiceName: "",
  city: "",
  phone: "",
  bestTime: "Matin",
};

type CallbackErrors = Partial<Record<keyof CallbackRequest, string | undefined>>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

export function ContactPage() {
  const [values, setValues] = useState<CallbackRequest>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CallbackErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = callbackRequestSchema.safeParse(values);

    if (!result.success) {
      const nextErrors: CallbackErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (
          field === "name" ||
          field === "practiceName" ||
          field === "city" ||
          field === "phone" ||
          field === "bestTime"
        ) {
          if (!nextErrors[field]) nextErrors[field] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    toast.success("Merci. Nous vous rappelons sous 24h ouvrées.");
    setValues(INITIAL_VALUES);
  };

  return (
    <main className="bg-background text-foreground">
      <div className="mx-auto w-full max-w-[75rem] px-6 py-24">
        <section className="text-center" aria-labelledby="contact-title">
          <h1
            id="contact-title"
            className="mx-auto max-w-[800px] text-[32px] leading-[1.2] font-bold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            Contactez WordOptique
          </h1>

          <div className="mt-6">
            <h2 className="mb-8 text-[24px] leading-snug font-normal text-[#475467]">
              Le plus simple, c'est WhatsApp ou le téléphone.
            </h2>

            <p className="text-center">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-block text-[32px] leading-tight font-bold text-[#0B3B6F] transition-opacity hover:opacity-85 md:text-[48px]"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>

            <p className="mt-3 text-center text-sm text-[#475467]">
              Siège social (Fès) :{" "}
              <a
                href={HEAD_OFFICE_PHONES[0].href}
                className="font-semibold text-[#0B3B6F] underline underline-offset-4 hover:text-[#00A99D]"
              >
                {HEAD_OFFICE_PHONES[0].display}
              </a>{" "}
              /{" "}
              <a
                href={HEAD_OFFICE_PHONES[1].href}
                className="font-semibold text-[#0B3B6F] underline underline-offset-4 hover:text-[#00A99D]"
              >
                {HEAD_OFFICE_PHONES[1].display}
              </a>
            </p>

            <div className="mx-auto mt-8 grid max-w-[480px] grid-cols-1 items-start gap-3 sm:grid-cols-2">
              <a
                href={CONTACT_PHONE_HREF}
                className="flex h-[56px] w-full items-center justify-center rounded-[8px] bg-[#0B3B6F] px-5 text-base font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#092f59] hover:shadow-md"
              >
                📞 Appeler maintenant
              </a>
              <div className="flex flex-col items-center">
                <a
                  href={WHATSAPP_LINKS.contact ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[56px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#25D366] px-5 text-base font-semibold text-white shadow-xs transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-[#1ebe5d] hover:shadow-md"
                >
                  <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                  Ouvrir WhatsApp
                </a>
                <WhatsAppMicroCopy className="mt-2 text-center" />
              </div>
            </div>
          </div>
        </section>

        <section
          className="mx-auto mt-14 max-w-[480px] rounded-[8px] border border-[#E4E7EC] bg-white p-6"
          aria-labelledby="hours-title"
          data-reveal
        >
          <h2 id="hours-title" className="text-lg font-semibold text-[#0B3B6F]">
            Horaires d'ouverture
          </h2>
          <ul className="mt-4 space-y-2 text-[15px] leading-6 text-[#475467]">
            <li>Lundi – Vendredi : 9h00 – 18h00</li>
            <li>Samedi : 9h00 – 13h00</li>
            <li>Dimanche : fermé</li>
          </ul>
        </section>

        <section
          className="mx-auto mt-14 max-w-[640px] text-center"
          aria-labelledby="depot-title"
          data-reveal
        >
          <h2 id="depot-title" className="text-2xl font-semibold text-[#0B3B6F]">
            Notre dépôt
          </h2>
          <p className="mt-2 text-base text-[#475467]">{HEAD_OFFICE_ADDRESS}</p>

          <div className="mt-6 flex justify-center">
            <iframe
              title="Localisation du dépôt WordOptique"
              src={MAPS_EMBED_URL}
              width={600}
              height={300}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] w-full max-w-[600px] rounded-[8px] border border-[#E4E7EC]"
            />
          </div>

          <p className="mt-3">
            <a
              href={MAPS_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#0B3B6F] underline underline-offset-4 hover:text-primary-hover"
            >
              Ouvrir dans Google Maps →
            </a>
          </p>
        </section>

        <section
          className="mx-auto mt-14 max-w-[560px] rounded-[8px] border border-[#E4E7EC] bg-white p-8"
          aria-labelledby="callback-title"
          data-reveal
        >
          <h2 id="callback-title" className="text-2xl font-semibold text-[#0B3B6F]">
            Vous préférez être rappelé ?
          </h2>
          <p className="mt-2 text-[15px] leading-6 text-[#475467]">
            Laissez vos coordonnées, nous vous rappelons sous 24h ouvrées.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="callback-name">Nom et prénom</Label>
              <Input
                id="callback-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={values.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "callback-name-error" : undefined}
                onChange={(event) => {
                  setValues((current) => ({ ...current, name: event.target.value }));
                  setErrors((current) => ({ ...current, name: undefined }));
                }}
              />
              {errors.name && (
                <p id="callback-name-error" role="alert" className="text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="callback-practice">Nom de l'officine ou de la pharmacie</Label>
              <Input
                id="callback-practice"
                name="practiceName"
                type="text"
                autoComplete="organization"
                required
                maxLength={120}
                value={values.practiceName}
                aria-invalid={Boolean(errors.practiceName)}
                aria-describedby={errors.practiceName ? "callback-practice-error" : undefined}
                onChange={(event) => {
                  setValues((current) => ({ ...current, practiceName: event.target.value }));
                  setErrors((current) => ({ ...current, practiceName: undefined }));
                }}
              />
              {errors.practiceName && (
                <p id="callback-practice-error" role="alert" className="text-sm text-destructive">
                  {errors.practiceName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="callback-city">Ville</Label>
              <Input
                id="callback-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                maxLength={80}
                value={values.city}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "callback-city-error" : undefined}
                onChange={(event) => {
                  setValues((current) => ({ ...current, city: event.target.value }));
                  setErrors((current) => ({ ...current, city: undefined }));
                }}
              />
              {errors.city && (
                <p id="callback-city-error" role="alert" className="text-sm text-destructive">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="callback-phone">Téléphone</Label>
              <Input
                id="callback-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={24}
                placeholder="+212 6XX XX XX XX"
                value={values.phone}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "callback-phone-error" : undefined}
                onChange={(event) => {
                  setValues((current) => ({ ...current, phone: event.target.value }));
                  setErrors((current) => ({ ...current, phone: undefined }));
                }}
              />
              {errors.phone && (
                <p id="callback-phone-error" role="alert" className="text-sm text-destructive">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="callback-best-time">Meilleur moment pour vous rappeler</Label>
              <select
                id="callback-best-time"
                name="bestTime"
                required
                value={values.bestTime}
                aria-invalid={Boolean(errors.bestTime)}
                aria-describedby={errors.bestTime ? "callback-best-time-error" : undefined}
                onChange={(event) => {
                  setValues((current) => ({
                    ...current,
                    bestTime: event.target.value as CallbackRequest["bestTime"],
                  }));
                  setErrors((current) => ({ ...current, bestTime: undefined }));
                }}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {CALLBACK_TIME_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.bestTime && (
                <p id="callback-best-time-error" role="alert" className="text-sm text-destructive">
                  {errors.bestTime}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#0B3B6F] px-6 text-base font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#092f59] hover:shadow-md"
            >
              Demander un rappel
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
