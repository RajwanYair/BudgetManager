import type { Transaction } from '../types/budget.js';

/** Export transactions as CSV string */
export function toCSV(transactions: Transaction[]): string {
    const header = 'Date,Type,Category,Amount,Note,Tags';
    const rows = transactions.map(tx =>
        [tx.date, tx.type, tx.category, tx.amount, `"${tx.note}"`, tx.tags.join(';')].join(','),
    );
    return [header, ...rows].join('\n');
}

/** Export transactions as JSON string */
export function toJSON(transactions: Transaction[]): string {
    return JSON.stringify(transactions, null, 2);
}

/** Trigger a file download in the browser */
export function downloadFile(content: string, filename: string, mime = 'text/csv'): void {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
