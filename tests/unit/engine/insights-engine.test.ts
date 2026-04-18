import { describe, it, expect } from 'vitest';
import {
    dailyAverage,
    spendingByCategory,
    topCategories,
    monthlyBalance,
    dailyTrend,
    forecastMonthlySpend,
    dailyInsight,
} from '../../../src/engine/insights-engine.js';
import type { Transaction } from '../../../src/types/budget.js';

function tx(overrides: Partial<Transaction> = {}): Transaction {
    const now = new Date().toISOString().slice(0, 10);
    return { id: 't1', date: now, amount: 100, type: 'expense', category: 'food', note: '', tags: [], recurring: false, ...overrides };
}

describe('insights-engine', () => {
    it('dailyAverage calculates correctly', () => {
        const avg = dailyAverage([tx({ amount: 100 }), tx({ amount: 200 })]);
        // total = 300, divided by day of month
        expect(avg).toBeGreaterThan(0);
        expect(avg).toBeLessThanOrEqual(300);
    });

    it('dailyAverage returns 0 for no expenses', () => {
        expect(dailyAverage([])).toBe(0);
        expect(dailyAverage([tx({ type: 'income' })])).toBe(0);
    });

    it('spendingByCategory groups correctly', () => {
        const map = spendingByCategory([
            tx({ category: 'food', amount: 100 }),
            tx({ category: 'food', amount: 50 }),
            tx({ category: 'transport', amount: 30 }),
        ]);
        expect(map.get('food')).toBe(150);
        expect(map.get('transport')).toBe(30);
    });

    it('spendingByCategory ignores income', () => {
        const map = spendingByCategory([tx({ type: 'income', category: 'food', amount: 1000 })]);
        expect(map.size).toBe(0);
    });

    it('topCategories returns sorted top N', () => {
        const top = topCategories([
            tx({ category: 'food', amount: 200 }),
            tx({ category: 'transport', amount: 300 }),
            tx({ category: 'entertainment', amount: 100 }),
        ], 2);
        expect(top).toHaveLength(2);
        expect(top[0]!.category).toBe('transport');
        expect(top[1]!.category).toBe('food');
    });

    it('monthlyBalance calculates income, expense, net', () => {
        const balance = monthlyBalance([
            tx({ type: 'income', amount: 5000 }),
            tx({ type: 'expense', amount: 2000 }),
            tx({ type: 'expense', amount: 1000 }),
        ]);
        expect(balance.income).toBe(5000);
        expect(balance.expense).toBe(3000);
        expect(balance.net).toBe(2000);
    });

    it('dailyTrend returns 7 entries', () => {
        const trend = dailyTrend([], 7);
        expect(trend).toHaveLength(7);
        expect(trend[0]!.amount).toBe(0);
    });

    it('dailyTrend includes today spending', () => {
        const trend = dailyTrend([tx({ amount: 50 })], 7);
        const todayEntry = trend[trend.length - 1]!;
        expect(todayEntry.amount).toBe(50);
    });

    it('forecastMonthlySpend is based on daily average', () => {
        const forecast = forecastMonthlySpend([tx({ amount: 100 })]);
        // Should be avg * days in month
        expect(forecast).toBeGreaterThan(0);
    });

    it('dailyInsight returns message for empty array', () => {
        const insight = dailyInsight([]);
        expect(insight).toContain('התחל');
    });

    it('dailyInsight returns positive message when net > 0', () => {
        const insight = dailyInsight([
            tx({ type: 'income', amount: 5000 }),
            tx({ type: 'expense', amount: 1000 }),
        ]);
        expect(insight).toContain('חסכת');
    });
});
