import type { Locale } from "@/i18n/config";

export type { Locale };

export type ServiceCategory =
  | "medicina-general"
  | "salud-mujer"
  | "examenes"
  | "laboratorio"
  | "tratamientos";

/**
 * Servicio médico. Campos bilingües: el español es la base y cada campo
 * tiene su variante `*En`. La localización se resuelve con
 * `getLocalizedService` (fallback a español si falta el inglés).
 */
export interface Service {
  slug: string;
  order: number;
  category: ServiceCategory;
  /** Nombre de icono de lucide-react (PascalCase). */
  icon: string;
  highlighted?: boolean;
  /** YYYY-MM-DD del último cambio de copy. Si falta, aplica SERVICES_LAST_MODIFIED. */
  dateModified?: string;

  // Español (base)
  title: string;
  /** <title> SEO si debe ser distinto del H1 (title). */
  seoTitle?: string;
  seoTitleEn?: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;

  // Inglés
  titleEn: string;
  shortDescriptionEn: string;
  descriptionEn: string;
  keywordsEn: string[];
  featuresEn: string[];
  longDescriptionEn: string;
}

/** Servicio ya resuelto a un locale concreto. */
export interface LocalizedService {
  slug: string;
  order: number;
  category: ServiceCategory;
  icon: string;
  highlighted: boolean;
  title: string;
  seoTitle?: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;
}

/** DTO ligero para tarjetas (sin longDescription, seguro de serializar al cliente). */
export interface ServiceCardData {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  category: ServiceCategory;
  categoryLabel: string;
  /** Path de la foto de fondo (solo si el servicio ya tiene imagen). */
  image?: string;
}

/** Promoción / oferta de la clínica. Español base + variantes *En.
 *  El flyer vive en /public/images/promotions/<slug>.webp (4:5). El precio
 *  está incrustado en la imagen; en datos se usa solo como dato de texto. */
export interface Promotion {
  /** Descriptivo: = nombre del archivo .webp y ancla de deep-link. */
  slug: string;
  /** Path del flyer en /public/images/promotions/<slug>.webp */
  image: string;
  /** Precio mostrado como dato (ej. "$69"); null si el flyer no lo muestra. */
  price: string | null;
  order: number;
  // Español (base)
  title: string;
  blurb: string;
  includes: string[];
  alt: string;
  // Inglés
  titleEn: string;
  blurbEn: string;
  includesEn: string[];
  altEn: string;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
}

/** DTO ligero de promoción ya localizado (seguro de serializar al cliente). */
export interface PromotionCardData {
  slug: string;
  image: string;
  price: string | null;
  title: string;
  blurb: string;
  includes: string[];
  alt: string;
  /** Botón de WhatsApp del diálogo (null si la promo no lo lleva). */
  whatsapp: { url: string; label: string } | null;
}

export interface ServiceFaq {
  question: string;
  answer: string;
  questionEn: string;
  answerEn: string;
}

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface Testimonial {
  author: string;
  rating: number;
  text: string;
  textEn: string;
  relativeTime?: string;
}

export interface BlogFrontmatter {
  title: string;
  /** Título para <title> y OG cuando el H1 pasa de 60 caracteres. */
  metaTitle?: string;
  /** Slugs de servicios enlazados al pie del post ("Servicios relacionados"). */
  relatedServices?: string[];
  description: string;
  date: string;
  /** YYYY-MM-DD del último cambio de contenido; si falta, se usa `date`. */
  dateModified?: string;
  author: string;
  category: string;
  cover: string;
  coverAlt: string;
  keywords?: string[];
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
  readingMinutes: number;
  /** true si ya existe la imagen de portada en /images/blog/<slug>.webp */
  hasCover: boolean;
}

export interface NavLink {
  key: string;
  href: string;
}
