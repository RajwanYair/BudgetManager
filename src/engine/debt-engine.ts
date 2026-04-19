/**
 * Debt Tracker types and engine.
 */

export interface Debt {
    id: string;
    /** Who owes whom: 'owe' = I owe someone, 'owed' = someone owes me */
    direction: 'owe' | 'owed';
    personName: string;
    amount: number;
    currency: string;
    description: string;
    createdAt: string; // ISO date
    dueDate?: string; // ISO date
    payments: DebtPayment[];
    status: 'active' | 'settled';
}

export interface DebtPayment {
    id: string;
    amount: number;
    date: string;
    note: string;
}

const STORAGE_KEY = 'bm_debts';

export function loadDebts(): Debt[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) as Debt[] : [];
    } catch { return []; }
}

export function saveDebts(debts: Debt[]): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(debts)); } catch { /* quota */ }
}

export function createDebt(data: Omit<Debt, 'id' | 'payments' | 'status'>): Debt {
    return { ...data, id: crypto.randomUUID(), payments: [], status: 'active' };
}

/** Pure — caller is responsible for persisting the updated debt list. */
export function addPayment(debt: Debt, amount: number, note = ''): Debt {
    const payment: DebtPayment = { id: crypto.randomUUID(), amount, date: new Date().toISOString().slice(0, 10), note };
    const updated: Debt = { ...debt, payments: [...debt.payments, payment] };
    return paidAmount(updated) >= updated.amount ? { ...updated, status: 'settled' } : updated;
}

export function paidAmount(debt: Debt): number {
    return debt.payments.reduce((sum, p) => sum + p.amount, 0);
}

export function remainingAmount(debt: Debt): number {
    return Math.max(0, debt.amount - paidAmount(debt));
}

/** Pure — caller is responsible for persisting the updated debt list. */
export function settleDebt(debt: Debt): Debt {
    return { ...debt, status: 'settled' };
}

/** Pure — caller is responsible for persisting the updated debt list. */
export function deleteDebt(debts: Debt[], debtId: string): Debt[] {
    return debts.filter(d => d.id !== debtId);
}

export function totalOwed(debts: Debt[]): number {
    return debts.filter(d => d.direction === 'owe' && d.status === 'active').reduce((s, d) => s + remainingAmount(d), 0);
}

export function totalOwedToMe(debts: Debt[]): number {
    return debts.filter(d => d.direction === 'owed' && d.status === 'active').reduce((s, d) => s + remainingAmount(d), 0);
}

export function overdueDebts(debts: Debt[]): Debt[] {
    const today = new Date().toISOString().slice(0, 10);
    return debts.filter(d => d.status === 'active' && d.dueDate && d.dueDate < today);
}

export function debtProgress(debt: Debt): number {
    if (debt.amount <= 0) return 1;
    return Math.min(1, paidAmount(debt) / debt.amount);
}
