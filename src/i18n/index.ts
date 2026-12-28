import type { Dictionary } from './en';
import { en } from './en';
import { zh } from './zh';
import { ja } from './ja';
import { zhTw } from './zh-tw';
import { ko } from './ko';
import { es } from './es';
import { fr } from './fr';
import { ptBr } from './pt-br';
import { ru } from './ru';
import { tr } from './tr';
import { de } from './de';

export type { Dictionary };

export const locales = [
  'en',
  'zh',
  'zh-tw',
  'ko',
  'ja',
  'es',
  'fr',
  'pt-br',
  'ru',
  'tr',
  'de',
] as const;
export type Locale = (typeof locales)[number];

export const nonDefaultLocales = locales.filter((l): l is Exclude<Locale, 'en'> => l !== 'en');

export interface LocaleInfo {
  label: string;
  short: string;
  htmlLang: string;
  ogLocale: string;
  path: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US', path: '/' },
  zh: { label: '简体中文', short: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN', path: '/zh/' },
  'zh-tw': {
    label: '繁體中文（台灣）',
    short: '繁中',
    htmlLang: 'zh-TW',
    ogLocale: 'zh_TW',
    path: '/zh-tw/',
  },
  ko: { label: '한국어', short: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR', path: '/ko/' },
  ja: { label: '日本語', short: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP', path: '/ja/' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES', path: '/es/' },
  fr: { label: 'Français', short: 'FR', htmlLang: 'fr', ogLocale: 'fr_FR', path: '/fr/' },
  'pt-br': {
    label: 'Português (Brasil)',
    short: 'PT',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    path: '/pt-br/',
  },
  ru: { label: 'Русский', short: 'RU', htmlLang: 'ru', ogLocale: 'ru_RU', path: '/ru/' },
  tr: { label: 'Türkçe', short: 'TR', htmlLang: 'tr', ogLocale: 'tr_TR', path: '/tr/' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', ogLocale: 'de_DE', path: '/de/' },
};

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh,
  'zh-tw': zhTw,
  ko,
  ja,
  es,
  fr,
  'pt-br': ptBr,
  ru,
  tr,
  de,
};

export const t = (locale: Locale) => dictionaries[locale];

export const agents = [
  'Claude Code',
  'Codex',
  'Pi',
  'Qoder',
  'CodeBuddy',
  'Antigravity',
  'Command Code',
  'OpenCode',
  'DeepSeek Harness',
  'fx',
];
