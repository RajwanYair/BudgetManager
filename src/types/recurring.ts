/** Recurring transaction types */

export type RecurringFrequency = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';

import type { CurrencyCode } from './currency.js';

export interface RecurringTransaction {
    id: string;
    /** Template fields */
    amount: number;
    type: 'income' | 'expense';
    category: string;
    note: string;
    tags: string[];
    currency: CurrencyCode;  // original entry currency
    /** Schedule */
    frequency: RecurringFrequency;
    nextDate: string;        // ISO date of next occurrence
    active: boolean;
    /** Metadata */
    createdAt: string;
    lastTriggered: string | null;
}
