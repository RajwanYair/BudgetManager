import { STORAGE_KEYS } from './constants.js';

export function isOnboardingDone(): boolean {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE) === 'true';
}

export function markOnboardingDone(): void {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true');
}
