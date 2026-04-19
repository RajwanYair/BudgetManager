/**
 * Recurring transaction engine — scheduling, auto-creation, subscription tracking.
 */
import type { RecurringTransaction, RecurringFrequency } from '../types/recurring.js';
import type { Transaction } from '../types/budget.js';

/** Calculate the next occurrence date from a given date and frequency */
export function calcNextDate(fromDate: string, frequency: RecurringFrequency): string {
    const d = new Date(fromDate);
    switch (frequency) {
        case 'daily':
            d.setDate(d.getDate() + 1);
            break;
        case 'weekly':
            d.setDate(d.getDate() + 7);
            break;
        case 'biweekly':
            d.setDate(d.getDate() + 14);
            break;
        case 'monthly':
            d.setMonth(d.getMonth() + 1);
            break;
        case 'yearly':
            d.setFullYear(d.getFullYear() + 1);
            break;
    }
    return d.toISOString().slice(0, 10);
}

/** Check which recurring transactions are due (nextDate <= today) and not already triggered for that date */
export function getDueRecurrings(recurrings: RecurringTransaction[], today?: string): RecurringTransaction[] {
    const t = today ?? new Date().toISOString().slice(0, 10);
    return recurrings.filter((r) => r.active && r.nextDate <= t && r.lastTriggered !== r.nextDate);
}

/** Generate a Transaction from a recurring template */
export function triggerRecurring(rec: RecurringTransaction): { transaction: Transaction; updated: RecurringTransaction } {
    const transaction: Transaction = {
        id: crypto.randomUUID(),
        date: rec.nextDate,
        amount: rec.amount,
        type: rec.type,
        category: rec.category,
        currency: rec.currency,
        note: rec.note,
        tags: [...rec.tags],
        recurring: true,
    };

    const updated: RecurringTransaction = {
        ...rec,
        nextDate: calcNextDate(rec.nextDate, rec.frequency),
        lastTriggered: rec.nextDate,
    };

    return { transaction, updated };
}

/** Process all due recurrings, returning new transactions and updated templates */
export function processAllDue(
    recurrings: RecurringTransaction[],
    today?: string,
): { newTransactions: Transaction[]; updatedRecurrings: RecurringTransaction[] } {
    const due = getDueRecurrings(recurrings, today);
    const newTransactions: Transaction[] = [];
    const updates = new Map<string, RecurringTransaction>();

    for (const rec of due) {
        const { transaction, updated } = triggerRecurring(rec);
        newTransactions.push(transaction);
        updates.set(rec.id, updated);
    }

    const updatedRecurrings = recurrings.map((r) => updates.get(r.id) ?? r);
    return { newTransactions, updatedRecurrings };
}

/** Calculate total monthly cost of active subscriptions */
export function calcMonthlySubscriptionCost(recurrings: RecurringTransaction[]): number {
    return recurrings
        .filter((r) => r.active && r.type === 'expense')
        .reduce((sum, r) => {
            switch (r.frequency) {
                case 'daily': return sum + r.amount * 30;
                case 'weekly': return sum + r.amount * 4.33;
                case 'biweekly': return sum + r.amount * 2.17;
                case 'monthly': return sum + r.amount;
                case 'yearly': return sum + r.amount / 12;
            }
        }, 0);
}

/** Get recurring transactions that renew within N days */
export function getUpcomingRenewals(recurrings: RecurringTransaction[], withinDays = 7, today?: string): RecurringTransaction[] {
    const t = today ?? new Date().toISOString().slice(0, 10);
    const cutoff = new Date(t);
    cutoff.setDate(cutoff.getDate() + withinDays);
    const cutoffStr = cutoff.toISOString().slice(0, 10);

    return recurrings.filter((r) => r.active && r.nextDate >= t && r.nextDate <= cutoffStr);
}

/** Create a new recurring transaction template */
export function createRecurring(
    template: Omit<RecurringTransaction, 'id' | 'createdAt' | 'lastTriggered'>,
): RecurringTransaction {
    return {
        ...template,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        lastTriggered: null,
    };
}

/** Pause a recurring transaction */
export function pauseRecurring(rec: RecurringTransaction): RecurringTransaction {
    return { ...rec, active: false };
}

/** Resume a recurring transaction */
export function resumeRecurring(rec: RecurringTransaction): RecurringTransaction {
    return { ...rec, active: true };
}
