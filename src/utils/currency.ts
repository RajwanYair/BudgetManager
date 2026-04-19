import type { CurrencyCode } from '../types/currency.js';

const SYMBOLS: Record<CurrencyCode, string> = {
    ILS: '₪',
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CAD: 'C$',
    AUD: 'A$',
    CHF: 'CHF',
    CNY: '¥',
    TRY: '₺',
};

const LOCALES: Record<CurrencyCode, string> = {
    ILS: 'he-IL',
    USD: 'en-US',
    EUR: 'de-DE',
    GBP: 'en-GB',
    JPY: 'ja-JP',
    CAD: 'en-CA',
    AUD: 'en-AU',
    CHF: 'de-CH',
    CNY: 'zh-CN',
    TRY: 'tr-TR',
};

/** Format a number as currency */
export function formatCurrency(amount: number, currency: CurrencyCode = 'ILS'): string {
    return new Intl.NumberFormat(LOCALES[currency] ?? 'he-IL', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: currency === 'JPY' ? 0 : 2,
    }).format(amount);
}

/** Get the currency symbol */
export function currencySymbol(currency: CurrencyCode = 'ILS'): string {
    return SYMBOLS[currency] ?? currency;
}

export type { CurrencyCode };
