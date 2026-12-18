import { pt, type Dictionary } from './pt';
import { en } from './en';
import { es } from './es';

export type { Dictionary };
export type Locale = 'pt' | 'en' | 'es';

export const dictionaries: Record<Locale, Dictionary> = { pt, en, es };
export const locales: Locale[] = ['pt', 'en', 'es'];
export const homePath = (locale: Locale) => (locale === 'pt' ? '/' : `/${locale}/`);
