import { describe, it, expect, beforeEach } from 'vitest';
import { createStore, storeGet, storeSet, storeSubscribe, storeSnapshot } from '../../../src/core/store.js';
import { DEFAULT_STORE } from '../../../src/core/defaults.js';

describe('store', () => {
    beforeEach(() => {
        createStore({ ...DEFAULT_STORE });
    });

    it('should initialize with default state', () => {
        expect(storeGet('transactions')).toEqual([]);
        expect(storeGet('gamification').level).toBe(1);
    });

    it('should update state via storeSet', () => {
        storeSet('transactions', [{ id: '1', date: '2026-01-01', amount: 50, type: 'expense', category: 'food', note: '', tags: [], recurring: false }]);
        expect(storeGet('transactions')).toHaveLength(1);
    });

    it('should notify subscribers on change', () => {
        let called = false;
        storeSubscribe('transactions', () => { called = true; });
        storeSet('transactions', []);
        expect(called).toBe(true);
    });

    it('should unsubscribe correctly', () => {
        let count = 0;
        const unsub = storeSubscribe('transactions', () => { count++; });
        storeSet('transactions', []);
        expect(count).toBe(1);
        unsub();
        storeSet('transactions', []);
        expect(count).toBe(1);
    });

    it('should return snapshot', () => {
        const snap = storeSnapshot();
        expect(snap.transactions).toEqual([]);
        expect(snap.config.currency).toBe('ILS');
    });
});
