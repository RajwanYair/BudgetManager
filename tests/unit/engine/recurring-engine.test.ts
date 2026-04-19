import { describe, it, expect, vi } from 'vitest';
import {
    calcNextDate,
    getDueRecurrings,
    triggerRecurring,
    processAllDue,
    calcMonthlySubscriptionCost,
    getUpcomingRenewals,
    createRecurring,
    pauseRecurring,
    resumeRecurring,
} from '../../../src/engine/recurring-engine.js';
import type { RecurringTransaction } from '../../../src/types/recurring.js';

vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid' });

function makeRec(overrides: Partial<RecurringTransaction> = {}): RecurringTransaction {
    return {
        id: 'r1',
        amount: 100,
        type: 'expense',
        category: 'subscriptions',
        note: 'Netflix',
        tags: [],
        frequency: 'monthly',
        nextDate: '2025-01-15',
        active: true,
        createdAt: '2025-01-01T00:00:00Z',
        lastTriggered: null,
        ...overrides,
    };
}

describe('recurring-engine', () => {
    describe('calcNextDate', () => {
        it('adds 1 day for daily', () => {
            expect(calcNextDate('2025-01-15', 'daily')).toBe('2025-01-16');
        });
        it('adds 7 days for weekly', () => {
            expect(calcNextDate('2025-01-15', 'weekly')).toBe('2025-01-22');
        });
        it('adds 14 days for biweekly', () => {
            expect(calcNextDate('2025-01-15', 'biweekly')).toBe('2025-01-29');
        });
        it('adds 1 month for monthly', () => {
            expect(calcNextDate('2025-01-15', 'monthly')).toBe('2025-02-15');
        });
        it('adds 1 year for yearly', () => {
            expect(calcNextDate('2025-01-15', 'yearly')).toBe('2026-01-15');
        });
    });

    describe('getDueRecurrings', () => {
        it('returns due active recurrings', () => {
            const recs = [
                makeRec({ id: 'r1', nextDate: '2025-01-10' }),
                makeRec({ id: 'r2', nextDate: '2025-01-20' }),
                makeRec({ id: 'r3', nextDate: '2025-01-15', active: false }),
            ];
            const due = getDueRecurrings(recs, '2025-01-15');
            expect(due).toHaveLength(1);
            expect(due[0]!.id).toBe('r1');
        });
    });

    describe('triggerRecurring', () => {
        it('creates transaction and advances next date', () => {
            const rec = makeRec({ nextDate: '2025-01-15', frequency: 'monthly' });
            const { transaction, updated } = triggerRecurring(rec);
            expect(transaction.amount).toBe(100);
            expect(transaction.date).toBe('2025-01-15');
            expect(transaction.recurring).toBe(true);
            expect(updated.nextDate).toBe('2025-02-15');
            expect(updated.lastTriggered).toBe('2025-01-15');
        });
    });

    describe('processAllDue', () => {
        it('processes multiple due recurrings', () => {
            const recs = [
                makeRec({ id: 'r1', nextDate: '2025-01-10' }),
                makeRec({ id: 'r2', nextDate: '2025-01-12' }),
            ];
            const { newTransactions, updatedRecurrings } = processAllDue(recs, '2025-01-15');
            expect(newTransactions).toHaveLength(2);
            expect(updatedRecurrings[0]!.nextDate).toBe('2025-02-10');
            expect(updatedRecurrings[1]!.nextDate).toBe('2025-02-12');
        });
    });

    describe('calcMonthlySubscriptionCost', () => {
        it('calculates monthly cost for different frequencies', () => {
            const recs = [
                makeRec({ amount: 50, frequency: 'monthly' }),
                makeRec({ amount: 10, frequency: 'weekly' }),
            ];
            const total = calcMonthlySubscriptionCost(recs);
            expect(total).toBeCloseTo(50 + 10 * 4.33, 1);
        });

        it('excludes paused and income recurrings', () => {
            const recs = [
                makeRec({ amount: 50, frequency: 'monthly' }),
                makeRec({ amount: 100, frequency: 'monthly', active: false }),
                makeRec({ amount: 200, frequency: 'monthly', type: 'income' }),
            ];
            expect(calcMonthlySubscriptionCost(recs)).toBe(50);
        });
    });

    describe('getUpcomingRenewals', () => {
        it('returns renewals within window', () => {
            const recs = [
                makeRec({ id: 'r1', nextDate: '2025-01-17' }),
                makeRec({ id: 'r2', nextDate: '2025-01-25' }),
            ];
            const upcoming = getUpcomingRenewals(recs, 7, '2025-01-15');
            expect(upcoming).toHaveLength(1);
            expect(upcoming[0]!.id).toBe('r1');
        });
    });

    describe('createRecurring', () => {
        it('creates a recurring template', () => {
            const rec = createRecurring({
                amount: 50,
                type: 'expense',
                category: 'subscriptions',
                note: 'Spotify',
                tags: [],
                frequency: 'monthly',
                nextDate: '2025-02-01',
                active: true,
            });
            expect(rec.id).toBe('test-uuid');
            expect(rec.lastTriggered).toBeNull();
        });
    });

    describe('pauseRecurring / resumeRecurring', () => {
        it('pauses and resumes', () => {
            const rec = makeRec();
            const paused = pauseRecurring(rec);
            expect(paused.active).toBe(false);
            const resumed = resumeRecurring(paused);
            expect(resumed.active).toBe(true);
        });
    });
});
