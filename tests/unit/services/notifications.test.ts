import { describe, it, expect, beforeEach, vi } from 'vitest';

let notifService: typeof import('../../../src/services/notifications.js');

describe('notification service', () => {
    beforeEach(async () => {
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
        vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid-' + Math.random().toString(36).slice(2) });
        vi.stubGlobal('Notification', Object.assign(
            class { onclick: (() => void) | null = null; close() {} },
            { permission: 'denied', requestPermission: vi.fn().mockResolvedValue('denied') },
        ));
        vi.resetModules();
        notifService = await import('../../../src/services/notifications.js');
        notifService.initNotifications();
    });

    it('initNotifications loads prefs', () => {
        const prefs = notifService.getPrefs();
        expect(prefs.enabled).toBe(false);
        expect(prefs.budgetWarning).toBe(true);
    });

    it('isPermitted returns false when denied', () => {
        expect(notifService.isPermitted()).toBe(false);
    });

    it('requestPermission returns false when denied', async () => {
        const result = await notifService.requestPermission();
        expect(result).toBe(false);
    });

    it('requestPermission returns true when granted', async () => {
        (globalThis.Notification as unknown as { permission: string }).permission = 'default';
        (Notification.requestPermission as ReturnType<typeof vi.fn>).mockResolvedValue('granted');
        const result = await notifService.requestPermission();
        expect(result).toBe(true);
        expect(notifService.getPrefs().enabled).toBe(true);
    });

    it('notify returns null when disabled', () => {
        const result = notifService.notify('budget_warning', 'Test', 'Body');
        expect(result).toBeNull();
    });

    it('notify creates notification when enabled', () => {
        notifService.setPrefs({ enabled: true });
        const result = notifService.notify('budget_warning', 'Test', 'Body');
        expect(result).toBeTruthy();
        expect(result!.title).toBe('Test');
        expect(result!.type).toBe('budget_warning');
        expect(result!.read).toBe(false);
    });

    it('markRead marks a notification', () => {
        notifService.setPrefs({ enabled: true });
        const n = notifService.notify('budget_warning', 'Test', 'Body')!;
        notifService.markRead(n.id);
        expect(notifService.getLog()[0]!.read).toBe(true);
    });

    it('markAllRead marks all notifications', () => {
        notifService.setPrefs({ enabled: true });
        notifService.notify('budget_warning', 'A', 'A');
        notifService.notify('streak_risk', 'B', 'B');
        notifService.markAllRead();
        expect(notifService.unreadCount()).toBe(0);
    });

    it('unreadCount tracks correctly', () => {
        notifService.setPrefs({ enabled: true });
        notifService.notify('budget_warning', 'A', 'A');
        notifService.notify('streak_risk', 'B', 'B');
        expect(notifService.unreadCount()).toBe(2);
    });

    it('clearLog empties the log', () => {
        notifService.setPrefs({ enabled: true });
        notifService.notify('budget_warning', 'A', 'A');
        notifService.clearLog();
        expect(notifService.getLog().length).toBe(0);
    });

    it('setPrefs updates and persists', () => {
        notifService.setPrefs({ enabled: true, budgetWarning: false });
        const prefs = notifService.getPrefs();
        expect(prefs.enabled).toBe(true);
        expect(prefs.budgetWarning).toBe(false);
    });

    it('notify skips disabled types', () => {
        notifService.setPrefs({ enabled: true, budgetWarning: false });
        const result = notifService.notify('budget_warning', 'Test', 'Body');
        expect(result).toBeNull();
    });

    it('notifyBudgetWarning creates warning', () => {
        notifService.setPrefs({ enabled: true });
        const result = notifService.notifyBudgetWarning('food', 90);
        expect(result).toBeTruthy();
        expect(result!.type).toBe('budget_warning');
    });

    it('notifyStreakRisk creates streak alert', () => {
        notifService.setPrefs({ enabled: true });
        const result = notifService.notifyStreakRisk(7);
        expect(result).toBeTruthy();
        expect(result!.body).toContain('7');
    });

    it('notifyBillDue creates bill alert', () => {
        notifService.setPrefs({ enabled: true });
        const result = notifService.notifyBillDue('Netflix', 50, 2);
        expect(result).toBeTruthy();
        expect(result!.body).toContain('Netflix');
    });

    it('notifyGoalMilestone creates milestone alert', () => {
        notifService.setPrefs({ enabled: true });
        const result = notifService.notifyGoalMilestone('Vacation', 50);
        expect(result).toBeTruthy();
        expect(result!.body).toContain('50%');
    });

    it('log is capped at 100 entries', () => {
        notifService.setPrefs({ enabled: true });
        for (let i = 0; i < 120; i++) {
            notifService.notify('budget_warning', `Test ${i}`, 'Body');
        }
        expect(notifService.getLog().length).toBe(100);
    });
});
