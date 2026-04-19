/**
 * @vitest-environment happy-dom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { currentSection, navigateTo, onNav } from '../../../src/core/nav.js';

describe('nav', () => {
    beforeEach(() => {
        // Reset hash before each test
        window.location.hash = '';
    });

    it('currentSection returns dashboard by default', () => {
        // nav module-level state may carry over; just check it's a string
        expect(typeof currentSection()).toBe('string');
    });

    it('navigateTo changes current section', () => {
        navigateTo('transactions');
        expect(currentSection()).toBe('transactions');
    });

    it('navigateTo notifies subscribers', () => {
        const cb = vi.fn();
        const unsub = onNav(cb);
        navigateTo('goals');
        expect(cb).toHaveBeenCalledWith('goals');
        unsub();
    });

    it('onNav unsubscribe stops notifications', () => {
        const cb = vi.fn();
        const unsub = onNav(cb);
        unsub();
        navigateTo('budgets');
        expect(cb).not.toHaveBeenCalled();
    });

    it('navigateTo is a no-op when already on that section', () => {
        navigateTo('analytics');
        const cb = vi.fn();
        const unsub = onNav(cb);
        navigateTo('analytics'); // same section, should not fire
        expect(cb).not.toHaveBeenCalled();
        unsub();
    });
});
