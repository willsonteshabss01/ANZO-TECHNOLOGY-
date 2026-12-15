import { BRAND_INFO } from '@/src/assets/brand';

export function getMailtoLink(subject?: string): string {
  const base = `mailto:${BRAND_INFO.email}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(subject)}`;
}

export function getTelLink(): string {
  return `tel:${BRAND_INFO.phoneHref}`;
}

export function getWhatsAppLink(prefillText?: string): string {
  const base = `https://wa.me/${BRAND_INFO.whatsappDigits}`;
  if (!prefillText) return base;
  return `${base}?text=${encodeURIComponent(prefillText)}`;
}
