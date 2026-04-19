/**
 * Google Sheets sync service.
 * Handles read/write queue, debounced writes, and exponential backoff retry.
 */
import type {
    QueuedWrite,
    SyncState,
    SyncStatus,
    SheetsConfig,
} from '../types/sheets.js';

let _config: SheetsConfig = { scriptUrl: '', spreadsheetId: '', syncIntervalMs: 30_000 };
let _state: SyncState = { status: 'offline', lastSync: 0, pendingWrites: 0 };
let _queue: QueuedWrite[] = [];
let _syncTimer: ReturnType<typeof setInterval> | null = null;
let _flushTimer: ReturnType<typeof setTimeout> | null = null;
const DEBOUNCE_MS = 2_000;
const MAX_RETRIES = 5;
const IDB_STORE = 'bm_sync_queue';
const IDB_NAME = 'BudgetManagerSync';

type SyncListener = (state: SyncState) => void;
const _listeners: SyncListener[] = [];

/* ── Public API ── */

export function initSheets(config: Partial<SheetsConfig>): void {
    _config = { ..._config, ...config };
    if (!_config.scriptUrl) {
        _state = { status: 'offline', lastSync: 0, pendingWrites: 0 };
        _notify();
        return;
    }
    void _loadQueue().then(() => {
        _state.pendingWrites = _queue.length;
        _state.status = navigator.onLine ? 'connected' : 'offline';
        _notify();
        _startAutoSync();
    });

    window.addEventListener('online', () => {
        _state.status = 'connected';
        _notify();
        void flushQueue();
    });
    window.addEventListener('offline', () => {
        _state.status = 'offline';
        _notify();
    });
}

export function getSyncState(): SyncState {
    return { ..._state };
}

export function onSyncChange(fn: SyncListener): void {
    _listeners.push(fn);
}

/** Fetch all rows from a tab */
export async function fetchTab<T>(tab: string): Promise<T[]> {
    if (!_config.scriptUrl) return [];
    _setStatus('syncing');
    try {
        const url = `${_config.scriptUrl}?action=read&tab=${encodeURIComponent(tab)}`;
        const res = await _fetchWithBackoff(url);
        const data = (await res.json()) as { rows: T[] };
        _state.lastSync = Date.now();
        _setStatus('connected');
        return data.rows ?? [];
    } catch (err) {
        _setStatus('error', (err as Error).message);
        return [];
    }
}

/** Queue a write operation (debounced, persisted to IDB) */
export function queueWrite(tab: string, action: QueuedWrite['action'], payload: Record<string, unknown>): void {
    const write: QueuedWrite = {
        id: crypto.randomUUID(),
        tab,
        action,
        payload,
        timestamp: Date.now(),
        retries: 0,
    };
    _queue.push(write);
    _state.pendingWrites = _queue.length;
    _notify();
    void _persistQueue();
    _scheduleFlush();
}

/** Flush all queued writes to the server */
export async function flushQueue(): Promise<void> {
    if (!_config.scriptUrl || _queue.length === 0) return;
    if (!navigator.onLine) return;

    _setStatus('syncing');
    const batch = [..._queue];
    _queue = [];

    try {
        const res = await _fetchWithBackoff(_config.scriptUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'batch', writes: batch }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        _state.pendingWrites = _queue.length;
        _state.lastSync = Date.now();
        _setStatus('connected');
        void _persistQueue();
    } catch (err) {
        // Re-queue failed writes with incremented retry count
        for (const write of batch) {
            if (write.retries < MAX_RETRIES) {
                write.retries++;
                _queue.push(write);
            }
        }
        _state.pendingWrites = _queue.length;
        _setStatus('error', (err as Error).message);
        void _persistQueue();
    }
}

/** Stop sync */
export function destroySheets(): void {
    if (_syncTimer) clearInterval(_syncTimer);
    if (_flushTimer) clearTimeout(_flushTimer);
    _syncTimer = null;
    _flushTimer = null;
}

/* ── Private ── */

function _setStatus(status: SyncStatus, error?: string): void {
    _state.status = status;
    _state.error = error;
    _notify();
}

function _notify(): void {
    for (const fn of _listeners) fn({ ..._state });
}

function _scheduleFlush(): void {
    if (_flushTimer) clearTimeout(_flushTimer);
    _flushTimer = setTimeout(() => void flushQueue(), DEBOUNCE_MS);
}

function _startAutoSync(): void {
    if (_syncTimer) clearInterval(_syncTimer);
    _syncTimer = setInterval(() => {
        if (_queue.length > 0 && navigator.onLine) {
            void flushQueue();
        }
    }, _config.syncIntervalMs);
}

/** Fetch with exponential backoff (3 attempts) */
async function _fetchWithBackoff(url: string, init?: RequestInit): Promise<Response> {
    let delay = 1000;
    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            const res = await fetch(url, init);
            if (res.ok || res.status < 500) return res;
            throw new Error(`HTTP ${res.status}`);
        } catch (err) {
            if (attempt === 2) throw err;
            await new Promise((r) => setTimeout(r, delay));
            delay *= 2;
        }
    }
    throw new Error('Unreachable');
}

/* ── IndexedDB Queue Persistence ── */

function _openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function _persistQueue(): Promise<void> {
    try {
        const db = await _openDB();
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        store.clear();
        for (const item of _queue) store.put(item);
        db.close();
    } catch { /* silently fail — data stays in memory */ }
}

async function _loadQueue(): Promise<void> {
    try {
        const db = await _openDB();
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const req = store.getAll();
        return new Promise((resolve) => {
            req.onsuccess = () => {
                _queue = req.result as QueuedWrite[];
                db.close();
                resolve();
            };
            req.onerror = () => {
                db.close();
                resolve();
            };
        });
    } catch {
        _queue = [];
    }
}
