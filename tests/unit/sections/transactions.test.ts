import { describe, it, expect, beforeEach } from 'vitest';
import { createStore, storeGet, storeSet } from '../../../src/core/store.js';
import { DEFAULT_STORE } from '../../../src/core/defaults.js';
import type { Transaction } from '../../../src/types/budget.js';
import { uid } from '../../../src/utils/uid.js';

function makeTx(overrides: Partial<Transaction> = {}): Transaction {
    return {
        id: uid(),
        date: '2026-04-18',
        amount: 50,
        type: 'expense',
        category: 'food',
        note: '',
        tags: [],
        recurring: false,
        ...overrides,
    };
}

describe('transactions CRUD', () => {
    beforeEach(() => {
        createStore({ ...DEFAULT_STORE });
    });

    it('should start with empty transactions', () => {
        expect(storeGet('transactions')).toEqual([]);
    });

    it('should add a transaction', () => {
        const tx = makeTx();
        storeSet('transactions', [tx]);
        expect(storeGet('transactions')).toHaveLength(1);
        expect(storeGet('transactions')[0]!.amount).toBe(50);
    });

    it('should add multiple transactions', () => {
        const txs = [makeTx({ amount: 10 }), makeTx({ amount: 20 }), makeTx({ amount: 30 })];
        storeSet('transactions', txs);
        expect(storeGet('transactions')).toHaveLength(3);
    });

    it('should delete a transaction by id', () => {
        const tx1 = makeTx({ amount: 10 });
        const tx2 = makeTx({ amount: 20 });
        storeSet('transactions', [tx1, tx2]);
        const filtered = storeGet('transactions').filter(t => t.id !== tx1.id);
        storeSet('transactions', filtered);
        expect(storeGet('transactions')).toHaveLength(1);
        expect(storeGet('transactions')[0]!.id).toBe(tx2.id);
    });

    it('should edit a transaction', () => {
        const tx = makeTx({ note: 'original' });
        storeSet('transactions', [tx]);
        const updated = storeGet('transactions').map(t =>
            t.id === tx.id ? { ...t, note: 'updated' } : t,
        );
        storeSet('transactions', updated);
        expect(storeGet('transactions')[0]!.note).toBe('updated');
    });

    it('should filter by type', () => {
        const txs = [
            makeTx({ type: 'income', amount: 100 }),
            makeTx({ type: 'expense', amount: 50 }),
            makeTx({ type: 'expense', amount: 25 }),
        ];
        storeSet('transactions', txs);
        const expenses = storeGet('transactions').filter(t => t.type === 'expense');
        expect(expenses).toHaveLength(2);
    });

    it('should calculate balance correctly', () => {
        const txs = [
            makeTx({ type: 'income', amount: 1000 }),
            makeTx({ type: 'expense', amount: 300 }),
            makeTx({ type: 'expense', amount: 200 }),
        ];
        storeSet('transactions', txs);
        const all = storeGet('transactions');
        const income = all.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const expense = all.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        expect(income - expense).toBe(500);
    });

    it('should sort by date descending', () => {
        const txs = [
            makeTx({ date: '2026-04-15' }),
            makeTx({ date: '2026-04-18' }),
            makeTx({ date: '2026-04-10' }),
        ];
        storeSet('transactions', txs);
        const sorted = [...storeGet('transactions')].sort((a, b) => b.date.localeCompare(a.date));
        expect(sorted[0]!.date).toBe('2026-04-18');
        expect(sorted[2]!.date).toBe('2026-04-10');
    });

    it('should filter by category', () => {
        const txs = [
            makeTx({ category: 'food' }),
            makeTx({ category: 'transport' }),
            makeTx({ category: 'food' }),
        ];
        storeSet('transactions', txs);
        const food = storeGet('transactions').filter(t => t.category === 'food');
        expect(food).toHaveLength(2);
    });

    it('should search by tags', () => {
        const txs = [
            makeTx({ tags: ['coffee', 'morning'] }),
            makeTx({ tags: ['lunch'] }),
        ];
        storeSet('transactions', txs);
        const q = 'coffee';
        const results = storeGet('transactions').filter(t =>
            t.tags.some(tag => tag.toLowerCase().includes(q)),
        );
        expect(results).toHaveLength(1);
    });

    it('should handle income categories', () => {
        const tx = makeTx({ type: 'income', category: 'salary', amount: 5000 });
        storeSet('transactions', [tx]);
        expect(storeGet('transactions')[0]!.category).toBe('salary');
    });
});
