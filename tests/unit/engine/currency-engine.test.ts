import { describe, it, expect, vi } from 'vitest';

// Mock the currency service
vi.mock('../../../src/services/currency.js', () => {
    const rates: Record<string, number> = {
        ILS: 1, USD: 0.27, EUR: 0.25, GBP: 0.22, JPY: 40.5,
    };
    return {
        convert: (amount: number, from: string, to: string) => {
            const fromRate = rates[from] ?? 1;
            const toRate = rates[to] ?? 1;
            return (amount / fromRate) * toRate;
        },
        getRate: (from: string, to: string) => {
            const fromRate = rates[from];
            const toRate = rates[to];
            if (!fromRate || !toRate) return null;
            return toRate / fromRate;
        },
        SUPPORTED_CURRENCIES: ['ILS', 'USD', 'EUR', 'GBP', 'JPY'],
    };
});

import {
    convertAmount,
    sumInCurrency,
    totalIncomeInCurrency,
    totalExpensesInCurrency,
    balanceInCurrency,
    budgetSpentInCurrency,
    formatRate,
    crossRates,
} from '../../../src/engine/currency-engine.js';
import type { Transaction, Budget } from '../../../src/types/budget.js';

function tx(overrides: Partial<Transaction> = {}): Transaction {
    return {
        id: '1', date: '2026-01-01', amount: 100, type: 'expense',
        category: 'food', note: '', tags: [], recurring: false,
        currency: 'ILS', ...overrides,
    };
}

describe('currency-engine', () => {
    it('converts ILS to USD', () => {
        const result = convertAmount(100, 'ILS', 'USD');
        expect(result).toBeCloseTo(27, 0);
    });

    it('same currency returns same amount', () => {
        expect(convertAmount(50, 'USD', 'USD')).toBe(50);
    });

    it('sums mixed-currency transactions', () => {
        const txs = [
            tx({ amount: 100, currency: 'ILS' }),
            tx({ amount: 10, currency: 'USD' }),
        ];
        const sum = sumInCurrency(txs, 'ILS');
        expect(sum).toBeCloseTo(137.04, 0);
    });

    it('totalIncomeInCurrency filters income only', () => {
        const txs = [
            tx({ amount: 100, currency: 'ILS', type: 'income' }),
            tx({ amount: 50, currency: 'ILS', type: 'expense' }),
        ];
        expect(totalIncomeInCurrency(txs, 'ILS')).toBe(100);
    });

    it('totalExpensesInCurrency filters expenses only', () => {
        const txs = [
            tx({ amount: 100, currency: 'ILS', type: 'income' }),
            tx({ amount: 50, currency: 'ILS', type: 'expense' }),
        ];
        expect(totalExpensesInCurrency(txs, 'ILS')).toBe(50);
    });

    it('balanceInCurrency is income - expenses', () => {
        const txs = [
            tx({ amount: 200, currency: 'ILS', type: 'income' }),
            tx({ amount: 80, currency: 'ILS', type: 'expense' }),
        ];
        expect(balanceInCurrency(txs, 'ILS')).toBe(120);
    });

    it('budgetSpentInCurrency for a specific category', () => {
        const budget: Budget = {
            id: 'b1', category: 'food', limit: 500, period: 'monthly', rollover: false,
        };
        const txs = [
            tx({ amount: 100, category: 'food', type: 'expense', currency: 'ILS' }),
            tx({ amount: 20, category: 'food', type: 'expense', currency: 'USD' }),
            tx({ amount: 50, category: 'transport', type: 'expense', currency: 'ILS' }),
        ];
        const spent = budgetSpentInCurrency(txs, budget, 'ILS');
        expect(spent).toBeCloseTo(174.07, 0);
    });

    it('formatRate returns formatted string', () => {
        const r = formatRate('USD', 'ILS');
        expect(r).toMatch(/^1 USD = \d+\.\d+ ILS$/);
    });

    it('formatRate returns null for unknown currency', () => {
        expect(formatRate('USD', 'ZZZ' as 'ILS')).toBeNull();
    });

    it('crossRates returns map of rates', () => {
        const rates = crossRates('ILS', ['USD', 'EUR']);
        expect(rates.size).toBe(2);
        expect(rates.get('USD')).toBeCloseTo(0.27, 1);
    });

    it('handles transactions without currency field (defaults ILS)', () => {
        const txs = [
            { id: '1', date: '2026-01-01', amount: 100, type: 'expense' as const,
              category: 'food', note: '', tags: [], recurring: false } as Transaction,
        ];
        expect(sumInCurrency(txs, 'ILS')).toBe(100);
    });
});
