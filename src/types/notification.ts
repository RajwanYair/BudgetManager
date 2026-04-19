/** Notification types and configuration */

export type NotificationType =
    | 'budget_warning'
    | 'streak_risk'
    | 'bill_due'
    | 'goal_milestone'
    | 'achievement'
    | 'weekly_summary';

export interface AppNotification {
    id: string;
    type: NotificationType;
    title: string;
    body: string;
    icon?: string;
    timestamp: number;
    read: boolean;
    actionUrl?: string;
}

export interface NotificationPreferences {
    enabled: boolean;
    budgetWarning: boolean;
    streakRisk: boolean;
    billDue: boolean;
    goalMilestone: boolean;
    achievement: boolean;
    weeklySummary: boolean;
    quietHoursStart: string; // "22:00"
    quietHoursEnd: string;   // "07:00"
}

export const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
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
