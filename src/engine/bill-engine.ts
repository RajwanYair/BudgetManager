/**
 * Bill Calendar Engine — upcoming bills and payment schedule.
 */

import type { Transaction } from '../types/budget.js';

export interface Bill {
    id: string;
    name: string;
    amount: number;
    currency: string;
    category: string;
    dueDay: number; // day of month (1-31)
    frequency: 'monthly' | 'quarterly' | 'yearly';
    autoPay: boolean;
    reminder: boolean;
    reminderDays: number; // days before due
    lastPaid?: string; // ISO date
    notes: string;
}

export interface BillOccurrence {
    bill: Bill;
    dueDate: string; // ISO date
    isPaid: boolean;
    daysUntil: number;
    isOverdue: boolean;
}

const STORAGE_KEY = 'bm_bills';

export function loadBills(): Bill[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) as Bill[] : [];
    } catch { return []; }
}

export function saveBills(bills: Bill[]): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bills)); } catch { /* quota */ }
}

export function addBill(data: Omit<Bill, 'id'>): Bill {
    const bill: Bill = { ...data, id: crypto.randomUUID() };
    const bills = loadBills();
    bills.push(bill);
    saveBills(bills);
    return bill;
}

export function updateBill(id: string, patch: Partial<Bill>): Bill | null {
    const bills = loadBills();
    const idx = bills.findIndex(b => b.id === id);
    if (idx < 0) return null;
    bills[idx] = { ...bills[idx]!, ...patch, id };
    saveBills(bills);
    return bills[idx]!;
}

export function deleteBill(id: string): void {
    saveBills(loadBills().filter(b => b.id !== id));
}

/** Get next occurrence date for a bill */
export function nextOccurrence(bill: Bill, after?: string): string {
    const today = after ?? new Date().toISOString().slice(0, 10);
    const d = new Date(today + 'T00:00:00');
    let year = d.getFullYear();
    let month = d.getMonth(); // 0-indexed

    if (bill.frequency === 'monthly') {
        if (d.getDate() > bill.dueDay) month++;
        if (month > 11) { month = 0; year++; }
    } else if (bill.frequency === 'quarterly') {
        const quarterStarts = [0, 3, 6, 9];
        const nextQ = quarterStarts.find(q => q >= month) ?? quarterStarts[0]!;
        if (nextQ < month || (nextQ === month && d.getDate() > bill.dueDay)) {
            month = (nextQ + 3) % 12;
            if (month < nextQ) year++;
        } else {
            month = nextQ;
        }
    } else { // yearly
        if (d.getMonth() > 0 || d.getDate() > bill.dueDay) year++;
        month = 0;
    }

    const day = Math.min(bill.dueDay, new Date(year, month + 1, 0).getDate());
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** Generate bill occurrences for the next N days */
export function upcomingBills(bills: Bill[], days = 30): BillOccurrence[] {
    const today = new Date().toISOString().slice(0, 10);
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);
    const future = futureDate.toISOString().slice(0, 10);

    const occurrences: BillOccurrence[] = [];
    for (const bill of bills) {
        const due = nextOccurrence(bill);
        if (due <= future) {
            const daysUntil = Math.round((new Date(due).getTime() - new Date(today).getTime()) / 86400000);
            occurrences.push({
                bill,
                dueDate: due,
                isPaid: !!(bill.lastPaid && bill.lastPaid >= due),
                daysUntil,
                isOverdue: daysUntil < 0,
            });
        }
    }
    return occurrences.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

/** Mark a bill as paid */
export function markPaid(billId: string, date?: string): void {
    const bills = loadBills();
    const bill = bills.find(b => b.id === billId);
    if (bill) {
        bill.lastPaid = date ?? new Date().toISOString().slice(0, 10);
        saveBills(bills);
    }
}

/** Total monthly bill obligations */
export function monthlyBillTotal(bills: Bill[]): number {
    return bills.reduce((sum, b) => {
        if (b.frequency === 'monthly') return sum + b.amount;
        if (b.frequency === 'quarterly') return sum + b.amount / 3;
        return sum + b.amount / 12; // yearly
    }, 0);
}
