import { describe, it, expect } from 'vitest';
import { sanitize, stripTags, sanitizeInput, sanitizeNumber, isValidDate, sanitizeTags } from '../../../src/utils/sanitize.js';

describe('sanitize', () => {
    it('escapes HTML entities', () => {
        expect(sanitize('<script>alert("xss")</script>')).toBe(
            '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;',
        );
    });

    it('escapes ampersands', () => {
        expect(sanitize('A & B')).toBe('A &amp; B');
    });

    it('escapes backticks', () => {
        expect(sanitize('`code`')).toBe('&#96;code&#96;');
    });

    it('returns empty string for empty input', () => {
        expect(sanitize('')).toBe('');
    });

    it('passes through safe text', () => {
        expect(sanitize('Hello World 123')).toBe('Hello World 123');
    });
});

describe('stripTags', () => {
    it('removes HTML tags', () => {
        expect(stripTags('<b>bold</b> text')).toBe('bold text');
    });

    it('removes nested tags', () => {
        expect(stripTags('<div><p>nested</p></div>')).toBe('nested');
    });
});

describe('sanitizeInput', () => {
    it('trims and escapes', () => {
        expect(sanitizeInput('  <b>hello</b>  ')).toBe('&lt;b&gt;hello&lt;&#x2F;b&gt;');
    });

    it('truncates to maxLength', () => {
        expect(sanitizeInput('a'.repeat(600), 10)).toBe('a'.repeat(10));
    });
});

describe('sanitizeNumber', () => {
    it('parses valid number', () => {
        expect(sanitizeNumber('42')).toBe(42);
    });

    it('returns 0 for NaN', () => {
        expect(sanitizeNumber('abc')).toBe(0);
    });

    it('clamps to min', () => {
        expect(sanitizeNumber(-5, 0)).toBe(0);
    });

    it('clamps to max', () => {
        expect(sanitizeNumber(9999999, 0, 100)).toBe(100);
    });
});

describe('isValidDate', () => {
    it('returns true for valid date', () => {
        expect(isValidDate('2025-01-15')).toBe(true);
    });

    it('returns false for invalid format', () => {
        expect(isValidDate('not-a-date')).toBe(false);
    });

    it('returns false for empty string', () => {
        expect(isValidDate('')).toBe(false);
    });
});

describe('sanitizeTags', () => {
    it('deduplicates and escapes', () => {
        expect(sanitizeTags(['hello', '<xss>', 'hello', ''])).toEqual(['hello', '&lt;xss&gt;']);
    });

    it('trims whitespace', () => {
        expect(sanitizeTags(['  tag1  ', 'tag2'])).toEqual(['tag1', 'tag2']);
    });
});
