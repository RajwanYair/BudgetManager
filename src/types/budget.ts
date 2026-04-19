import type { CurrencyCode } from './currency.js';

export interface Transaction {
    id: string;
    date: string;            // ISO date string
    amount: number;          // always positive
    type: 'income' | 'expense';
    category: string;
    note: string;
    tags: string[];
    recurring: boolean;
    currency: CurrencyCode;  // original entry currency
    receiptImage?: string;   // IDB key for receipt blob
    memberId?: string;       // optional family member association
}

export interface Budget {
    id: string;
    category: string;
    limit: number;
    period: 'weekly' | 'monthly';
    rollover: boolean;
}

export type GoalStatus = 'active' | 'completed' | 'paused';

export interface Goal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;        // ISO date string
    icon: string;            // emoji
    status: GoalStatus;
}
