import { GetStaticPropsContext, GetServerSidePropsContext } from "next";

export const locales = ["en", "ko", "ja", "zh-CN", "zh-TW", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  es: "Español",
};

export const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  ko: "🇰🇷",
  ja: "🇯🇵",
  "zh-CN": "🇨🇳",
  "zh-TW": "🇹🇼",
  es: "🇪🇸",
};

/**
 * Load messages for a given locale
 * Use this in getStaticProps or getServerSideProps
 */
export async function getMessages(locale: string | undefined) {
  const resolvedLocale = locale && locales.includes(locale as Locale) ? locale : defaultLocale;

  try {
    return (await import(`../../messages/${resolvedLocale}.json`)).default;
  } catch {
    // Fallback to English if locale file not found
    return (await import(`../../messages/en.json`)).default;
  }
}

/**
 * Helper to get i18n props for getStaticProps
 */
export async function getI18nProps(context: GetStaticPropsContext) {
  const messages = await getMessages(context.locale);
  return {
    messages,
  };
}

/**
 * Helper to get i18n props for getServerSideProps
 */
export async function getI18nServerProps(context: GetServerSidePropsContext) {
  const messages = await getMessages(context.locale);
  return {
    messages,
  };
}

/**
 * Check if a locale is valid
 */
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
