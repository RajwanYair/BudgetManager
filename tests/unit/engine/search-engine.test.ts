import { describe, it, expect } from 'vitest';
import {
    normalize, fuzzyMatch, fuzzyScore, matchesQuery,
    searchTransactions, getCategories, getTags, getDateRange,
} from '../../../src/engine/search-engine.js';
import type { Transaction } from '../../../src/types/budget.js';

const txs: Transaction[] = [
    { id: '1', date: '2026-04-10', type: 'expense', category: 'food', amount: 50, note: 'Lunch at cafe', tags: ['work'], recurring: false, currency: 'ILS' },
    { id: '2', date: '2026-04-15', type: 'income', category: 'salary', amount: 5000, note: 'April salary', tags: [], recurring: true, currency: 'ILS' },
    { id: '3', date: '2026-05-01', type: 'expense', category: 'transport', amount: 200, note: 'Bus pass', tags: ['monthly'], recurring: false, currency: 'ILS' },
    { id: '4', date: '2026-04-20', type: 'expense', category: 'food', amount: 30, note: 'Coffee', tags: ['work'], recurring: false, currency: 'ILS' },
];

describe('search-engine', () => {
    it('normalize lowercases and trims', () => {
        expect(normalize('  Hello World  ')).toBe('hello world');
    });

    it('fuzzyMatch basic', () => {
        expect(fuzzyMatch('hello world', 'hlo')).toBe(true);
        expect(fuzzyMatch('hello world', 'xyz')).toBe(false);
    });

    it('fuzzyScore exact substring = 1', () => {
        expect(fuzzyScore('hello world', 'hello')).toBe(1);
    });

    it('fuzzyScore empty query = 1', () => {
        expect(fuzzyScore('hello', '')).toBe(1);
    });

    it('fuzzyScore no match = 0', () => {
        expect(fuzzyScore('hello', 'xyz')).toBe(0);
    });

    it('matchesQuery matches note', () => {
        expect(matchesQuery(txs[0]!, 'lunch')).toBe(true);
    });

    it('matchesQuery matches category', () => {
        expect(matchesQuery(txs[0]!, 'food')).toBe(true);
    });

    it('matchesQuery matches tags', () => {
        expect(matchesQuery(txs[0]!, 'work')).toBe(true);
    });

    it('searchTransactions filters by query', () => {
        const result = searchTransactions(txs, { query: 'lunch' });
        expect(result.total).toBe(1);
    });

    it('searchTransactions filters by category', () => {
        const result = searchTransactions(txs, { category: 'food' });
        expect(result.total).toBe(2);
    });

    it('searchTransactions filters by type', () => {
        const result = searchTransactions(txs, { type: 'income' });
        expect(result.total).toBe(1);
    });

    it('searchTransactions filters by date range', () => {
        const result = searchTransactions(txs, { dateFrom: '2026-04-01', dateTo: '2026-04-30' });
        expect(result.total).toBe(3);
    });

    it('searchTransactions filters by amount range', () => {
        const result = searchTransactions(txs, { minAmount: 100, maxAmount: 300 });
        expect(result.total).toBe(1);
        expect(result.transactions[0]!.id).toBe('3');
    });

    it('searchTransactions filters by tags', () => {
        const result = searchTransactions(txs, { tags: ['monthly'] });
        expect(result.total).toBe(1);
    });

    it('searchTransactions sorts by amount asc', () => {
        const result = searchTransactions(txs, { sortBy: 'amount', sortOrder: 'asc' });
        expect(result.transactions[0]!.amount).toBe(30);
    });

    it('searchTransactions paginates', () => {
        const result = searchTransactions(txs, { limit: 2, offset: 0 });
        expect(result.transactions).toHaveLength(2);
        expect(result.hasMore).toBe(true);
    });

    it('getCategories returns unique sorted categories', () => {
        expect(getCategories(txs)).toEqual(['food', 'salary', 'transport']);
    });

    it('getTags returns unique sorted tags', () => {
        expect(getTags(txs)).toEqual(['monthly', 'work']);
    });

    it('getDateRange returns min/max', () => {
        const range = getDateRange(txs);
        expect(range).toEqual({ min: '2026-04-10', max: '2026-05-01' });
    });

    it('getDateRange returns null for empty', () => {
        expect(getDateRange([])).toBeNull();
    });
});
