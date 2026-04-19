import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock ui.ts
vi.mock('../../../src/core/ui.js', () => ({
    setTheme: vi.fn(),
}));

// Mock constants
vi.mock('../../../src/core/constants.js', () => ({
    STORAGE_KEYS: { THEME: 'bm_theme' },
}));

import {
    isDarkTime,
    parseTime,
    formatTime,
    isValidTime,
    nextTransition,
} from '../../../src/core/theme-scheduler.js';
import type { ThemeSchedule } from '../../../src/core/theme-scheduler.js';

describe('theme-scheduler', () => {
    beforeEach(() => {
        vi.clearAllMocks();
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

    it('parseTime converts HH:MM to minutes', () => {
        expect(parseTime('00:00')).toBe(0);
        expect(parseTime('01:30')).toBe(90);
        expect(parseTime('12:00')).toBe(720);
        expect(parseTime('23:59')).toBe(1439);
    });

    it('formatTime converts minutes to HH:MM', () => {
        expect(formatTime(0)).toBe('00:00');
        expect(formatTime(90)).toBe('01:30');
        expect(formatTime(720)).toBe('12:00');
        expect(formatTime(1439)).toBe('23:59');
    });

    it('isValidTime accepts valid times', () => {
        expect(isValidTime('00:00')).toBe(true);
        expect(isValidTime('23:59')).toBe(true);
        expect(isValidTime('12:30')).toBe(true);
    });

    it('isValidTime rejects invalid times', () => {
        expect(isValidTime('25:00')).toBe(false);
        expect(isValidTime('12:60')).toBe(false);
        expect(isValidTime('abc')).toBe(false);
        expect(isValidTime('1:30')).toBe(false);
    });

    it('isDarkTime cross-midnight: 22:00-07:00', () => {
        const schedule: ThemeSchedule = { enabled: true, darkFrom: '22:00', darkTo: '07:00' };

        // Mock 23:00 — should be dark
        vi.setSystemTime(new Date('2026-04-19T23:00:00'));
        expect(isDarkTime(schedule)).toBe(true);

        // Mock 03:00 — should be dark
        vi.setSystemTime(new Date('2026-04-20T03:00:00'));
        expect(isDarkTime(schedule)).toBe(true);

        // Mock 12:00 — should be light
        vi.setSystemTime(new Date('2026-04-19T12:00:00'));
        expect(isDarkTime(schedule)).toBe(false);

        // Mock 08:00 — should be light
        vi.setSystemTime(new Date('2026-04-19T08:00:00'));
        expect(isDarkTime(schedule)).toBe(false);

        vi.useRealTimers();
    });

    it('isDarkTime same-day: 08:00-20:00', () => {
        const schedule: ThemeSchedule = { enabled: true, darkFrom: '08:00', darkTo: '20:00' };

        // Mock 12:00 — should be dark
        vi.setSystemTime(new Date('2026-04-19T12:00:00'));
        expect(isDarkTime(schedule)).toBe(true);

        // Mock 21:00 — should be light
        vi.setSystemTime(new Date('2026-04-19T21:00:00'));
        expect(isDarkTime(schedule)).toBe(false);

        vi.useRealTimers();
    });

    it('nextTransition returns correct next change', () => {
        const schedule: ThemeSchedule = { enabled: true, darkFrom: '22:00', darkTo: '07:00' };

        // At 23:00 (dark) — next is 07:00 light
        vi.setSystemTime(new Date('2026-04-19T23:00:00'));
        const nxt = nextTransition(schedule);
        expect(nxt.time).toBe('07:00');
        expect(nxt.toDark).toBe(false);

        // At 12:00 (light) — next is 22:00 dark
        vi.setSystemTime(new Date('2026-04-19T12:00:00'));
        const nxt2 = nextTransition(schedule);
        expect(nxt2.time).toBe('22:00');
        expect(nxt2.toDark).toBe(true);

        vi.useRealTimers();
    });

    it('parseTime + formatTime roundtrip', () => {
        for (const time of ['00:00', '06:30', '12:00', '18:45', '23:59']) {
            expect(formatTime(parseTime(time))).toBe(time);
        }
    });
});
