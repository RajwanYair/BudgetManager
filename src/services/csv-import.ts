/**
 * Bank CSV Import Service — parse CSV files from Israeli banks.
 * Supports: Hapoalim, Leumi, Discount, Max, Cal, Isracard, Generic.
 */

import type { BankId, BankProfile, ImportedRow, ImportResult } from '../types/import.js';

/* ── Bank Profiles ── */

const BANK_PROFILES: Record<BankId, BankProfile> = {
    hapoalim: {
        id: 'hapoalim',
        name: 'Bank Hapoalim',
        nameHe: 'בנק הפועלים',
        columns: { date: 'תאריך', description: 'תיאור', debit: 'חובה', credit: 'זכות', balance: 'יתרה' },
        dateFormat: 'DD/MM/YYYY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    leumi: {
        id: 'leumi',
        name: 'Bank Leumi',
        nameHe: 'בנק לאומי',
        columns: { date: 'תאריך ערך', description: 'תיאור', debit: 'חובה', credit: 'זכות', balance: 'יתרה' },
        dateFormat: 'DD/MM/YYYY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    discount: {
        id: 'discount',
        name: 'Discount Bank',
        nameHe: 'בנק דיסקונט',
        columns: { date: 'תאריך', description: 'פרטים', debit: 'חובה', credit: 'זכות', balance: 'יתרה' },
        dateFormat: 'DD/MM/YY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    max: {
        id: 'max',
        name: 'Max (Leumi Card)',
        nameHe: 'מקס',
        columns: { date: 'תאריך עסקה', description: 'שם בית העסק', amount: 'סכום החיוב' },
        dateFormat: 'DD/MM/YYYY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    cal: {
        id: 'cal',
        name: 'Cal (Visa)',
        nameHe: 'כאל',
        columns: { date: 'תאריך', description: 'שם בית עסק', amount: 'סכום' },
        dateFormat: 'DD/MM/YYYY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    isracard: {
        id: 'isracard',
        name: 'Isracard',
        nameHe: 'ישראכרט',
        columns: { date: 'תאריך', description: 'שם בית העסק', amount: 'סכום החיוב' },
        dateFormat: 'DD/MM/YYYY',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
    generic: {
        id: 'generic',
        name: 'Generic CSV',
        nameHe: 'קובץ CSV כללי',
        columns: { date: 'date', description: 'description', amount: 'amount' },
        dateFormat: 'YYYY-MM-DD',
        encoding: 'utf-8',
        skipRows: 0,
        delimiter: ',',
    },
};

export function getBankProfiles(): BankProfile[] {
    return Object.values(BANK_PROFILES);
}

export function getBankProfile(id: BankId): BankProfile {
    return BANK_PROFILES[id];
}

/** Detect bank from CSV headers */
export function detectBank(headers: string[]): BankId {
    const joined = headers.join(',');
    if (joined.includes('שם בית העסק') && joined.includes('סכום החיוב')) {
        if (joined.includes('תאריך עסקה')) return 'max';
        return 'isracard';
    }
    if (joined.includes('שם בית עסק') && joined.includes('סכום')) return 'cal';
    if (joined.includes('תאריך ערך')) return 'leumi';
    if (joined.includes('פרטים')) return 'discount';
    if (joined.includes('תיאור') && (joined.includes('חובה') || joined.includes('זכות'))) return 'hapoalim';
    return 'generic';
}

/** Parse CSV text into rows (handles quoted fields) */
export function parseCSV(text: string, delimiter = ','): string[][] {
    const rows: string[][] = [];
    let current = '';
    let inQuote = false;
    let row: string[] = [];

    for (let i = 0; i < text.length; i++) {
        const ch = text[i]!;
        if (ch === '"') {
            if (inQuote && text[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuote = !inQuote;
            }
        } else if (ch === delimiter && !inQuote) {
            row.push(current.trim());
            current = '';
        } else if ((ch === '\n' || ch === '\r') && !inQuote) {
            if (ch === '\r' && text[i + 1] === '\n') i++;
            row.push(current.trim());
            if (row.some(c => c !== '')) rows.push(row);
            row = [];
            current = '';
        } else {
            current += ch;
        }
    }
    row.push(current.trim());
    if (row.some(c => c !== '')) rows.push(row);
    return rows;
}

/** Parse a date string to ISO format */
export function parseDate(value: string, format: string): string | null {
    const clean = value.trim();
    if (!clean) return null;

    if (format === 'YYYY-MM-DD') {
        if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return clean;
        return null;
    }
    if (format === 'DD/MM/YYYY') {
        const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(clean);
        if (!m) return null;
        return `${m[3]}-${m[2]!.padStart(2, '0')}-${m[1]!.padStart(2, '0')}`;
    }
    if (format === 'DD/MM/YY') {
        const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2})$/.exec(clean);
        if (!m) return null;
        const year = Number(m[3]) > 50 ? `19${m[3]}` : `20${m[3]}`;
        return `${year}-${m[2]!.padStart(2, '0')}-${m[1]!.padStart(2, '0')}`;
    }
    return null;
}

/** Parse a number from locale-formatted string */
export function parseAmount(value: string): number {
    if (!value) return 0;
    // Remove currency symbols, spaces, quotes
    const clean = value.replace(/[₪$€£¥\s"']/g, '').replace(/,/g, '');
    const num = Number(clean);
    return Number.isFinite(num) ? num : 0;
}

/** Import a CSV file from a bank */
export function importCSV(text: string, bankId?: BankId, fileName = 'import.csv'): ImportResult {
    const allRows = parseCSV(text);
    if (allRows.length < 2) {
        return { bank: bankId ?? 'generic', rows: [], skipped: 0, errors: [{ line: 1, reason: 'No data rows' }], fileName };
    }

    const headers = allRows[0]!;
    const bank = bankId ?? detectBank(headers);
    const profile = BANK_PROFILES[bank];
    const dataRows = allRows.slice(1 + profile.skipRows);

    // Map header names to indices
    const colMap = new Map<string, number>();
    headers.forEach((h, i) => colMap.set(h.trim(), i));

    const imported: ImportedRow[] = [];
    const errors: Array<{ line: number; reason: string }> = [];
    let skipped = 0;

    for (let i = 0; i < dataRows.length; i++) {
        const row = dataRows[i]!;
        const lineNum = i + 2 + profile.skipRows; // 1-indexed, +1 for header

        // Get date
        const dateIdx = colMap.get(profile.columns.date);
        const dateStr = dateIdx !== undefined ? row[dateIdx] ?? '' : '';
        const date = parseDate(dateStr, profile.dateFormat);
        if (!date) {
            errors.push({ line: lineNum, reason: `Invalid date: "${dateStr}"` });
            skipped++;
            continue;
        }

        // Get description
        const descIdx = colMap.get(profile.columns.description);
        const description = descIdx !== undefined ? (row[descIdx] ?? '').trim() : '';
        if (!description) {
            errors.push({ line: lineNum, reason: 'Empty description' });
            skipped++;
            continue;
        }

        // Get amount
        let amount = 0;
        let type: 'income' | 'expense' = 'expense';

        if (profile.columns.amount) {
            const amtIdx = colMap.get(profile.columns.amount);
            const raw = amtIdx !== undefined ? row[amtIdx] ?? '' : '';
            amount = Math.abs(parseAmount(raw));
            // Credit card amounts are always expenses
            if (bank === 'max' || bank === 'cal' || bank === 'isracard') {
                type = 'expense';
            } else {
                type = parseAmount(raw) < 0 ? 'expense' : 'income';
            }
        } else if (profile.columns.debit && profile.columns.credit) {
            const debitIdx = colMap.get(profile.columns.debit);
            const creditIdx = colMap.get(profile.columns.credit);
            const debit = debitIdx !== undefined ? parseAmount(row[debitIdx] ?? '') : 0;
            const credit = creditIdx !== undefined ? parseAmount(row[creditIdx] ?? '') : 0;
            if (credit > 0) {
                amount = credit;
                type = 'income';
            } else {
                amount = Math.abs(debit);
                type = 'expense';
            }
        }

        if (amount === 0) {
            skipped++;
            continue;
        }

        imported.push({
            date,
            description,
            amount,
            type,
            originalLine: lineNum,
            raw: row.join(profile.delimiter),
        });
    }

    return { bank, rows: imported, skipped, errors, fileName };
}

/** Create a file input for CSV selection */
export function createCSVInput(onLoad: (text: string, fileName: string) => void): HTMLInputElement {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.txt';
    input.style.display = 'none';
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                onLoad(reader.result, file.name);
            }
        };
        reader.readAsText(file, 'utf-8');
        input.remove();
    }, { once: true });
    return input;
}
