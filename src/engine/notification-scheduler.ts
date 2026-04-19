/**
 * Notification scheduler — checks conditions and triggers notifications.
 * Runs on app open and periodically.
 */

import type { Transaction, Budget, Goal } from '../types/budget.js';
import type { GamificationState } from '../types/gamification.js';
import type { RecurringTransaction } from '../types/recurring.js';
import {
    notifyBudgetWarning,
    notifyStreakRisk,
    notifyBillDue,
    notifyGoalMilestone,
} from '../services/notifications.js';
import { today, daysUntil, isSameDay } from '../utils/date.js';

const NOTIFIED_KEY = 'bm_notified_today';

/** Run all notification checks */
export function runNotificationChecks(
    transactions: Transaction[],
    budgets: Budget[],
    goals: Goal[],
    gamification: GamificationState,
    recurring: RecurringTransaction[],
): void {
    checkBudgetWarnings(transactions, budgets);
    checkStreakRisk(gamification);
    checkUpcomingBills(recurring);
    checkGoalMilestones(goals);
}

/** Check if any budgets are near or over limit */
export function checkBudgetWarnings(transactions: Transaction[], budgets: Budget[]): void {
    const todayStr = today();
    const notified = _getNotifiedSet('budget');

    for (const budget of budgets) {
        if (notified.has(budget.id)) continue;

        const spent = transactions
            .filter(t => t.type === 'expense' && t.category === budget.category)
            .reduce((sum, t) => sum + t.amount, 0);

        const percent = (spent / budget.limit) * 100;

        if (percent >= 80) {
            const result = notifyBudgetWarning(budget.category, percent);
            if (result) _markNotified('budget', budget.id, todayStr);
        }
    }
}

/** Check if streak is at risk (not logged in today) */
export function checkStreakRisk(gamification: GamificationState): void {
    if (gamification.streak <= 0) return;
    const todayStr = today();
    if (isSameDay(gamification.lastActiveDate, todayStr)) return;

    const notified = _getNotifiedSet('streak');
    if (notified.has('streak')) return;

    notifyStreakRisk(gamification.streak);
    _markNotified('streak', 'streak', todayStr);
}

/** Check for upcoming bill payments (within 3 days) */
export function checkUpcomingBills(recurring: RecurringTransaction[]): void {
    const todayStr = today();
    const notified = _getNotifiedSet('bill');

    for (const rec of recurring) {
        if (!rec.active || notified.has(rec.id)) continue;

        const days = daysUntil(rec.nextDate);
        if (days <= 3 && days >= 0) {
            const result = notifyBillDue(rec.category, rec.amount, days);
            if (result) _markNotified('bill', rec.id, todayStr);
        }
    }
}

/** Check for goal milestones (25%, 50%, 75%) */
export function checkGoalMilestones(goals: Goal[]): void {
    const todayStr = today();
    const notified = _getNotifiedSet('goal');

    for (const goal of goals) {
        if (goal.status !== 'active') continue;

        const percent = Math.floor((goal.currentAmount / goal.targetAmount) * 100);
        const milestones = [25, 50, 75];

        for (const m of milestones) {
            const key = `${goal.id}-${m}`;
            if (percent >= m && !notified.has(key)) {
                const result = notifyGoalMilestone(goal.name, m);
                if (result) _markNotified('goal', key, todayStr);
            }
        }
    }
}

/* ── Deduplication helpers ── */

function _getNotifiedSet(prefix: string): Set<string> {
    try {
        const raw = localStorage.getItem(NOTIFIED_KEY);
        if (!raw) return new Set();
        const data = JSON.parse(raw) as Record<string, Record<string, string>>;
        const todayStr = today();
        const group = data[prefix];
        if (!group) return new Set();
        return new Set(
            Object.entries(group)
                .filter(([, date]) => date === todayStr)
                .map(([key]) => key),
        );
    } catch { return new Set(); }
}

function _markNotified(prefix: string, key: string, date: string): void {
    try {
        const raw = localStorage.getItem(NOTIFIED_KEY);
        const data: Record<string, Record<string, string>> = raw ? JSON.parse(raw) as Record<string, Record<string, string>> : {};
        if (!data[prefix]) data[prefix] = {};
        data[prefix]![key] = date;
        localStorage.setItem(NOTIFIED_KEY, JSON.stringify(data));
    } catch { /* quota */ }
}
