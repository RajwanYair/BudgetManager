import { describe, it, expect, beforeEach, vi } from 'vitest';

let currencyService: typeof import('../../../src/services/currency.js');

describe('currency service', () => {
    beforeEach(async () => {
        vi.stubGlobal('localStorage', (() => {
            const m = new Map<string, string>();
            return {
                getItem: (k: string) => m.get(k) ?? null,
                setItem: (k: string, v: string) => m.set(k, v),
                removeItem: (k: string) => m.delete(k),
                clear: () => m.clear(),
                get length() { return m.size; },
                key: () => null,
            };
        })());
        vi.stubGlobal('fetch', vi.fn());
        vi.resetModules();
        currencyService = await import('../../../src/services/currency.js');
    });

    it('exports SUPPORTED_CURRENCIES with at least 5 entries', () => {
        expect(currencyService.SUPPORTED_CURRENCIES.length).toBeGreaterThanOrEqual(5);
        expect(currencyService.SUPPORTED_CURRENCIES).toContain('ILS');
        expect(currencyService.SUPPORTED_CURRENCIES).toContain('USD');
        expect(currencyService.SUPPORTED_CURRENCIES).toContain('EUR');
    });

    it('exports CURRENCY_NAMES with he/en labels', () => {
        expect(currencyService.CURRENCY_NAMES.ILS.he).toBeTruthy();
        expect(currencyService.CURRENCY_NAMES.ILS.en).toBeTruthy();
        expect(currencyService.CURRENCY_NAMES.USD.he).toBeTruthy();
    });

    it('convert returns same amount for same currency', () => {
        expect(currencyService.convert(100, 'ILS', 'ILS')).toBe(100);
    });

    it('getRate returns 1 for same currency', () => {
        expect(currencyService.getRate('USD', 'USD')).toBe(1);
    });

    it('getRate returns null when no rate available', () => {
        expect(currencyService.getRate('USD', 'EUR')).toBeNull();
    });

    it('isRatesFresh returns false initially', () => {
        expect(currencyService.isRatesFresh()).toBe(false);
    });

    it('fetchRates handles API success', async () => {
        const mockResponse = {
            ok: true,
            json: async () => ({
                ils: { ils: 1, usd: 0.27, eur: 0.25 },
            }),
        };
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);
        const rates = await currencyService.fetchRates('ILS');
        expect(rates.base).toBe('ILS');
        expect(rates.rates.USD).toBe(0.27);
        expect(rates.rates.EUR).toBe(0.25);
        expect(currencyService.isRatesFresh()).toBe(true);
    });

    it('fetchRates handles API failure gracefully', async () => {
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Network'));
        const rates = await currencyService.fetchRates('ILS');
        expect(rates.base).toBe('ILS');
    });

    it('fetchRates handles non-OK response', async () => {
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
            ok: false, status: 500,
        });
        const rates = await currencyService.fetchRates('ILS');
        expect(rates.base).toBe('ILS');
    });

    it('convert works after fetchRates', async () => {
        const mockResponse = {
            ok: true,
            json: async () => ({
                ils: { ils: 1, usd: 0.27, eur: 0.25 },
            }),
        };
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);
        await currencyService.fetchRates('ILS');
        const result = currencyService.convert(100, 'ILS', 'USD');
        expect(result).toBeCloseTo(27, 0);
    });

    it('initExchangeRates loads cache and fetches if stale', async () => {
        const mockResponse = {
            ok: true,
            json: async () => ({
                ils: { ils: 1, usd: 0.27, eur: 0.25, gbp: 0.22 },
            }),
        };
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);
        const rates = await currencyService.initExchangeRates('ILS');
        expect(rates.base).toBe('ILS');
        expect(globalThis.fetch).toHaveBeenCalled();
    });

    it('getRates returns snapshot', async () => {
        const mockResponse = {
            ok: true,
            json: async () => ({
                usd: { usd: 1, ils: 3.7, eur: 0.92 },
            }),
        };
        (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);
        await currencyService.fetchRates('USD');
        const snap = currencyService.getRates();
        expect(snap.base).toBe('USD');
        expect(snap.rates.ILS).toBe(3.7);
    });
});
