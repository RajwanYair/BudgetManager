/** Split expense types */

export interface SplitParticipant {
    name: string;
    share: number;       // amount owed
    paid: boolean;
}

export type SplitMethod = 'equal' | 'custom';

export interface SplitExpense {
    id: string;
    title: string;
    totalAmount: number;
    method: SplitMethod;
    participants: SplitParticipant[];
    createdBy: string;
    createdAt: string;     // ISO date
    status: 'open' | 'settled';
    category: string;
    note: string;
}

export interface Friend {
    id: string;
    name: string;
    addedAt: string;
}
