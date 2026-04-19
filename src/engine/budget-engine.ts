import type { Budget, Transaction } from '../types/budget.js';
import type { CurrencyCode } from '../types/currency.js';
import { startOfWeek, startOfMonth } from '../utils/date.js';

export interface BudgetStatus {
    budget: Budget;
    spent: number;
    remaining: number;
    percentage: number; // 0–100+
    isOver: boolean;
    isWarning: boolean; // > 80%
}

/** Calculate spending for a single budget category in the current period.
 *  Pass `convertToBase` to normalize amounts from different currencies before summing.
 */
export function calcBudgetStatus(
    budget: Budget,
    transactions: Transaction[],
    convertToBase?: (amount: number, currency: CurrencyCode) => number,
): BudgetStatus {
    const periodStart = budget.period === 'weekly' ? startOfWeek() : startOfMonth();
    const convert = convertToBase ?? ((amount: number) => amount);

    const spent = transactions
        .filter(tx =>
            tx.type === 'expense' &&
            tx.category === budget.category &&
            tx.date >= periodStart,
        )
        .reduce((sum, tx) => sum + convert(tx.amount, tx.currency as CurrencyCode), 0);

    const remaining = Math.max(0, budget.limit - spent);
    const percentage = budget.limit > 0 ? Math.round((spent / budget.limit) * 100) : 0;

    return {
        budget,
        spent,
        remaining,
        percentage,
        isOver: spent > budget.limit,
        isWarning: percentage >= 80 && percentage <= 100,
    };
}

/** Calculate all budget statuses */
export function calcAllBudgets(
    budgets: Budget[],
    transactions: Transaction[],
    convertToBase?: (amount: number, currency: CurrencyCode) => number,
): BudgetStatus[] {
    return budgets.map(b => calcBudgetStatus(b, transactions, convertToBase));
}

/** Total budget limit across all categories */
export function totalBudgetLimit(budgets: Budget[]): number {
    return budgets.reduce((sum, b) => sum + b.limit, 0);
}

/** Total spent across all budget categories in current period */
export function totalBudgetSpent(statuses: BudgetStatus[]): number {
    return statuses.reduce((sum, s) => sum + s.spent, 0);
}

/** Suggest 50/30/20 budget allocation */
export function suggest503020(monthlyIncome: number, categories: string[]): Budget[] {
    if (monthlyIncome <= 0 || categories.length === 0) return [];

    // 50% needs, 30% wants, 20% savings (savings not allocated to categories)
    const needsAmount = monthlyIncome * 0.5;
    const wantsAmount = monthlyIncome * 0.3;

    const needsCategories = ['food', 'rent', 'transport', 'health', 'education'];
    const wantsCategories = ['entertainment', 'clothes', 'gifts', 'subscriptions', 'other'];

    const needs = categories.filter(c => needsCategories.includes(c));
    const wants = categories.filter(c => wantsCategories.includes(c));

    const budgets: Budget[] = [];

    // Distribute evenly within each group
    if (needs.length > 0) {
        const perCat = Math.round(needsAmount / needs.length);
        for (const cat of needs) {
            budgets.push({ id: `budget_${cat}`, category: cat, limit: perCat, period: 'monthly', rollover: false });
        }
    }

    if (wants.length > 0) {
        const perCat = Math.round(wantsAmount / wants.length);
        for (const cat of wants) {
            budgets.push({ id: `budget_${cat}`, category: cat, limit: perCat, period: 'monthly', rollover: false });
        }
    }

    return budgets;
}
