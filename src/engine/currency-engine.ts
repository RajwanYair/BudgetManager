/**
 * Currency conversion engine.
 * Converts transaction amounts between currencies for display and aggregation.
 */

import type { Transaction, Budget } from '../types/budget.js';
import type { CurrencyCode } from '../types/currency.js';
import { convert, getRate } from '../services/currency.js';

/** Convert a transaction amount to a target currency */
export function convertAmount(amount: number, from: CurrencyCode, to: CurrencyCode): number {
    return convert(amount, from, to);
}

/** Sum transaction amounts in a target currency */
export function sumInCurrency(transactions: Transaction[], target: CurrencyCode): number {
    return transactions.reduce((sum, tx) => {
        const cur = tx.currency ?? 'ILS';
        return sum + convert(tx.amount, cur, target);
    }, 0);
}

/** Sum income transactions in a target currency */
export function totalIncomeInCurrency(transactions: Transaction[], target: CurrencyCode): number {
    return sumInCurrency(transactions.filter(t => t.type === 'income'), target);
}

/** Sum expense transactions in a target currency */
export function totalExpensesInCurrency(transactions: Transaction[], target: CurrencyCode): number {
    return sumInCurrency(transactions.filter(t => t.type === 'expense'), target);
}

/** Get net balance in target currency */
export function balanceInCurrency(transactions: Transaction[], target: CurrencyCode): number {
    return totalIncomeInCurrency(transactions, target) - totalExpensesInCurrency(transactions, target);
}

/** Get budget spending in target currency (for a category) */
export function budgetSpentInCurrency(
    transactions: Transaction[],
    budget: Budget,
    target: CurrencyCode,
): number {
    const expenses = transactions.filter(
        t => t.type === 'expense' && t.category === budget.category,
    );
    return sumInCurrency(expenses, target);
}

/** Format a conversion rate for display: "1 USD = 3.71 ILS" */
export function formatRate(from: CurrencyCode, to: CurrencyCode): string | null {
    const rate = getRate(from, to);
    if (rate === null) return null;
    return `1 ${from} = ${rate.toFixed(2)} ${to}`;
}

/** Get all cross-rates for a given base */
export function crossRates(base: CurrencyCode, targets: CurrencyCode[]): Map<CurrencyCode, number> {
    const result = new Map<CurrencyCode, number>();
    for (const t of targets) {
        const rate = getRate(base, t);
        if (rate !== null) result.set(t, rate);
    }
    return result;
}
