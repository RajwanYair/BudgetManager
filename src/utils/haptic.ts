/**
 * Haptic feedback utility — Vibration API for mobile.
 * Provides tactile feedback on key actions.
 */

export type HapticPattern = 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error';

const PATTERNS: Record<HapticPattern, number[]> = {
    light: [10],
    medium: [30],
    heavy: [50],
    success: [10, 50, 20],
    warning: [30, 50, 30],
    error: [50, 30, 50, 30, 50],
};

let _enabled = true;

export function setHapticEnabled(enabled: boolean): void {
    _enabled = enabled;
}

export function haptic(pattern: HapticPattern = 'light'): void {
    if (!_enabled) return;
    if (!('vibrate' in navigator)) return;
    try {
        navigator.vibrate(PATTERNS[pattern]);
    } catch { /* silent fail on unsupported devices */ }
}

/** Haptic on transaction add */
export function hapticAdd(): void {
    haptic('medium');
}

/** Haptic on achievement unlock */
export function hapticAchievement(): void {
    haptic('success');
}

/** Haptic on level up */
export function hapticLevelUp(): void {
    haptic('heavy');
}

/** Haptic on error/warning */
export function hapticWarning(): void {
    haptic('warning');
}
