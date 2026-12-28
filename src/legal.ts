import type { Locale } from './i18n';
import { privacyEn, supportEn } from './legal/en';
import { privacyZh, supportZh } from './legal/zh';
import { privacyJa, supportJa } from './legal/ja';
import { privacyZhTw, supportZhTw } from './legal/zh-tw';
import { privacyKo, supportKo } from './legal/ko';
import { privacyEs, supportEs } from './legal/es';
import { privacyFr, supportFr } from './legal/fr';
import { privacyPtBr, supportPtBr } from './legal/pt-br';
import { privacyRu, supportRu } from './legal/ru';
import { privacyTr, supportTr } from './legal/tr';
import { privacyDe, supportDe } from './legal/de';

export const privacyPaths: Record<Locale, string> = {
  en: '/privacy/',
  zh: '/zh/privacy/',
  'zh-tw': '/zh-tw/privacy/',
  ko: '/ko/privacy/',
  ja: '/ja/privacy/',
  es: '/es/privacy/',
  fr: '/fr/privacy/',
  'pt-br': '/pt-br/privacy/',
  ru: '/ru/privacy/',
  tr: '/tr/privacy/',
  de: '/de/privacy/',
};

export const supportPaths: Record<Locale, string> = {
  en: '/support/',
  zh: '/zh/support/',
  'zh-tw': '/zh-tw/support/',
  ko: '/ko/support/',
  ja: '/ja/support/',
  es: '/es/support/',
  fr: '/fr/support/',
  'pt-br': '/pt-br/support/',
  ru: '/ru/support/',
  tr: '/tr/support/',
  de: '/de/support/',
};

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface PrivacyCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  summaryTitle: string;
  summary: string[];
  sections: PolicySection[];
  contactTitle: string;
  contactBody: string;
  contactLinkLabel: string;
  helpText: string;
  helpCta: string;
}

export interface SupportFaq {
  question: string;
  answer: string;
}

export interface SupportCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  contactTitle: string;
  contactBody: string;
  contactEmail: string;
  issuesTitle: string;
  issuesBody: string;
  issuesCta: string;
  faqTitle: string;
  faq: SupportFaq[];
  resourcesTitle: string;
  links: {
    privacy: string;
    releases: string;
    repo: string;
  };
}

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  en: privacyEn,
  zh: privacyZh,
  'zh-tw': privacyZhTw,
  ko: privacyKo,
  ja: privacyJa,
  es: privacyEs,
  fr: privacyFr,
  'pt-br': privacyPtBr,
  ru: privacyRu,
  tr: privacyTr,
  de: privacyDe,
};

export const supportCopy: Record<Locale, SupportCopy> = {
  en: supportEn,
  zh: supportZh,
  'zh-tw': supportZhTw,
  ko: supportKo,
  ja: supportJa,
  es: supportEs,
  fr: supportFr,
  'pt-br': supportPtBr,
  ru: supportRu,
  tr: supportTr,
  de: supportDe,
};
