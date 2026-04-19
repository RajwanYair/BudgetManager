import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock the notification service
vi.mock('../../../src/services/notifications.js', () => ({
    notifyBudgetWarning: vi.fn().mockReturnValue({ id: 'mock' }),
    notifyStreakRisk: vi.fn().mockReturnValue({ id: 'mock' }),
    notifyBillDue: vi.fn().mockReturnValue({ id: 'mock' }),
    notifyGoalMilestone: vi.fn().mockReturnValue({ id: 'mock' }),
}));

// Mock date utils
vi.mock('../../../src/utils/date.js', () => ({
    today: () => '2026-04-19',
    daysUntil: (d: string) => {
        const diff = Math.ceil((new Date(d).getTime() - new Date('2026-04-19').getTime()) / 86400000);
        return Math.max(0, diff);
    },
    isSameDay: (a: string, b: string) => a.slice(0, 10) === b.slice(0, 10),
}));

import {
    checkBudgetWarnings,
    checkStreakRisk,
    checkUpcomingBills,
    checkGoalMilestones,
} from '../../../src/engine/notification-scheduler.js';
import {
    notifyBudgetWarning,
    notifyStreakRisk,
    notifyBillDue,
    notifyGoalMilestone,
} from '../../../src/services/notifications.js';
import type { Transaction, Budget, Goal } from '../../../src/types/budget.js';
import type { GamificationState } from '../../../src/types/gamification.js';
import type { RecurringTransaction } from '../../../src/types/recurring.js';

describe('notification-scheduler', () => {
    beforeEach(() => {
        vi.clearAllMocks();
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

    it('checkBudgetWarnings triggers at 80%', () => {
        const txs: Transaction[] = [
            { id: '1', date: '2026-04-19', amount: 80, type: 'expense', category: 'food', note: '', tags: [], recurring: false, currency: 'ILS' },
        ];
        const budgets: Budget[] = [
            { id: 'b1', category: 'food', limit: 100, period: 'monthly', rollover: false },
        ];
        checkBudgetWarnings(txs, budgets);
        expect(notifyBudgetWarning).toHaveBeenCalledWith('food', 80);
    });

    it('checkBudgetWarnings does not trigger under 80%', () => {
        const txs: Transaction[] = [
            { id: '1', date: '2026-04-19', amount: 50, type: 'expense', category: 'food', note: '', tags: [], recurring: false, currency: 'ILS' },
        ];
        const budgets: Budget[] = [
            { id: 'b1', category: 'food', limit: 100, period: 'monthly', rollover: false },
        ];
        checkBudgetWarnings(txs, budgets);
        expect(notifyBudgetWarning).not.toHaveBeenCalled();
    });

    it('checkStreakRisk triggers when not active today', () => {
        const gam: GamificationState = {
            xp: 100, level: 2, streak: 5,
            lastActiveDate: '2026-04-18', achievements: [],
        };
        checkStreakRisk(gam);
        expect(notifyStreakRisk).toHaveBeenCalledWith(5);
    });

    it('checkStreakRisk does not trigger when active today', () => {
        const gam: GamificationState = {
            xp: 100, level: 2, streak: 5,
            lastActiveDate: '2026-04-19', achievements: [],
        };
        checkStreakRisk(gam);
        expect(notifyStreakRisk).not.toHaveBeenCalled();
    });

    it('checkStreakRisk does not trigger when no streak', () => {
        const gam: GamificationState = {
            xp: 100, level: 2, streak: 0,
            lastActiveDate: '2026-04-18', achievements: [],
        };
        checkStreakRisk(gam);
        expect(notifyStreakRisk).not.toHaveBeenCalled();
    });

    it('checkUpcomingBills triggers for bill due within 3 days', () => {
        const recurring: RecurringTransaction[] = [
            { id: 'r1', category: 'subscriptions', amount: 50, type: 'expense',
              frequency: 'monthly', nextDate: '2026-04-20', active: true, note: '',
              startDate: '2026-01-01', lastTriggered: '' },
        ];
        checkUpcomingBills(recurring);
        expect(notifyBillDue).toHaveBeenCalledWith('subscriptions', 50, 1);
    });

    it('checkUpcomingBills does not trigger for distant bills', () => {
        const recurring: RecurringTransaction[] = [
            { id: 'r1', category: 'subscriptions', amount: 50, type: 'expense',
              frequency: 'monthly', nextDate: '2026-04-30', active: true, note: '',
              startDate: '2026-01-01', lastTriggered: '' },
        ];
        checkUpcomingBills(recurring);
        expect(notifyBillDue).not.toHaveBeenCalled();
    });

    it('checkGoalMilestones triggers at 25%', () => {
        const goals: Goal[] = [
            { id: 'g1', name: 'Vacation', targetAmount: 1000, currentAmount: 250,
              deadline: '2026-12-31', icon: '✈️', status: 'active' },
        ];
        checkGoalMilestones(goals);
        expect(notifyGoalMilestone).toHaveBeenCalledWith('Vacation', 25);
    });

    it('checkGoalMilestones triggers multiple milestones', () => {
        const goals: Goal[] = [
            { id: 'g1', name: 'Vacation', targetAmount: 1000, currentAmount: 800,
              deadline: '2026-12-31', icon: '✈️', status: 'active' },
        ];
        checkGoalMilestones(goals);
        expect(notifyGoalMilestone).toHaveBeenCalledTimes(3);
    });

    it('checkGoalMilestones skips completed goals', () => {
        const goals: Goal[] = [
            { id: 'g1', name: 'Done', targetAmount: 1000, currentAmount: 1000,
              deadline: '2026-12-31', icon: '✈️', status: 'completed' },
        ];
        checkGoalMilestones(goals);
        expect(notifyGoalMilestone).not.toHaveBeenCalled();
    });
});
