import type { Transaction } from '../types/budget.js';
import { startOfMonth } from '../utils/date.js';

/** Daily spending average this month */
export function dailyAverage(transactions: Transaction[]): number {
    const monthStart = startOfMonth();
    const expenses = transactions.filter(tx => tx.type === 'expense' && tx.date >= monthStart);
    if (expenses.length === 0) return 0;

    const dayOfMonth = new Date().getDate();
    const total = expenses.reduce((s, tx) => s + tx.amount, 0);
    return Math.round(total / dayOfMonth);
}

/** Spending by category this month */
export function spendingByCategory(transactions: Transaction[]): Map<string, number> {
    const monthStart = startOfMonth();
    const map = new Map<string, number>();

    for (const tx of transactions) {
        if (tx.type !== 'expense' || tx.date < monthStart) continue;
        map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    }

    return map;
}

/** Top N spending categories */
export function topCategories(transactions: Transaction[], n = 5): Array<{ category: string; amount: number }> {
    const byCategory = spendingByCategory(transactions);
    return [...byCategory.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, n)
        .map(([category, amount]) => ({ category, amount }));
}

/** Income vs Expense for the current month */
export function monthlyBalance(transactions: Transaction[]): { income: number; expense: number; net: number } {
    const monthStart = startOfMonth();
    let income = 0;
    let expense = 0;

    for (const tx of transactions) {
        if (tx.date < monthStart) continue;
        if (tx.type === 'income') income += tx.amount;
        else expense += tx.amount;
    }

    return { income, expense, net: income - expense };
}

/** Daily spending trend for the last N days */
export function dailyTrend(transactions: Transaction[], days = 7): Array<{ date: string; amount: number }> {
    const result: Array<{ date: string; amount: number }> = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().slice(0, 10);

        const total = transactions
            .filter(tx => tx.type === 'expense' && tx.date.startsWith(dateStr))
            .reduce((s, tx) => s + tx.amount, 0);

        result.push({ date: dateStr, amount: total });
    }

    return result;
}

/** Simple forecast: average daily * days remaining in month */
export function forecastMonthlySpend(transactions: Transaction[]): number {
    const avg = dailyAverage(transactions);
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    return avg * daysInMonth;
}

/** Generate a friendly daily insight message */
export function dailyInsight(transactions: Transaction[]): string {
    const balance = monthlyBalance(transactions);
    const avg = dailyAverage(transactions);
    const top = topCategories(transactions, 1);

    if (transactions.length === 0) return '✨ התחל לתעד הוצאות כדי לקבל תובנות!';

    if (balance.net > 0) {
        return `🌟 מצוין! חסכת ₪${balance.net} החודש. המשך כך!`;
    }

    if (top.length > 0 && top[0]) {
        return `💡 ההוצאה הגדולה ביותר: ${top[0].category}. ממוצע יומי: ₪${avg}`;
    }

    return `📊 ממוצע הוצאה יומי: ₪${avg}`;
}
