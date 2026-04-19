import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('i18n parity', () => {
    const root = resolve(__dirname, '../../..');
    const he = JSON.parse(readFileSync(resolve(root, 'src/i18n/he.json'), 'utf8')) as Record<string, string>;
    const en = JSON.parse(readFileSync(resolve(root, 'src/i18n/en.json'), 'utf8')) as Record<string, string>;

    it('has same keys in both locales', () => {
        const heKeys = Object.keys(he).sort();
        const enKeys = Object.keys(en).sort();
        expect(heKeys).toEqual(enKeys);
    });

    it('has no empty values', () => {
        for (const [key, val] of Object.entries(he)) {
            expect(val, `he.json key "${key}" is empty`).not.toBe('');
        }
        for (const [key, val] of Object.entries(en)) {
            expect(val, `en.json key "${key}" is empty`).not.toBe('');
        }
    });

    it('has at least 50 keys', () => {
        expect(Object.keys(he).length).toBeGreaterThanOrEqual(50);
    });
});
