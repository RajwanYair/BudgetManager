import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    addCategory, removeCategory, updateCategory, reorderCategories,
    getCategoriesByType, loadCustomCategories, saveCustomCategories,
} from '../../../src/engine/category-engine.js';
import type { CustomCategory } from '../../../src/engine/category-engine.js';

describe('category-engine', () => {
    beforeEach(() => {
        vi.stubGlobal('crypto', { randomUUID: () => 'cat-' + Math.random().toString(36).slice(2) });
        vi.stubGlobal('localStorage', (() => {
            const m = new Map<string, string>();
            return {
                getItem: (k: string) => m.get(k) ?? null,
                setItem: (k: string, v: string) => m.set(k, v),
                removeItem: (k: string) => m.delete(k),
                clear: () => m.clear(),
                get length() { return m.size; },
                key: () => null,
            };
        })());
    });

    it('addCategory creates new category', () => {
        const cats = addCategory([], { name: 'Pet', nameHe: 'חיות', emoji: '🐕', type: 'expense', color: '#4CAF50' });
        expect(cats).toHaveLength(1);
        expect(cats[0].name).toBe('Pet');
        expect(cats[0].sortOrder).toBe(0);
    });

    it('removeCategory removes by id', () => {
        let cats = addCategory([], { name: 'A', nameHe: 'א', emoji: '📦', type: 'expense', color: '#fff' });
        const id = cats[0].id;
        cats = removeCategory(cats, id);
        expect(cats).toHaveLength(0);
    });

    it('updateCategory patches fields', () => {
        let cats = addCategory([], { name: 'A', nameHe: 'א', emoji: '📦', type: 'expense', color: '#fff' });
        const id = cats[0].id;
        cats = updateCategory(cats, id, { name: 'B' });
        expect(cats[0].name).toBe('B');
        expect(cats[0].id).toBe(id);
    });

    it('reorderCategories reorders by id list', () => {
        let cats = addCategory([], { name: 'A', nameHe: 'א', emoji: '📦', type: 'expense', color: '#fff' });
        cats = addCategory(cats, { name: 'B', nameHe: 'ב', emoji: '📦', type: 'expense', color: '#fff' });
        const [a, b] = cats;
        cats = reorderCategories(cats, [b.id, a.id]);
        expect(cats[0].name).toBe('B');
        expect(cats[0].sortOrder).toBe(0);
        expect(cats[1].sortOrder).toBe(1);
    });

    it('getCategoriesByType filters and sorts', () => {
        let cats = addCategory([], { name: 'Expense1', nameHe: '', emoji: '📦', type: 'expense', color: '#fff' });
        cats = addCategory(cats, { name: 'Income1', nameHe: '', emoji: '💰', type: 'income', color: '#fff' });
        cats = addCategory(cats, { name: 'Expense2', nameHe: '', emoji: '📦', type: 'expense', color: '#fff' });
        expect(getCategoriesByType(cats, 'expense')).toHaveLength(2);
        expect(getCategoriesByType(cats, 'income')).toHaveLength(1);
    });

    it('loadCustomCategories returns empty for no data', () => {
        expect(loadCustomCategories()).toEqual([]);
    });

    it('saveCustomCategories + loadCustomCategories roundtrip', () => {
        const cats = addCategory([], { name: 'Test', nameHe: 'ט', emoji: '🧪', type: 'expense', color: '#000' });
        saveCustomCategories(cats);
        const loaded = loadCustomCategories();
        expect(loaded).toHaveLength(1);
        expect(loaded[0].name).toBe('Test');
    });
});
