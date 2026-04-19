/**
 * Currency exchange rate service.
 * Fetches rates from a public free API, caches in localStorage.
 * Supports ILS, USD, EUR, GBP, JPY, CAD, AUD, CHF, CNY, TRY.
 */

import type { CurrencyCode } from '../types/currency.js';
export type { CurrencyCode };

export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
    'ILS', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'TRY',
] as const;

export const CURRENCY_NAMES: Record<CurrencyCode, { he: string; en: string }> = {
    ILS: { he: '₪ שקל', en: '₪ Shekel' },
    USD: { he: '$ דולר', en: '$ Dollar' },
    EUR: { he: '€ אירו', en: '€ Euro' },
    GBP: { he: '£ ליש״ט', en: '£ Pound' },
    JPY: { he: '¥ ין', en: '¥ Yen' },
    CAD: { he: 'C$ דולר קנדי', en: 'C$ Canadian Dollar' },
    AUD: { he: 'A$ דולר אוסטרלי', en: 'A$ Australian Dollar' },
    CHF: { he: 'CHF פרנק', en: 'CHF Franc' },
    CNY: { he: '¥ יואן', en: '¥ Yuan' },
    TRY: { he: '₺ לירה', en: '₺ Lira' },
};

export interface ExchangeRates {
    base: CurrencyCode;
    rates: Partial<Record<CurrencyCode, number>>;
    updatedAt: number; // timestamp ms
}

const CACHE_KEY = 'bm_exchange_rates';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const API_BASE = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies';

let _rates: ExchangeRates = { base: 'ILS', rates: { ILS: 1 }, updatedAt: 0 };

/** Initialize exchange rates — load cache then refresh if stale */
export async function initExchangeRates(base: CurrencyCode = 'ILS'): Promise<ExchangeRates> {
    _loadCache();
    if (_rates.base !== base || Date.now() - _rates.updatedAt > CACHE_TTL_MS) {
        await fetchRates(base);
    }
    return { ..._rates };
}

/** Fetch fresh rates from the free API */
export async function fetchRates(base: CurrencyCode = 'ILS'): Promise<ExchangeRates> {
    try {
        const code = base.toLowerCase();
        const res = await fetch(`${API_BASE}/${code}.json`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as Record<string, Record<string, number>>;
        const rawRates = data[code];
        if (!rawRates) throw new Error('Invalid response');

        const rates: Partial<Record<CurrencyCode, number>> = {};
        for (const cur of SUPPORTED_CURRENCIES) {
            const k = cur.toLowerCase();
            if (rawRates[k] !== undefined) {
                rates[cur] = rawRates[k];
            }
        }
        rates[base] = 1;

        _rates = { base, rates, updatedAt: Date.now() };
        _saveCache();
    } catch {
        // Offline or API error — keep cached rates
    }
    return { ..._rates };
}

/** Convert an amount from one currency to another */
export function convert(amount: number, from: CurrencyCode, to: CurrencyCode): number {
    if (from === to) return amount;
    const fromRate = _rates.rates[from];
    const toRate = _rates.rates[to];
    if (!fromRate || !toRate) return amount; // no rate available
    // Convert: amount in base = amount / fromRate, then amount in target = base * toRate
    return (amount / fromRate) * toRate;
}

/** Get the rate between two currencies */
export function getRate(from: CurrencyCode, to: CurrencyCode): number | null {
    if (from === to) return 1;
    const fromRate = _rates.rates[from];
    const toRate = _rates.rates[to];
    if (!fromRate || !toRate) return null;
    return toRate / fromRate;
}

/** Get all cached rates */
export function getRates(): ExchangeRates {
    return { ..._rates };
}

/** Check if rates are fresh (within TTL) */
export function isRatesFresh(): boolean {
    return Date.now() - _rates.updatedAt < CACHE_TTL_MS;
}

function _loadCache(): void {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
            _rates = JSON.parse(raw) as ExchangeRates;
        }
    } catch { /* corrupt cache */ }
}

function _saveCache(): void {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(_rates));
    } catch { /* quota */ }
}
