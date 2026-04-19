import { describe, it, expect, vi, beforeEach } from 'vitest';
import { isOnboardingDone, markOnboardingDone } from '../../../src/core/onboarding-state.js';

describe('onboarding-state', () => {
    const store = new Map<string, string>();

    beforeEach(() => {
        store.clear();
        vi.stubGlobal('localStorage', {
            getItem: (key: string) => store.get(key) ?? null,
            setItem: (key: string, val: string) => { store.set(key, val); },
            removeItem: (key: string) => { store.delete(key); },
            clear: () => { store.clear(); },
            get length() { return store.size; },
            key: () => null,
        });
    });

    it('returns false when onboarding not done', () => {
        expect(isOnboardingDone()).toBe(false);
    });

    it('returns true when onboarding done', () => {
        store.set('bm_onboarding_done', 'true');
        expect(isOnboardingDone()).toBe(true);
    });

    it('markOnboardingDone sets the flag', () => {
        markOnboardingDone();
        expect(isOnboardingDone()).toBe(true);
    });
});
