import { describe, it, expect } from 'vitest';
import { uid } from '../../../src/utils/uid.js';
import { sanitize, stripTags } from '../../../src/utils/sanitize.js';
import { isValidAmount, isValidDate, isValidString } from '../../../src/utils/validators.js';
import { formatCurrency, currencySymbol } from '../../../src/utils/currency.js';
import { today, daysUntil, isSameDay, startOfMonth } from '../../../src/utils/date.js';

describe('uid', () => {
    it('should generate unique IDs', () => {
        const a = uid();
        const b = uid();
        expect(a).not.toBe(b);
        expect(typeof a).toBe('string');
        expect(a.length).toBeGreaterThan(5);
    });
});

describe('sanitize', () => {
    it('should escape HTML entities', () => {
        expect(sanitize('<script>alert("xss")</script>')).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;');
    });

    it('should handle ampersands', () => {
        expect(sanitize('a & b')).toBe('a &amp; b');
    });

    it('should return safe strings untouched', () => {
        expect(sanitize('hello world')).toBe('hello world');
    });
});

describe('stripTags', () => {
    it('should strip HTML tags', () => {
        expect(stripTags('<b>bold</b>')).toBe('bold');
    });
});

describe('validators', () => {
    it('isValidAmount', () => {
        expect(isValidAmount(50)).toBe(true);
        expect(isValidAmount(0)).toBe(false);
        expect(isValidAmount(-1)).toBe(false);
        expect(isValidAmount(NaN)).toBe(false);
        expect(isValidAmount(Infinity)).toBe(false);
        expect(isValidAmount('50')).toBe(false);
    });

    it('isValidDate', () => {
        expect(isValidDate('2026-04-18')).toBe(true);
        expect(isValidDate('not-a-date')).toBe(false);
        expect(isValidDate(42)).toBe(false);
    });

    it('isValidString', () => {
        expect(isValidString('hello')).toBe(true);
        expect(isValidString('')).toBe(false);
        expect(isValidString('   ')).toBe(false);
        expect(isValidString('a'.repeat(201))).toBe(false);
    });
});

describe('currency', () => {
    it('should format ILS', () => {
        const result = formatCurrency(100, 'ILS');
        expect(result).toContain('100');
    });

    it('should return symbol', () => {
        expect(currencySymbol('ILS')).toBe('₪');
        expect(currencySymbol('USD')).toBe('$');
        expect(currencySymbol('EUR')).toBe('€');
    });
});

describe('date', () => {
    it('today() should return ISO date', () => {
        expect(today()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    it('daysUntil future date', () => {
        const future = new Date(Date.now() + 5 * 86_400_000).toISOString().slice(0, 10);
        expect(daysUntil(future)).toBeGreaterThanOrEqual(4);
        expect(daysUntil(future)).toBeLessThanOrEqual(6);
    });

    it('isSameDay', () => {
        expect(isSameDay('2026-04-18', '2026-04-18')).toBe(true);
        expect(isSameDay('2026-04-18', '2026-04-19')).toBe(false);
    });

    it('startOfMonth', () => {
        const som = startOfMonth();
        expect(som).toMatch(/^\d{4}-\d{2}-01$/);
    });
});
