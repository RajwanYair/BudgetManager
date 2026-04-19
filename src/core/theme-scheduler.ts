/**
 * Theme scheduler — automatic dark/light mode based on time of day.
 * Checks a schedule window and applies the appropriate theme.
 */

import { STORAGE_KEYS } from './constants.js';
import { setTheme } from './ui.js';

export interface ThemeSchedule {
    enabled: boolean;
    darkFrom: string;  // "HH:MM" — start of dark mode
    darkTo: string;    // "HH:MM" — end of dark mode (next morning)
}

const SCHEDULE_KEY = 'bm_theme_schedule';
let _schedule: ThemeSchedule = { enabled: false, darkFrom: '20:00', darkTo: '07:00' };
let _intervalId: ReturnType<typeof setInterval> | null = null;

/** Load theme schedule and start auto-checking */
export function initThemeScheduler(): void {
    _loadSchedule();
    if (_schedule.enabled) {
        _applySchedule();
        _startInterval();
    }
}

/** Get current schedule */
export function getSchedule(): ThemeSchedule {
    return { ..._schedule };
}

/** Set schedule and persist */
export function setSchedule(schedule: Partial<ThemeSchedule>): void {
    _schedule = { ..._schedule, ...schedule };
    _saveSchedule();

    if (_schedule.enabled) {
        _applySchedule();
        _startInterval();
    } else {
        _stopInterval();
        // Revert to stored user preference
        const stored = localStorage.getItem(STORAGE_KEYS.THEME) as 'light' | 'dark' | 'amoled' | 'auto' | null;
        setTheme(stored ?? 'auto');
    }
}

/** Check if it's currently dark time */
export function isDarkTime(schedule?: ThemeSchedule): boolean {
    const s = schedule ?? _schedule;
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    return _isInRange(current, s.darkFrom, s.darkTo);
}

/** Parse HH:MM to minutes since midnight */
export function parseTime(time: string): number {
    const [h, m] = time.split(':').map(Number);
    return (h ?? 0) * 60 + (m ?? 0);
}

/** Format minutes since midnight to HH:MM */
export function formatTime(minutes: number): string {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** Validate a time string format HH:MM */
export function isValidTime(time: string): boolean {
    return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
}

/** Get next transition time (dark→light or light→dark) */
export function nextTransition(schedule?: ThemeSchedule): { time: string; toDark: boolean } {
    const s = schedule ?? _schedule;
    const dark = isDarkTime(s);
    return {
        time: dark ? s.darkTo : s.darkFrom,
        toDark: !dark,
    };
}

/* ── Internal ── */

function _isInRange(current: string, from: string, to: string): boolean {
    if (from <= to) {
        // Same-day range: e.g. 08:00 to 20:00
        return current >= from && current < to;
    }
    // Cross-midnight range: e.g. 20:00 to 07:00
    return current >= from || current < to;
}

function _applySchedule(): void {
    if (!_schedule.enabled) return;
    const theme = isDarkTime() ? 'dark' : 'light';
    setTheme(theme);
}

function _startInterval(): void {
    _stopInterval();
    // Check every minute
    _intervalId = setInterval(() => _applySchedule(), 60_000);
}

function _stopInterval(): void {
    if (_intervalId !== null) {
        clearInterval(_intervalId);
        _intervalId = null;
    }
}

function _loadSchedule(): void {
    try {
        const raw = localStorage.getItem(SCHEDULE_KEY);
        if (raw) _schedule = { ..._schedule, ...JSON.parse(raw) as Partial<ThemeSchedule> };
    } catch { /* corrupt */ }
}

function _saveSchedule(): void {
    try { localStorage.setItem(SCHEDULE_KEY, JSON.stringify(_schedule)); } catch { /* quota */ }
}
