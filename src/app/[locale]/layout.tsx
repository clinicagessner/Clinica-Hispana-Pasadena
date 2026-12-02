import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { MetaPixel } from "@/components/tracking/meta-pixel";
import { MetaPixelSPATracker } from "@/components/tracking/meta-pixel-spa-tracker";
import { GoogleTags } from "@/components/tracking/google-tags";
import { CallRail } from "@/components/tracking/callrail";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { SITE_CONFIG } from "@/lib/constants";
import type { Locale } from "@/types";
import { ConversionEvents } from "@/components/tracking/conversion-events";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const description = isEn
    ? SITE_CONFIG.descriptionEn
    : SITE_CONFIG.description;
  const tagline = isEn ? SITE_CONFIG.taglineEn : SITE_CONFIG.tagline;

  return {
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    title: {
      default: `${SITE_CONFIG.name} · ${tagline}`,
      template: "%s",
    },
    description,
    applicationName: SITE_CONFIG.name,
    authors: [{ name: SITE_CONFIG.name }],
    // Reclamo del sitio en Pinterest (no quitar).
    other: {
      "p:domain_verify": "312fbb5d77fd56ac47c891ef382a14e1",
    },
    // Search Console verificado por DNS (propiedad de Dominio). Este meta tag
    // es solo un método alternativo opcional; se activa si se define la env.
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      locale: isEn ? "en_US" : "es_US",
      title: `${SITE_CONFIG.name} · ${tagline}`,
      description,
      images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_CONFIG.name} · ${tagline}`,
      description,
      images: [SITE_CONFIG.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale as Locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Marca html.js antes del primer pintado: .reveal solo oculta
            contenido cuando hay JS (ver globals.css). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        {/* Meta Pixel: script crudo, antes de la hidratación */}
        <MetaPixel />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MetaPixelSPATracker />
          {children}
        </NextIntlClientProvider>
        <GoogleTags />
        <CallRail />
        <ConversionEvents />
      </body>
    </html>
  );
}
