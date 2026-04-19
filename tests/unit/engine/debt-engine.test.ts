import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    createDebt, addPayment, paidAmount, remainingAmount,
    totalOwed, totalOwedToMe, debtProgress, deleteDebt, settleDebt,
} from '../../../src/engine/debt-engine.js';
import type { Debt } from '../../../src/engine/debt-engine.js';

describe('debt-engine', () => {
    beforeEach(() => {
        vi.stubGlobal('crypto', { randomUUID: () => 'debt-' + Math.random().toString(36).slice(2) });
    });

    it('createDebt creates debt object', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: 'Lunch', createdAt: '2026-04-19' });
        expect(debt.status).toBe('active');
        expect(debt.payments).toEqual([]);
        expect(debt.id).toBeTruthy();
    });

    it('addPayment records payment', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: 'Lunch', createdAt: '2026-04-19' });
        const updated = addPayment(debt, 50, 'Half');
        expect(updated.payments).toHaveLength(1);
        expect(paidAmount(updated)).toBe(50);
    });

    it('addPayment auto-settles when fully paid', () => {
        const debt = createDebt({ direction: 'owe', personName: 'Bob', amount: 100, currency: 'ILS', description: '', createdAt: '2026-04-19' });
        const updated = addPayment(debt, 100);
        expect(updated.status).toBe('settled');
    });

    it('remainingAmount calculates correctly', () => {
        const debt: Debt = { id: '1', direction: 'owe', personName: 'A', amount: 200, currency: 'ILS', description: '', createdAt: '2026-01-01', payments: [{ id: 'p1', amount: 75, date: '2026-01-15', note: '' }], status: 'active' };
        expect(remainingAmount(debt)).toBe(125);
    });

    it('totalOwed sums active debts I owe', () => {
        const debts = [
            createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' }),
            createDebt({ direction: 'owe', personName: 'B', amount: 200, currency: 'ILS', description: '', createdAt: '2026-01-01' }),
            createDebt({ direction: 'owed', personName: 'C', amount: 50, currency: 'ILS', description: '', createdAt: '2026-01-01' }),
        ];
        expect(totalOwed(debts)).toBe(300);
    });

    it('totalOwedToMe sums active debts owed to me', () => {
        const debts = [createDebt({ direction: 'owed', personName: 'A', amount: 150, currency: 'ILS', description: '', createdAt: '2026-01-01' })];
        expect(totalOwedToMe(debts)).toBe(150);
    });

    it('debtProgress calculates percentage', () => {
        const debt: Debt = { id: '1', direction: 'owe', personName: 'A', amount: 200, currency: 'ILS', description: '', createdAt: '', payments: [{ id: 'p1', amount: 100, date: '', note: '' }], status: 'active' };
        expect(debtProgress(debt)).toBe(0.5);
    });

    it('deleteDebt removes debt from array', () => {
        const debt = createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        const result = deleteDebt([debt], debt.id);
        expect(result).toHaveLength(0);
    });

    it('settleDebt marks as settled', () => {
        const debt = createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        const settled = settleDebt(debt);
        expect(settled.status).toBe('settled');
    });

    it('addPayment does not mutate original debt', () => {
        const debt = createDebt({ direction: 'owe', personName: 'A', amount: 100, currency: 'ILS', description: '', createdAt: '2026-01-01' });
        const updated = addPayment(debt, 50);
        expect(debt.payments).toHaveLength(0);
        expect(updated.payments).toHaveLength(1);
    });
});
