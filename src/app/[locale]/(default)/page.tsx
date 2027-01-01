import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { AboutClinic } from "@/components/sections/about-clinic";
import { Promotions } from "@/components/sections/promotions";
import { Services } from "@/components/sections/services";
import { Gynecology } from "@/components/sections/gynecology";
import { MensHealth } from "@/components/sections/mens-health";
import { Testimonials } from "@/components/sections/testimonials";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Faq } from "@/components/sections/faq";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { ScrollSpyUrl } from "@/components/shared/scroll-spy-url";
import { JsonLdMedicalClinic } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/constants";
import { buildAlternates } from "@/lib/seo";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  // Solo para la portada: SITE_CONFIG.description también alimenta el JSON-LD,
  // llms.txt, el manifest y las etiquetas sociales de otras páginas.
  const description = isEn
    ? "Hispanic clinic in Pasadena, TX (1101 Spencer Hwy): primary care, blood tests, gynecology and immigration exams (paused). Walk-ins, 7 days 9 AM to 9 PM."
    : "Clínica hispana en Pasadena, TX (1101 Spencer Hwy): médico primario, análisis de sangre, ginecología e inmigración (en pausa). Sin cita, 7 días, 9 AM a 9 PM.";
  // Next no combina openGraph ni twitter con los del layout: van completos.
  const socialTitle = `${SITE_CONFIG.name} · ${isEn ? SITE_CONFIG.taglineEn : SITE_CONFIG.tagline}`;
  return {
    title: isEn
      ? "Clínica Hispana Nueva Salud Pasadena, TX - Care in Spanish"
      : "Clínica Hispana Nueva Salud Pasadena, TX · En Español",
    description,
    alternates: buildAlternates("/", locale as Locale),
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      locale: isEn ? "en_US" : "es_US",
      title: socialTitle,
      description,
      images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [SITE_CONFIG.ogImage],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <>
      {/* MedicalClinic completo (rating en vivo, reseñas, 29 servicios): solo aquí */}
      <JsonLdMedicalClinic locale={locale as Locale} />
      <ScrollSpyUrl />
      <Hero />
      <AboutClinic />
      <Promotions />
      <Services />
      <Gynecology />
      <MensHealth />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <Location />
      <Contact />
    </>
  );
}
