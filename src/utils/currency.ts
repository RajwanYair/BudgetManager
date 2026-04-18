type CurrencyCode = 'ILS' | 'USD' | 'EUR';

const SYMBOLS: Record<CurrencyCode, string> = {
    ILS: '₪',
    USD: '$',
    EUR: '€',
};

const LOCALES: Record<CurrencyCode, string> = {
    ILS: 'he-IL',
    USD: 'en-US',
    EUR: 'de-DE',
};

/** Format a number as currency */
export function formatCurrency(amount: number, currency: CurrencyCode = 'ILS'): string {
    return new Intl.NumberFormat(LOCALES[currency], {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(amount);
}

/** Get the currency symbol */
export function currencySymbol(currency: CurrencyCode = 'ILS'): string {
    return SYMBOLS[currency];
}
