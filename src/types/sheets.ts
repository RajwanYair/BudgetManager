/** Google Sheets sync types */

export interface SheetRow {
    rowIndex?: number;
}

export interface SheetTransaction extends SheetRow {
    id: string;
    date: string;
    amount: number;
    category: string;
    type: 'income' | 'expense';
    note: string;
    recurring: boolean;
    tags: string;
}

export interface SheetBudget extends SheetRow {
    id: string;
    category: string;
    limit: number;
    period: 'weekly' | 'monthly';
    rollover: boolean;
}

export interface SheetGoal extends SheetRow {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    icon: string;
    status: 'active' | 'completed' | 'abandoned';
}

export interface SheetConfig extends SheetRow {
    key: string;
    value: string;
}

export interface SheetGamification extends SheetRow {
    userId: string;
    xp: number;
    level: number;
    streak: number;
    lastActive: string;
    achievements: string; // JSON
}

export type SyncStatus = 'connected' | 'syncing' | 'offline' | 'error';

export interface SyncState {
    status: SyncStatus;
    lastSync: number;
    pendingWrites: number;
    error?: string;
}

export interface QueuedWrite {
    id: string;
    tab: string;
    action: 'create' | 'update' | 'delete';
    payload: Record<string, unknown>;
    timestamp: number;
    retries: number;
}

export interface SheetsConfig {
    scriptUrl: string;
    spreadsheetId: string;
    syncIntervalMs: number;
}

export const DEFAULT_SHEETS_CONFIG: SheetsConfig = {
    scriptUrl: '',
    spreadsheetId: '',
    syncIntervalMs: 30_000,
};

export const DEFAULT_SYNC_STATE: SyncState = {
    status: 'offline',
    lastSync: 0,
    pendingWrites: 0,
};
