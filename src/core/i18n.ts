import { STORAGE_KEYS } from './constants.js';

type Locale = 'he' | 'en';

let _locale: Locale = 'he';
let _strings: Record<string, string> = {};

/** Load Hebrew strings eagerly, English on demand */
export async function initI18n(): Promise<void> {
    const stored = localStorage.getItem(STORAGE_KEYS.LOCALE) as Locale | null;
    _locale = stored ?? 'he';
    await loadLocale(_locale);
    applyI18n();
}

/** Load a locale's string file */
async function loadLocale(locale: Locale): Promise<void> {
    try {
        const mod = await import(`../i18n/${locale}.json`);
        _strings = mod.default as Record<string, string>;
    } catch {
        _strings = {};
    }
}

/** Translate a key */
export function t(key: string): string {
    return _strings[key] ?? key;
}

/** Get current locale */
export function getLocale(): Locale {
    return _locale;
}

/** Switch locale */
export async function setLocale(locale: Locale): Promise<void> {
    _locale = locale;
    localStorage.setItem(STORAGE_KEYS.LOCALE, locale);
    await loadLocale(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'he' ? 'rtl' : 'ltr';
    applyI18n();
}

/** Apply translations to all data-i18n elements */
function applyI18n(): void {
    const elements = document.querySelectorAll<HTMLElement>('[data-i18n]');
    for (const el of elements) {
        const key = el.dataset['i18n'];
        if (key && _strings[key]) {
            el.textContent = _strings[key]!;
        }
    }
}
