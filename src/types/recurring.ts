/** Recurring transaction types */

export type RecurringFrequency = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';

export interface RecurringTransaction {
    id: string;
    /** Template fields */
    amount: number;
    type: 'income' | 'expense';
    category: string;
    note: string;
    tags: string[];
    /** Schedule */
    frequency: RecurringFrequency;
    nextDate: string;        // ISO date of next occurrence
    active: boolean;
    /** Metadata */
    createdAt: string;
    lastTriggered: string | null;
}
