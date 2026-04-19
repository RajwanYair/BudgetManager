/**
 * Transaction Search Engine — full-text, fuzzy, and filtered search.
 */

import type { Transaction } from '../types/budget.js';

export interface SearchOptions {
    query?: string;
    category?: string;
    type?: 'income' | 'expense';
    dateFrom?: string;
    dateTo?: string;
    minAmount?: number;
    maxAmount?: number;
    tags?: string[];
    sortBy?: 'date' | 'amount' | 'category';
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
}

export interface SearchResult {
    transactions: Transaction[];
    total: number;
    hasMore: boolean;
}

/** Normalize text for search (lowercase, trim, remove diacritics) */
export function normalize(text: string): string {
    return text.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Simple fuzzy match — checks if all query chars appear in order */
export function fuzzyMatch(text: string, query: string): boolean {
    const t = normalize(text);
    const q = normalize(query);
    let ti = 0;
    for (let qi = 0; qi < q.length; qi++) {
        const found = t.indexOf(q[qi]!, ti);
        if (found < 0) return false;
        ti = found + 1;
    }
    return true;
}

/** Calculate fuzzy match score (0-1, higher = better match) */
export function fuzzyScore(text: string, query: string): number {
    const t = normalize(text);
    const q = normalize(query);
    if (q.length === 0) return 1;
    if (t.includes(q)) return 1; // exact substring
    if (!fuzzyMatch(text, query)) return 0;

    // Score based on consecutive matches and position
    let score = 0;
    let ti = 0;
    let consecutive = 0;
    for (let qi = 0; qi < q.length; qi++) {
        const found = t.indexOf(q[qi]!, ti);
        if (found === ti) {
            consecutive++;
            score += consecutive;
        } else {
            consecutive = 0;
            score += 0.5;
        }
        ti = found + 1;
    }
    return Math.min(1, score / (q.length * 2));
}

/** Check if a transaction matches a text query */
export function matchesQuery(tx: Transaction, query: string): boolean {
    if (!query) return true;
    const q = normalize(query);
    return (
        normalize(tx.note).includes(q) ||
        normalize(tx.category).includes(q) ||
        (tx.tags ?? []).some(tag => normalize(tag).includes(q)) ||
        fuzzyMatch(tx.note, query) ||
        fuzzyMatch(tx.category, query)
    );
}

/** Search transactions with full options */
export function searchTransactions(txs: Transaction[], opts: SearchOptions): SearchResult {
    let filtered = txs;

    // Text search
    if (opts.query) {
        filtered = filtered.filter(tx => matchesQuery(tx, opts.query!));
    }

    // Category filter
    if (opts.category) {
        filtered = filtered.filter(tx => tx.category === opts.category);
    }

    // Type filter
    if (opts.type) {
        filtered = filtered.filter(tx => tx.type === opts.type);
    }

    // Date range
    if (opts.dateFrom) filtered = filtered.filter(tx => tx.date >= opts.dateFrom!);
    if (opts.dateTo) filtered = filtered.filter(tx => tx.date <= opts.dateTo!);

    // Amount range
    if (opts.minAmount !== undefined) filtered = filtered.filter(tx => tx.amount >= opts.minAmount!);
    if (opts.maxAmount !== undefined) filtered = filtered.filter(tx => tx.amount <= opts.maxAmount!);

    // Tag filter
    if (opts.tags?.length) {
        filtered = filtered.filter(tx =>
            opts.tags!.some(tag => (tx.tags ?? []).includes(tag)),
        );
    }

    const total = filtered.length;

    // Sort
    const sortBy = opts.sortBy ?? 'date';
    const order = opts.sortOrder ?? 'desc';
    filtered.sort((a, b) => {
        let cmp = 0;
        if (sortBy === 'date') cmp = a.date.localeCompare(b.date);
        else if (sortBy === 'amount') cmp = a.amount - b.amount;
        else if (sortBy === 'category') cmp = a.category.localeCompare(b.category);
        return order === 'desc' ? -cmp : cmp;
    });

    // Pagination
    const offset = opts.offset ?? 0;
    const limit = opts.limit ?? filtered.length;
    const paged = filtered.slice(offset, offset + limit);

    return { transactions: paged, total, hasMore: offset + limit < total };
}

/** Get unique categories from transactions */
export function getCategories(txs: Transaction[]): string[] {
    return [...new Set(txs.map(tx => tx.category))].sort();
}

/** Get unique tags from transactions */
export function getTags(txs: Transaction[]): string[] {
    return [...new Set(txs.flatMap(tx => tx.tags ?? []))].sort();
}

/** Get date range from transactions */
export function getDateRange(txs: Transaction[]): { min: string; max: string } | null {
    if (txs.length === 0) return null;
    const dates = txs.map(tx => tx.date).sort();
    return { min: dates[0]!, max: dates[dates.length - 1]! };
}
