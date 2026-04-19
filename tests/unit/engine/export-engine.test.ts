import { describe, it, expect } from 'vitest';
import {
    transactionsToCSV, budgetsToCSV, goalsToCSV,
    transactionsToJSON, filterTransactions, createFullExport, fullExportToJSON,
} from '../../../src/engine/export-engine.js';
import type { Transaction, Budget, Goal } from '../../../src/types/budget.js';

const txs: Transaction[] = [
    { id: '1', date: '2026-04-10', type: 'expense', category: 'food', amount: 50, note: 'Lunch', tags: ['work'], recurring: false, currency: 'ILS' },
    { id: '2', date: '2026-04-15', type: 'income', category: 'salary', amount: 5000, note: 'April', tags: [], recurring: true, currency: 'ILS' },
    { id: '3', date: '2026-05-01', type: 'expense', category: 'transport', amount: 200, note: 'Bus', tags: [], recurring: false, currency: 'ILS' },
];

const budgets: Budget[] = [
    { id: 'b1', category: 'food', limit: 1000, period: 'monthly', rollover: false },
];

const goals: Goal[] = [
    { id: 'g1', name: 'Laptop', targetAmount: 3000, currentAmount: 1500, deadline: '2026-12-31', icon: '💻', status: 'active' },
];

describe('export-engine', () => {
    it('transactionsToCSV with headers', () => {
        const csv = transactionsToCSV(txs);
        const lines = csv.split('\n');
        expect(lines[0]).toBe('id,date,type,category,amount,currency,note,tags,recurring');
        expect(lines).toHaveLength(4);
    });

    it('transactionsToCSV without headers', () => {
        const csv = transactionsToCSV(txs, false);
        expect(csv.split('\n')).toHaveLength(3);
    });

    it('transactionsToCSV escapes commas and quotes', () => {
        const tx: Transaction[] = [
            { id: '1', date: '2026-01-01', type: 'expense', category: 'food', amount: 10, note: 'a,b', tags: [], recurring: false, currency: 'ILS' },
        ];
        const csv = transactionsToCSV(tx, false);
        expect(csv).toContain('"a,b"');
    });

    it('budgetsToCSV', () => {
        const csv = budgetsToCSV(budgets);
        expect(csv.split('\n')).toHaveLength(2);
        expect(csv).toContain('food');
    });

    it('goalsToCSV', () => {
        const csv = goalsToCSV(goals);
        expect(csv).toContain('Laptop');
    });

    it('transactionsToJSON', () => {
        const json = transactionsToJSON(txs);
        const parsed = JSON.parse(json);
        expect(parsed).toHaveLength(3);
    });

    it('filterTransactions by date range', () => {
        const result = filterTransactions(txs, { format: 'csv', dateFrom: '2026-04-01', dateTo: '2026-04-30' });
        expect(result).toHaveLength(2);
    });

    it('filterTransactions by category', () => {
        const result = filterTransactions(txs, { format: 'csv', categories: ['food'] });
        expect(result).toHaveLength(1);
    });

    it('filterTransactions by type', () => {
        const result = filterTransactions(txs, { format: 'csv', types: ['income'] });
        expect(result).toHaveLength(1);
    });

    it('createFullExport includes all data', () => {
        const full = createFullExport(txs, budgets, goals);
        expect(full.version).toBe('1.0');
        expect(full.transactions).toHaveLength(3);
        expect(full.budgets).toHaveLength(1);
        expect(full.goals).toHaveLength(1);
    });

    it('fullExportToJSON roundtrips', () => {
        const full = createFullExport(txs, budgets, goals);
        const json = fullExportToJSON(full);
        const parsed = JSON.parse(json);
        expect(parsed.transactions).toHaveLength(3);
    });
});
