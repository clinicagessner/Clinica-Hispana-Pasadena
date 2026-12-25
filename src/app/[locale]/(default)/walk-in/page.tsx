import type { Metadata } from "next";
import { JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdBreadcrumb, JsonLdFaqPage } from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Sin Cita en Pasadena - Walk-in en Español",
    "metaDescription": "Atención médica sin cita previa en Pasadena, en español y con precios accesibles, sin necesidad de seguro. Abierto de lunes a domingo de 9 AM a 9 PM.",
    "eyebrow": "South Houston · sin turno",
    "title": "Atención médica al llegar, en Spencer Hwy",
    "subtitle": "¿Saliste tarde del trabajo? Clínica Hispana Nueva Salud Pasadena sigue abierta: de lunes a domingo de 9 AM a 9 PM. Llegas sin turno, te atienden en español y no hace falta seguro.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Hecha para tu horario",
    "benefits": [
      {
        "title": "Llegada libre",
        "body": "Ni llamadas ni aplicaciones."
      },
      {
        "title": "Sin requisito de seguro",
        "body": "Se paga por visita."
      },
      {
        "title": "Trato en español",
        "body": "Con paciencia y sin prisas."
      },
      {
        "title": "Hasta la noche",
        "body": "Lunes a domingo de 9 AM a 9 PM."
      }
    ],
    "stepsTitle": "Tres pasos y listo",
    "steps": [
      {
        "n": "1",
        "title": "Regístrate",
        "body": "Un minuto en el mostrador."
      },
      {
        "n": "2",
        "title": "Consulta con el médico",
        "body": "Te escucha, te revisa y te dice qué sigue."
      },
      {
        "n": "3",
        "title": "Tratamiento",
        "body": "Sales con receta o resultados, según el caso."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Atienden si llego sin avisar?",
        "answer": "Sí. Así funciona la clínica: por orden de llegada, de lunes a domingo de 9 AM a 9 PM."
      },
      {
        "question": "¿Me piden seguro en la entrada?",
        "answer": "No. Puedes pagar tu consulta directamente."
      },
      {
        "question": "¿Qué tipo de consultas hacen al momento?",
        "answer": "Enfermedades comunes, infecciones, exámenes de laboratorio, chequeos y seguimiento de diabetes o hipertensión."
      }
    ],
    "finalTitle": "Sin turno, en South Houston.",
    "finalBody": "1101 Spencer Hwy Suite H, South Houston, TX 77587"
  },
  "en": {
    "metaTitle": "Walk-in Clinic in Pasadena - No Appointment, Spanish",
    "metaDescription": "Walk-in medical care in Pasadena, in Spanish, with affordable pricing, no insurance required. Open Monday to Sunday, 9 AM to 9 PM.",
    "eyebrow": "South Houston · no turn needed",
    "title": "Medical care on arrival, on Spencer Hwy",
    "subtitle": "Got off work late? Clínica Hispana Nueva Salud Pasadena is still open: Monday to Sunday from 9 AM to 9 PM. You arrive without a turn, you're seen in Spanish and insurance isn't needed.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "Made for your schedule",
    "benefits": [
      {
        "title": "Just walk in",
        "body": "No calls, no apps."
      },
      {
        "title": "No insurance requirement",
        "body": "You pay per visit."
      },
      {
        "title": "Care in Spanish",
        "body": "Patiently and unhurried."
      },
      {
        "title": "Into the evening",
        "body": "Monday to Sunday from 9 AM to 9 PM."
      }
    ],
    "stepsTitle": "Three steps and done",
    "steps": [
      {
        "n": "1",
        "title": "Register",
        "body": "One minute at the counter."
      },
      {
        "n": "2",
        "title": "See the physician",
        "body": "They listen, examine you and tell you what's next."
      },
      {
        "n": "3",
        "title": "Treatment",
        "body": "You leave with a prescription or results, as the case may be."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Will you see me if I arrive unannounced?",
        "answer": "Yes. That's how the clinic works: first come, first served, Monday to Sunday from 9 AM to 9 PM."
      },
      {
        "question": "Do you ask for insurance at the door?",
        "answer": "No. You can pay for your visit directly."
      },
      {
        "question": "What kinds of visits are done on the spot?",
        "answer": "Common illnesses, infections, lab tests, checkups and diabetes or hypertension follow-up."
      }
    ],
    "finalTitle": "No turn needed, in South Houston.",
    "finalBody": "1101 Spencer Hwy Suite H, South Houston, TX 77587"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero editorial */}
      <section className="relative isolate overflow-hidden bg-sand-bg py-16 lg:py-24">
        <div
          aria-hidden
          className="cross-pattern pointer-events-none absolute -right-16 -top-16 -z-10 h-104 w-104 text-blue-primary/15"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="eyebrow justify-center">{c.eyebrow}</span>
            <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-muted">
              {c.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {c.call}
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "outline", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-blue-deep/10 bg-sand-bg p-6 transition-colors hover:border-red-accent/40">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-bg text-teal-deep">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-sand-bg py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-blue-deep/10 bg-white p-7">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-3 select-none font-heading text-7xl font-black leading-none text-blue-deep/5"
                  >
                    {s.n}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-bg font-heading text-lg font-black text-red-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.faqTitle}
          </h2>
          <div className="frame-card mt-8 px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final navy */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-3xl bg-blue-deep px-6 py-12 text-center text-sky-bg shadow-2xl shadow-blue-deep/20 sm:px-10">
            <div
              aria-hidden
              className="cross-pattern pointer-events-none absolute inset-0 -z-10 text-white/5"
            />
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {c.finalTitle}
            </h2>
            <p className="mt-3 text-sky-bg/80">{c.finalBody}</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <Link
                href="/services"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                {loc === "en" ? "View services" : "Ver servicios"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
