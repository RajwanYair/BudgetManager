import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('onboarding', () => {
    const store = new Map<string, string>();
    const mockLS = {
        getItem: vi.fn((key: string) => store.get(key) ?? null),
        setItem: vi.fn((key: string, val: string) => { store.set(key, val); }),
        removeItem: vi.fn((key: string) => { store.delete(key); }),
        clear: vi.fn(() => { store.clear(); }),
        get length() { return store.size; },
        key: vi.fn(() => null),
    };

    beforeEach(() => {
        store.clear();
        Object.defineProperty(globalThis, 'localStorage', { value: mockLS, writable: true, configurable: true });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('returns false when onboarding not done', async () => {
        const { isOnboardingDone } = await import('../../../src/sections/onboarding.js');
        expect(isOnboardingDone()).toBe(false);
    });

    it('returns true when onboarding done', async () => {
        store.set('bm_onboarding_done', 'true');
        const { isOnboardingDone } = await import('../../../src/sections/onboarding.js');
        expect(isOnboardingDone()).toBe(true);
    });
});
