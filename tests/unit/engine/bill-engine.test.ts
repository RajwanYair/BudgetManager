import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    addBill, loadBills, deleteBill, nextOccurrence, upcomingBills, monthlyBillTotal, markPaid,
} from '../../../src/engine/bill-engine.js';
import type { Bill } from '../../../src/engine/bill-engine.js';

describe('bill-engine', () => {
    beforeEach(() => {
        vi.stubGlobal('crypto', { randomUUID: () => 'bill-' + Math.random().toString(36).slice(2) });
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

    it('addBill creates and stores', () => {
        const bill = addBill({ name: 'Rent', amount: 3000, currency: 'ILS', category: 'rent', dueDay: 1, frequency: 'monthly', autoPay: false, reminder: true, reminderDays: 3, notes: '' });
        expect(bill.name).toBe('Rent');
        expect(loadBills()).toHaveLength(1);
    });

    it('deleteBill removes', () => {
        const bill = addBill({ name: 'Test', amount: 100, currency: 'ILS', category: 'other', dueDay: 15, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' });
        deleteBill(bill.id);
        expect(loadBills()).toHaveLength(0);
    });

    it('nextOccurrence monthly - future day this month', () => {
        const bill: Bill = { id: '1', name: 'T', amount: 100, currency: 'ILS', category: 'x', dueDay: 28, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' };
        const next = nextOccurrence(bill, '2026-04-15');
        expect(next).toBe('2026-04-28');
    });

    it('nextOccurrence monthly - past day rolls to next month', () => {
        const bill: Bill = { id: '1', name: 'T', amount: 100, currency: 'ILS', category: 'x', dueDay: 5, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' };
        const next = nextOccurrence(bill, '2026-04-15');
        expect(next).toBe('2026-05-05');
    });

    it('nextOccurrence handles month with fewer days', () => {
        const bill: Bill = { id: '1', name: 'T', amount: 100, currency: 'ILS', category: 'x', dueDay: 31, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' };
        const next = nextOccurrence(bill, '2026-04-15');
        expect(next).toBe('2026-04-30'); // April has 30 days
    });

    it('monthlyBillTotal sums monthly', () => {
        const bills: Bill[] = [
            { id: '1', name: 'Rent', amount: 3000, currency: 'ILS', category: 'rent', dueDay: 1, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' },
            { id: '2', name: 'Insurance', amount: 1200, currency: 'ILS', category: 'insurance', dueDay: 15, frequency: 'yearly', autoPay: false, reminder: false, reminderDays: 0, notes: '' },
        ];
        expect(monthlyBillTotal(bills)).toBe(3100); // 3000 + 1200/12
    });

    it('markPaid updates lastPaid', () => {
        const bill = addBill({ name: 'Test', amount: 100, currency: 'ILS', category: 'x', dueDay: 1, frequency: 'monthly', autoPay: false, reminder: false, reminderDays: 0, notes: '' });
        markPaid(bill.id, '2026-04-19');
        const loaded = loadBills();
        expect(loaded[0].lastPaid).toBe('2026-04-19');
    });

    it('upcomingBills generates occurrences', () => {
        vi.setSystemTime(new Date('2026-04-19'));
        addBill({ name: 'Rent', amount: 3000, currency: 'ILS', category: 'rent', dueDay: 1, frequency: 'monthly', autoPay: false, reminder: true, reminderDays: 3, notes: '' });
        const bills = loadBills();
        const upcoming = upcomingBills(bills, 30);
        expect(upcoming.length).toBeGreaterThanOrEqual(1);
        vi.useRealTimers();
    });
});
