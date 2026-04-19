import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    createDebt, addPayment, paidAmount, remainingAmount,
    totalOwed, totalOwedToMe, debtProgress, loadDebts, deleteDebt, settleDebt,
} from '../../../src/engine/debt-engine.js';
import type { Debt } from '../../../src/engine/debt-engine.js';

describe('debt-engine', () => {
    beforeEach(() => {
        vi.stubGlobal('crypto', { randomUUID: () => 'debt-' + Math.random().toString(36).slice(2) });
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
    });

    it('createDebt creates and stores', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: 'Lunch', createdAt: '2026-04-19' });
        expect(debt.status).toBe('active');
        expect(debt.payments).toEqual([]);
        expect(loadDebts()).toHaveLength(1);
    });

    it('addPayment records payment', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: 'Lunch', createdAt: '2026-04-19' });
        const updated = addPayment(debt.id, 50, 'Half');
        expect(updated!.payments).toHaveLength(1);
        expect(paidAmount(updated!)).toBe(50);
    });

    it('addPayment auto-settles when fully paid', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: '', createdAt: '2026-04-19' });
        const updated = addPayment(debt.id, 100);
        expect(updated!.status).toBe('settled');
    });

    it('remainingAmount calculates correctly', () => {
        const debt: Debt = { id: '1', direction: 'owe', personName: 'A', amount: 200, currency: 'ILS', description: '', createdAt: '2026-01-01', payments: [{ id: 'p1', amount: 75, date: '2026-01-15', note: '' }], status: 'active' };
        expect(remainingAmount(debt)).toBe(125);
    });

    it('totalOwed sums active debts I owe', () => {
        createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        createDebt({ direction: 'owe', personName: 'B', amount: 200, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        createDebt({ direction: 'owed', personName: 'C', amount: 50, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        expect(totalOwed(loadDebts())).toBe(300);
    });

    it('totalOwedToMe sums active debts owed to me', () => {
        createDebt({ direction: 'owed', personName: 'A', amount: 150, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        expect(totalOwedToMe(loadDebts())).toBe(150);
    });

    it('debtProgress calculates percentage', () => {
        const debt: Debt = { id: '1', direction: 'owe', personName: 'A', amount: 200, currency: 'ILS', description: '', createdAt: '', payments: [{ id: 'p1', amount: 100, date: '', note: '' }], status: 'active' };
        expect(debtProgress(debt)).toBe(0.5);
    });

    it('deleteDebt removes from storage', () => {
        const debt = createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        deleteDebt(debt.id);
        expect(loadDebts()).toHaveLength(0);
    });

    it('settleDebt marks as settled', () => {
        const debt = createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        settleDebt(debt.id);
        expect(loadDebts()[0].status).toBe('settled');
    });

    it('addPayment returns null for unknown debt', () => {
        expect(addPayment('nonexistent', 50)).toBeNull();
    });
});
