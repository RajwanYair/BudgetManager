/**
 * Data Export Engine — export transactions, budgets, goals to CSV/JSON.
 */

import type { Transaction, Budget, Goal } from '../types/budget.js';

export type ExportFormat = 'csv' | 'json';

export interface ExportOptions {
    format: ExportFormat;
    dateFrom?: string;
    dateTo?: string;
    categories?: string[];
    types?: Array<'income' | 'expense'>;
    includeHeaders?: boolean;
}

/* ── CSV Generation ── */

function escapeCSV(value: string): string {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}

export function transactionsToCSV(txs: Transaction[], includeHeaders = true): string {
    const headers = ['id', 'date', 'type', 'category', 'amount', 'currency', 'note', 'tags', 'recurring'];
    const lines: string[] = [];
    if (includeHeaders) lines.push(headers.join(','));
    for (const tx of txs) {
        lines.push([
            escapeCSV(tx.id),
            tx.date,
            tx.type,
            escapeCSV(tx.category),
            String(tx.amount),
            tx.currency,
            escapeCSV(tx.note),
            escapeCSV((tx.tags ?? []).join(';')),
            String(tx.recurring),
        ].join(','));
    }
    return lines.join('\n');
}

export function budgetsToCSV(budgets: Budget[], includeHeaders = true): string {
    const headers = ['id', 'category', 'limit', 'period', 'rollover'];
    const lines: string[] = [];
    if (includeHeaders) lines.push(headers.join(','));
    for (const b of budgets) {
        lines.push([b.id, escapeCSV(b.category), String(b.limit), b.period, String(b.rollover)].join(','));
    }
    return lines.join('\n');
}

export function goalsToCSV(goals: Goal[], includeHeaders = true): string {
    const headers = ['id', 'name', 'targetAmount', 'currentAmount', 'deadline', 'icon', 'status'];
    const lines: string[] = [];
    if (includeHeaders) lines.push(headers.join(','));
    for (const g of goals) {
        lines.push([
            g.id, escapeCSV(g.name), String(g.targetAmount), String(g.currentAmount),
            g.deadline, g.icon, g.status,
        ].join(','));
    }
    return lines.join('\n');
}

/* ── JSON Generation ── */

export function transactionsToJSON(txs: Transaction[]): string {
    return JSON.stringify(txs, null, 2);
}

export function budgetsToJSON(budgets: Budget[]): string {
    return JSON.stringify(budgets, null, 2);
}

export function goalsToJSON(goals: Goal[]): string {
    return JSON.stringify(goals, null, 2);
}

/* ── Full Export ── */

export interface FullExportData {
    version: string;
    exportedAt: string;
    transactions: Transaction[];
    budgets: Budget[];
    goals: Goal[];
}

export function createFullExport(txs: Transaction[], budgets: Budget[], goals: Goal[]): FullExportData {
    return {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        transactions: txs,
        budgets,
        goals,
    };
}

export function fullExportToJSON(data: FullExportData): string {
    return JSON.stringify(data, null, 2);
}

/* ── Filtering ── */

export function filterTransactions(txs: Transaction[], opts: ExportOptions): Transaction[] {
    let filtered = txs;
    if (opts.dateFrom) filtered = filtered.filter(t => t.date >= opts.dateFrom!);
    if (opts.dateTo) filtered = filtered.filter(t => t.date <= opts.dateTo!);
    if (opts.categories?.length) filtered = filtered.filter(t => opts.categories!.includes(t.category));
    if (opts.types?.length) filtered = filtered.filter(t => opts.types!.includes(t.type));
    return filtered;
}

/* ── Download Helper ── */

export function downloadBlob(content: string, fileName: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
}

export function exportTransactions(txs: Transaction[], opts: ExportOptions): void {
    const filtered = filterTransactions(txs, opts);
    const content = opts.format === 'csv'
        ? transactionsToCSV(filtered, opts.includeHeaders !== false)
        : transactionsToJSON(filtered);
    const ext = opts.format;
    const mime = opts.format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json';
    downloadBlob(content, `transactions.${ext}`, mime);
}
