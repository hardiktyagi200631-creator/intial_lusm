export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'it'
  | 'ru'
  | 'zh-cn'
  | 'zh-tw'
  | 'ja'
  | 'ko'
  | 'ar'
  | 'hi'
  | 'tr'
  | 'nl'
  | 'pl';

export interface LanguageConfig {
  code: LangCode;
  hreflang: string;
  htmlLang: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  prefix: string;
  fontHref?: string;
  fontFamily?: string;
}

export const LANGUAGES: LanguageConfig[] = [
  {
    code: 'en',
    hreflang: 'en',
    htmlLang: 'en',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
    prefix: '',
  },
  {
    code: 'es',
    hreflang: 'es',
    htmlLang: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
    prefix: '/es',
  },
  {
    code: 'fr',
    hreflang: 'fr',
    htmlLang: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
    prefix: '/fr',
  },
  {
    code: 'de',
    hreflang: 'de',
    htmlLang: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    dir: 'ltr',
    prefix: '/de',
  },
  {
    code: 'pt',
    hreflang: 'pt',
    htmlLang: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    dir: 'ltr',
    prefix: '/pt',
  },
  {
    code: 'it',
    hreflang: 'it',
    htmlLang: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    dir: 'ltr',
    prefix: '/it',
  },
  {
    code: 'ru',
    hreflang: 'ru',
    htmlLang: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    dir: 'ltr',
    prefix: '/ru',
  },
  {
    code: 'zh-cn',
    hreflang: 'zh-Hans',
    htmlLang: 'zh-CN',
    nativeName: '简体中文',
    englishName: 'Chinese (Simplified)',
    dir: 'ltr',
    prefix: '/zh-cn',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
    fontFamily: '"Noto Sans SC", "Inter", system-ui, sans-serif',
  },
  {
    code: 'zh-tw',
    hreflang: 'zh-Hant',
    htmlLang: 'zh-TW',
    nativeName: '繁體中文',
    englishName: 'Chinese (Traditional)',
    dir: 'ltr',
    prefix: '/zh-tw',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&display=swap',
    fontFamily: '"Noto Sans TC", "Inter", system-ui, sans-serif',
  },
  {
    code: 'ja',
    hreflang: 'ja',
    htmlLang: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    dir: 'ltr',
    prefix: '/ja',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap',
    fontFamily: '"Noto Sans JP", "Inter", system-ui, sans-serif',
  },
  {
    code: 'ko',
    hreflang: 'ko',
    htmlLang: 'ko',
    nativeName: '한국어',
    englishName: 'Korean',
    dir: 'ltr',
    prefix: '/ko',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap',
    fontFamily: '"Noto Sans KR", "Inter", system-ui, sans-serif',
  },
  {
    code: 'ar',
    hreflang: 'ar',
    htmlLang: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
    prefix: '/ar',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap',
    fontFamily: '"Noto Sans Arabic", "Inter", system-ui, sans-serif',
  },
  {
    code: 'hi',
    hreflang: 'hi',
    htmlLang: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dir: 'ltr',
    prefix: '/hi',
    fontHref: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap',
    fontFamily: '"Noto Sans Devanagari", "Inter", system-ui, sans-serif',
  },
  {
    code: 'tr',
    hreflang: 'tr',
    htmlLang: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dir: 'ltr',
    prefix: '/tr',
  },
  {
    code: 'nl',
    hreflang: 'nl',
    htmlLang: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    dir: 'ltr',
    prefix: '/nl',
  },
  {
    code: 'pl',
    hreflang: 'pl',
    htmlLang: 'pl',
    nativeName: 'Polski',
    englishName: 'Polish',
    dir: 'ltr',
    prefix: '/pl',
  },
];

export const NON_DEFAULT_LANGUAGES = LANGUAGES.filter((l) => l.code !== 'en');

export const LANGUAGE_MAP: Record<LangCode, LanguageConfig> = Object.fromEntries(
  LANGUAGES.map((l) => [l.code, l]),
) as Record<LangCode, LanguageConfig>;

export function getLanguageConfig(code?: string): LanguageConfig {
  if (code && code in LANGUAGE_MAP) {
    return LANGUAGE_MAP[code as LangCode];
  }
  return LANGUAGE_MAP.en;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const lang of NON_DEFAULT_LANGUAGES) {
    if (normalized === lang.prefix || normalized === `${lang.prefix}/`) {
      return '/';
    }
    if (normalized.startsWith(`${lang.prefix}/`)) {
      return normalized.slice(lang.prefix.length) || '/';
    }
  }
  return normalized;
}

export function localizePath(path: string, lang: LangCode): string {
  const clean = stripLocalePrefix(path);
  const cfg = getLanguageConfig(lang);
  if (!cfg.prefix) return clean;
  return clean === '/' ? `${cfg.prefix}/` : `${cfg.prefix}${clean}`;
}

export function getAlternateLinks(basePath: string, siteUrl: string) {
  const clean = stripLocalePrefix(basePath);
  const base = siteUrl.replace(/\/$/, '');
  return LANGUAGES.map((l) => ({
    code: l.code,
    hreflang: l.hreflang,
    href: `${base}${localizePath(clean, l.code)}`,
  }));
}
