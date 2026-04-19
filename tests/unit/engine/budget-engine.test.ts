import { describe, it, expect } from 'vitest';
import { calcBudgetStatus, calcAllBudgets, totalBudgetLimit, totalBudgetSpent, suggest503020 } from '../../../src/engine/budget-engine.js';
import type { Budget, Transaction } from '../../../src/types/budget.js';

function tx(overrides: Partial<Transaction> = {}): Transaction {
    const now = new Date().toISOString().slice(0, 10);
    return { id: 't1', date: now, amount: 100, type: 'expense', category: 'food', note: '', tags: [], recurring: false, currency: 'ILS', ...overrides };
}

function budget(overrides: Partial<Budget> = {}): Budget {
    return { id: 'b1', category: 'food', limit: 500, period: 'monthly', rollover: false, ...overrides };
}

describe('budget-engine', () => {
    it('calculates spent and remaining', () => {
        const s = calcBudgetStatus(budget(), [tx({ amount: 200 }), tx({ amount: 150 })]);
        expect(s.spent).toBe(350);
        expect(s.remaining).toBe(150);
        expect(s.percentage).toBe(70);
        expect(s.isOver).toBe(false);
        expect(s.isWarning).toBe(false);
    });

    it('detects over-budget', () => {
        const s = calcBudgetStatus(budget({ limit: 100 }), [tx({ amount: 150 })]);
        expect(s.isOver).toBe(true);
        expect(s.remaining).toBe(0);
    });

    it('detects warning at 80%', () => {
        const s = calcBudgetStatus(budget({ limit: 100 }), [tx({ amount: 85 })]);
        expect(s.isWarning).toBe(true);
        expect(s.isOver).toBe(false);
    });

    it('ignores income transactions', () => {
        const s = calcBudgetStatus(budget(), [tx({ type: 'income', amount: 1000 })]);
        expect(s.spent).toBe(0);
    });

    it('ignores other categories', () => {
        const s = calcBudgetStatus(budget({ category: 'food' }), [tx({ category: 'entertainment', amount: 300 })]);
        expect(s.spent).toBe(0);
    });

    it('calcAllBudgets returns statuses for all budgets', () => {
        const budgets = [budget({ id: 'b1', category: 'food' }), budget({ id: 'b2', category: 'transport' })];
        const txs = [tx({ category: 'food', amount: 100 })];
        const statuses = calcAllBudgets(budgets, txs);
        expect(statuses).toHaveLength(2);
        expect(statuses[0]!.spent).toBe(100);
        expect(statuses[1]!.spent).toBe(0);
    });

    it('totalBudgetLimit sums all limits', () => {
        expect(totalBudgetLimit([budget({ limit: 500 }), budget({ limit: 300 })])).toBe(800);
    });

    it('totalBudgetSpent sums all spent', () => {
        const statuses = calcAllBudgets(
            [budget({ id: 'b1', category: 'food' }), budget({ id: 'b2', category: 'transport', limit: 200 })],
            [tx({ category: 'food', amount: 100 }), tx({ category: 'transport', amount: 50 })],
        );
        expect(totalBudgetSpent(statuses)).toBe(150);
    });

    it('suggest503020 distributes income', () => {
        const budgets = suggest503020(10000, ['food', 'rent', 'entertainment', 'clothes']);
        expect(budgets.length).toBe(4);

        const needs = budgets.filter(b => ['food', 'rent'].includes(b.category));
        const wants = budgets.filter(b => ['entertainment', 'clothes'].includes(b.category));

        // Needs: 50% / 2 categories = 2500 each
        expect(needs[0]!.limit).toBe(2500);
        // Wants: 30% / 2 categories = 1500 each
        expect(wants[0]!.limit).toBe(1500);
    });

    it('suggest503020 returns empty for zero income', () => {
        expect(suggest503020(0, ['food'])).toEqual([]);
    });

    it('ignores old transactions outside period', () => {
        const oldTx = tx({ date: '2020-01-01', amount: 999 });
        const s = calcBudgetStatus(budget(), [oldTx]);
        expect(s.spent).toBe(0);
    });
});
