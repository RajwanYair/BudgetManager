/**
 * Bank CSV Import types.
 */

export type BankId = 'hapoalim' | 'leumi' | 'discount' | 'max' | 'cal' | 'isracard' | 'generic';

export interface BankProfile {
    id: BankId;
    name: string;
    nameHe: string;
    /** Column index or header name mappings */
    columns: {
        date: string;
        description: string;
        amount: string;
        credit?: string;
        debit?: string;
        balance?: string;
    };
    dateFormat: string; // 'DD/MM/YYYY' | 'YYYY-MM-DD' etc.
    encoding: 'utf-8' | 'windows-1255';
    skipRows: number;
    delimiter: string;
}

export interface ImportedRow {
    date: string; // ISO YYYY-MM-DD
    description: string;
    amount: number;
    type: 'income' | 'expense';
    originalLine: number;
    raw: string;
}

export interface ImportResult {
    bank: BankId;
    rows: ImportedRow[];
    skipped: number;
    errors: Array<{ line: number; reason: string }>;
    fileName: string;
}
