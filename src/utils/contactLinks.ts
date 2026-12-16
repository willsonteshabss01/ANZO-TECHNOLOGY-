import { BRAND_INFO } from '@/src/assets/brand';
import { Language } from '@/src/translations';

export function getMailtoLink(subject?: string): string {
  return getDirectMailtoLink(BRAND_INFO.email, subject);
}

export function getTelLink(): string {
  return getDirectTelLink(BRAND_INFO.phoneHref);
}

export function getWhatsAppLink(prefillText?: string): string {
  const base = `https://wa.me/${BRAND_INFO.whatsappDigits}`;
  if (!prefillText) return base;
  return `${base}?text=${encodeURIComponent(prefillText)}`;
}

export function getOfficeWhatsAppLink(language: Language, customMessage?: string): string {
  const defaultMessage =
    language === 'sw'
      ? 'Habari ANZO TECHNOLOGIES, nahitaji maelezo kuhusu huduma zenu.'
      : 'Hello ANZO TECHNOLOGIES, I would like to inquire about your services.';
  return getWhatsAppLink(customMessage ?? defaultMessage);
}

export function getDirectMailtoLink(email: string, subject?: string): string {
  const cleanEmail = email.trim();
  const base = `mailto:${cleanEmail}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(subject)}`;
}

export function getDirectTelLink(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function getDirectWhatsAppLink(phone: string, prefillText?: string): string | null {
  let digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('0') && digits.length >= 9) {
    digits = `255${digits.slice(1)}`;
  }
  const base = `https://wa.me/${digits}`;
  if (!prefillText) return base;
  return `${base}?text=${encodeURIComponent(prefillText)}`;
}
