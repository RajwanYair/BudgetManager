/**
 * Notification service — SW-based push notifications for budget alerts.
 * Handles permission requests, scheduling, and notification display.
 */

import type {
    AppNotification,
    NotificationType,
    NotificationPreferences,
} from '../types/notification.js';

const PREFS_KEY = 'bm_notification_prefs';
const LOG_KEY = 'bm_notifications';

let _prefs: NotificationPreferences = {
    enabled: false,
    budgetWarning: true,
    streakRisk: true,
    billDue: true,
    goalMilestone: true,
    achievement: true,
    weeklySummary: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
};

let _log: AppNotification[] = [];

/** Initialize notification service — load prefs from localStorage */
export function initNotifications(): void {
    _loadPrefs();
    _loadLog();
}

/** Request notification permission */
export async function requestPermission(): Promise<boolean> {
    if (!('Notification' in globalThis)) return false;
    if (Notification.permission === 'granted') {
        _prefs.enabled = true;
        _savePrefs();
        return true;
    }
    if (Notification.permission === 'denied') return false;
    const result = await Notification.requestPermission();
    const granted = result === 'granted';
    _prefs.enabled = granted;
    _savePrefs();
    return granted;
}

/** Check if notifications are supported and permitted */
export function isPermitted(): boolean {
    return 'Notification' in globalThis && Notification.permission === 'granted';
}

/** Send a notification (in-app + SW push) */
export function notify(
    type: NotificationType,
    title: string,
    body: string,
    icon?: string,
    actionUrl?: string,
): AppNotification | null {
    if (!_prefs.enabled) return null;
    if (!_isTypeEnabled(type)) return null;
    if (_isQuietHours()) return null;

    const notif: AppNotification = {
        id: crypto.randomUUID(),
        type,
        title,
        body,
        icon,
        timestamp: Date.now(),
        read: false,
        actionUrl,
    };

    _log.unshift(notif);
    if (_log.length > 100) _log = _log.slice(0, 100);
    _saveLog();

    // Show browser notification if permitted
    if (isPermitted()) {
        _showBrowserNotification(title, body, icon);
    }

    return notif;
}

/** Mark notification as read */
export function markRead(id: string): void {
    const n = _log.find(n => n.id === id);
    if (n) {
        n.read = true;
        _saveLog();
    }
}

/** Mark all as read */
export function markAllRead(): void {
    for (const n of _log) n.read = true;
    _saveLog();
}

/** Get unread count */
export function unreadCount(): number {
    return _log.filter(n => !n.read).length;
}

/** Get notification log */
export function getLog(): readonly AppNotification[] {
    return _log;
}

/** Clear notification log */
export function clearLog(): void {
    _log = [];
    _saveLog();
}

/** Get preferences */
export function getPrefs(): NotificationPreferences {
    return { ..._prefs };
}

/** Update preferences */
export function setPrefs(updates: Partial<NotificationPreferences>): void {
    _prefs = { ..._prefs, ...updates };
    _savePrefs();
}

/* ── Budget warning notification ── */
export function notifyBudgetWarning(category: string, percentUsed: number): AppNotification | null {
    const emoji = percentUsed >= 100 ? '🚨' : '⚠️';
    return notify(
        'budget_warning',
        `${emoji} ${category}`,
        percentUsed >= 100
            ? `חריגה מהתקציב! הוצאת ${percentUsed.toFixed(0)}%`
            : `הגעת ל-${percentUsed.toFixed(0)}% מהתקציב`,
        emoji,
        '#budgets',
    );
}

/* ── Streak risk notification ── */
export function notifyStreakRisk(currentStreak: number): AppNotification | null {
    return notify(
        'streak_risk',
        '🔥 הרצף שלך בסכנה!',
        `רצף של ${currentStreak} ימים — אל תשבור אותו! פתח את האפליקציה`,
        '🔥',
        '#dashboard',
    );
}

/* ── Bill due notification ── */
export function notifyBillDue(name: string, amount: number, daysUntil: number): AppNotification | null {
    return notify(
        'bill_due',
        '📅 תשלום קרב',
        `${name} (₪${amount}) בעוד ${daysUntil} ימים`,
        '📅',
        '#recurring',
    );
}

/* ── Goal milestone notification ── */
export function notifyGoalMilestone(goalName: string, percent: number): AppNotification | null {
    return notify(
        'goal_milestone',
        '🎯 אבן דרך ביעד!',
        `${goalName} — הגעת ל-${percent}%!`,
        '🎯',
        '#goals',
    );
}

/* ── Internal helpers ── */

function _isTypeEnabled(type: NotificationType): boolean {
    switch (type) {
        case 'budget_warning': return _prefs.budgetWarning;
        case 'streak_risk': return _prefs.streakRisk;
        case 'bill_due': return _prefs.billDue;
        case 'goal_milestone': return _prefs.goalMilestone;
        case 'achievement': return _prefs.achievement;
        case 'weekly_summary': return _prefs.weeklySummary;
        default: return true;
    }
}

function _isQuietHours(): boolean {
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const start = _prefs.quietHoursStart;
    const end = _prefs.quietHoursEnd;

    if (start <= end) {
        return current >= start && current < end;
    }
    // Wraps midnight: e.g. 22:00 to 07:00
    return current >= start || current < end;
}

function _showBrowserNotification(title: string, body: string, icon?: string): void {
    try {
        const n = new Notification(title, {
            body,
            icon: icon ?? '/BudgetManager/icons/icon-192.png',
            badge: '/BudgetManager/icons/icon-192.png',
            tag: 'budget-manager',
        });
        n.onclick = () => {
            globalThis.focus();
            n.close();
        };
    } catch { /* SW context or non-secure context */ }
}

function _loadPrefs(): void {
    try {
        const raw = localStorage.getItem(PREFS_KEY);
        if (raw) _prefs = { ..._prefs, ...JSON.parse(raw) as Partial<NotificationPreferences> };
    } catch { /* corrupt */ }
}

function _savePrefs(): void {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(_prefs)); } catch { /* quota */ }
}

function _loadLog(): void {
    try {
        const raw = localStorage.getItem(LOG_KEY);
        if (raw) _log = JSON.parse(raw) as AppNotification[];
    } catch { /* corrupt */ }
}

function _saveLog(): void {
    try { localStorage.setItem(LOG_KEY, JSON.stringify(_log)); } catch { /* quota */ }
}
