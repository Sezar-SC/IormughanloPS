export const LANGS = ['en', 'az', 'ka', 'ru', 'tr'];
export const DEFAULT_LANG = 'en';

const dictionaries = {};

async function fetchLocale(lang) {
  if (dictionaries[lang]) return;
  try {
    const res = await fetch(`locales/${lang}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    dictionaries[lang] = await res.json();
  } catch (err) {
    console.error(`Could not load locale ${lang}`, err);
    dictionaries[lang] = {};
  }
}

// English is always loaded as the fallback language.
export async function loadLocale(lang) {
  await Promise.all([fetchLocale(DEFAULT_LANG), fetchLocale(lang)]);
}

// Interface text: selected language -> English -> the key itself.
export function t(key, lang) {
  return dictionaries[lang]?.[key] ?? dictionaries[DEFAULT_LANG]?.[key] ?? key;
}

// Content field like { en, az, ka, ru, tr }: selected -> English -> any available.
export function pick(field, lang) {
  if (!field) return '';
  return field[lang] || field[DEFAULT_LANG] || Object.values(field)[0] || '';
}
