import { en } from './en';
import { sw } from './sw';
import { Language, TranslationSchema } from './types';

export const translations: Record<Language, TranslationSchema> = {
  en,
  sw,
};

export * from './types';
