import { describe, it, expect } from 'vitest';
import {
    parseCSV, parseDate, parseAmount, detectBank, importCSV, getBankProfiles, getBankProfile,
} from '../../../src/services/csv-import.js';

describe('csv-import', () => {
    describe('parseCSV', () => {
        it('parses simple CSV', () => {
            const rows = parseCSV('a,b,c\n1,2,3\n4,5,6');
            expect(rows).toEqual([['a', 'b', 'c'], ['1', '2', '3'], ['4', '5', '6']]);
        });

        it('handles quoted fields', () => {
            const rows = parseCSV('a,"b,c",d\n1,"2""3",4');
            expect(rows).toEqual([['a', 'b,c', 'd'], ['1', '2"3', '4']]);
        });

        it('handles CRLF', () => {
            const rows = parseCSV('a,b\r\n1,2\r\n');
            expect(rows).toEqual([['a', 'b'], ['1', '2']]);
        });

        it('skips empty rows', () => {
            const rows = parseCSV('a,b\n\n1,2\n\n');
            expect(rows).toEqual([['a', 'b'], ['1', '2']]);
        });
    });

    describe('parseDate', () => {
        it('parses DD/MM/YYYY', () => {
            expect(parseDate('15/04/2026', 'DD/MM/YYYY')).toBe('2026-04-15');
            expect(parseDate('1/2/2026', 'DD/MM/YYYY')).toBe('2026-02-01');
        });

        it('parses DD/MM/YY', () => {
            expect(parseDate('15/04/26', 'DD/MM/YY')).toBe('2026-04-15');
            expect(parseDate('01/01/99', 'DD/MM/YY')).toBe('1999-01-01');
        });

        it('parses YYYY-MM-DD', () => {
            expect(parseDate('2026-04-15', 'YYYY-MM-DD')).toBe('2026-04-15');
        });

        it('returns null for invalid', () => {
            expect(parseDate('', 'DD/MM/YYYY')).toBeNull();
            expect(parseDate('abc', 'DD/MM/YYYY')).toBeNull();
        });
    });

    describe('parseAmount', () => {
        it('parses plain numbers', () => {
            expect(parseAmount('100')).toBe(100);
            expect(parseAmount('-50.5')).toBe(-50.5);
        });

        it('strips currency symbols', () => {
            expect(parseAmount('₪100')).toBe(100);
            expect(parseAmount('$1,234.56')).toBe(1234.56);
        });

        it('returns 0 for empty/invalid', () => {
            expect(parseAmount('')).toBe(0);
            expect(parseAmount('abc')).toBe(0);
        });
    });

    describe('detectBank', () => {
        it('detects Hapoalim', () => {
            expect(detectBank(['תאריך', 'תיאור', 'חובה', 'זכות', 'יתרה'])).toBe('hapoalim');
        });

        it('detects Leumi', () => {
            expect(detectBank(['תאריך ערך', 'תיאור', 'חובה', 'זכות'])).toBe('leumi');
        });

        it('detects Discount', () => {
            expect(detectBank(['תאריך', 'פרטים', 'חובה', 'זכות'])).toBe('discount');
        });

        it('detects Max', () => {
            expect(detectBank(['תאריך עסקה', 'שם בית העסק', 'סכום החיוב'])).toBe('max');
        });

        it('detects Cal', () => {
            expect(detectBank(['תאריך', 'שם בית עסק', 'סכום'])).toBe('cal');
        });

        it('detects Isracard', () => {
            expect(detectBank(['תאריך', 'שם בית העסק', 'סכום החיוב'])).toBe('isracard');
        });

        it('falls back to generic', () => {
            expect(detectBank(['date', 'amount', 'note'])).toBe('generic');
        });
    });

    describe('importCSV', () => {
        it('imports Hapoalim format', () => {
            const csv = 'תאריך,תיאור,חובה,זכות,יתרה\n15/04/2026,סופר,100,,900\n16/04/2026,משכורת,,5000,5900';
            const result = importCSV(csv);
            expect(result.bank).toBe('hapoalim');
            expect(result.rows).toHaveLength(2);
            expect(result.rows[0].type).toBe('expense');
            expect(result.rows[0].amount).toBe(100);
            expect(result.rows[1].type).toBe('income');
            expect(result.rows[1].amount).toBe(5000);
        });

        it('imports generic format', () => {
            const csv = 'date,description,amount\n2026-04-15,Grocery,-50\n2026-04-16,Salary,3000';
            const result = importCSV(csv, 'generic');
            expect(result.rows).toHaveLength(2);
            expect(result.rows[0].type).toBe('expense');
            expect(result.rows[1].type).toBe('income');
        });

        it('handles empty CSV', () => {
            const result = importCSV('header\n');
            expect(result.errors).toHaveLength(1);
        });

        it('skips rows with invalid dates', () => {
            const csv = 'date,description,amount\nbad,Grocery,-50\n2026-04-15,Ok,100';
            const result = importCSV(csv, 'generic');
            expect(result.rows).toHaveLength(1);
            expect(result.skipped).toBe(1);
        });

        it('imports credit card format (always expense)', () => {
            const csv = 'תאריך עסקה,שם בית העסק,סכום החיוב\n15/04/2026,קפה,25';
            const result = importCSV(csv);
            expect(result.bank).toBe('max');
            expect(result.rows[0].type).toBe('expense');
        });
    });

    describe('getBankProfiles', () => {
        it('returns all profiles', () => {
            const profiles = getBankProfiles();
            expect(profiles.length).toBeGreaterThanOrEqual(7);
        });

        it('getBankProfile returns specific profile', () => {
            const p = getBankProfile('hapoalim');
            expect(p.nameHe).toBe('בנק הפועלים');
        });
    });
});
