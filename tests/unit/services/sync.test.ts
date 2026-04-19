// @vitest-environment happy-dom

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock fetch, navigator.onLine, indexedDB, crypto
const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);
vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid-1234' });

// Minimal IDB mock
const idbStore = new Map<string, unknown>();
const mockIDB = {
    open: vi.fn(() => {
        const req = {
            result: {
                objectStoreNames: { contains: () => true },
                createObjectStore: vi.fn(),
                transaction: () => ({
                    objectStore: () => ({
                        clear: vi.fn(),
                        put: vi.fn((v: unknown) => { idbStore.set((v as { id: string }).id, v); }),
                        getAll: (() => {
                            const r = { onsuccess: null as (() => void) | null, onerror: null as (() => void) | null, result: [] as unknown[] };
                            queueMicrotask(() => {
                                r.result = [...idbStore.values()];
                                r.onsuccess?.();
                            });
                            return r;
                        })(),
                    }),
                }),
                close: vi.fn(),
            },
            onsuccess: null as ((ev: unknown) => void) | null,
            onerror: null as ((ev: unknown) => void) | null,
            onupgradeneeded: null as ((ev: unknown) => void) | null,
        };
        queueMicrotask(() => req.onsuccess?.({}));
        return req;
    }),
};
vi.stubGlobal('indexedDB', mockIDB);

describe('sheets service', () => {
    beforeEach(() => {
        vi.resetModules();
        mockFetch.mockReset();
        idbStore.clear();
    });

    afterEach(async () => {
        const { destroySheets } = await import('../../../src/services/sheets.js');
        destroySheets();
    });

    it('fetchTab returns empty array when no scriptUrl', async () => {
        const { fetchTab, initSheets } = await import('../../../src/services/sheets.js');
        initSheets({});
        const rows = await fetchTab('Transactions');
        expect(rows).toEqual([]);
    });

    it('queueWrite adds to pending writes count', async () => {
        const { queueWrite, getSyncState, initSheets } = await import('../../../src/services/sheets.js');
        initSheets({ scriptUrl: 'https://example.com/exec' });
        queueWrite('Transactions', 'create', { id: '1', amount: 100 });
        expect(getSyncState().pendingWrites).toBe(1);
    });

    it('fetchTab calls fetch with correct URL', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ rows: [{ id: '1', amount: 50 }] }),
        });

        const { fetchTab, initSheets } = await import('../../../src/services/sheets.js');
        initSheets({ scriptUrl: 'https://example.com/exec' });
        const rows = await fetchTab('Transactions');

        expect(mockFetch).toHaveBeenCalledWith(
            'https://example.com/exec?action=read&tab=Transactions',
            undefined,
        );
        expect(rows).toEqual([{ id: '1', amount: 50 }]);
    });

    it('flushQueue sends batch POST', async () => {
        mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({ results: [] }) });

        const { queueWrite, flushQueue, initSheets, getSyncState } = await import('../../../src/services/sheets.js');
        initSheets({ scriptUrl: 'https://example.com/exec' });
        queueWrite('Transactions', 'create', { id: '1' });

        await flushQueue();

        expect(mockFetch).toHaveBeenCalledWith(
            'https://example.com/exec',
            expect.objectContaining({ method: 'POST' }),
        );
        expect(getSyncState().pendingWrites).toBe(0);
    });

    it('getSyncState returns offline when no url configured', async () => {
        const { initSheets, getSyncState } = await import('../../../src/services/sheets.js');
        initSheets({});
        expect(getSyncState().status).toBe('offline');
    });
});

describe('auth service', () => {
    beforeEach(() => {
        vi.resetModules();
        const store = new Map<string, string>();
        vi.stubGlobal('localStorage', {
            getItem: vi.fn((k: string) => store.get(k) ?? null),
            setItem: vi.fn((k: string, v: string) => store.set(k, v)),
            removeItem: vi.fn((k: string) => store.delete(k)),
        });
    });

    afterEach(async () => {
        const { destroySheets } = await import('../../../src/services/sheets.js');
        destroySheets();
    });

    it('initAuth creates user ID', async () => {
        const { initAuth, getUserId } = await import('../../../src/services/auth.js');
        initAuth();
        expect(getUserId()).toBe('test-uuid-1234');
    });

    it('isAuthenticated returns true in local mode', async () => {
        const { initAuth, isAuthenticated } = await import('../../../src/services/auth.js');
        initAuth();
        expect(isAuthenticated()).toBe(true);
    });

    it('setGoogleToken switches to google mode', async () => {
        const { initAuth, setGoogleToken, getAuth } = await import('../../../src/services/auth.js');
        initAuth();
        setGoogleToken('abc123', 3600_000);
        expect(getAuth().mode).toBe('google');
        expect(getAuth().token).toBe('abc123');
    });

    it('signOut reverts to local mode', async () => {
        const { initAuth, setGoogleToken, signOut, getAuth } = await import('../../../src/services/auth.js');
        initAuth();
        setGoogleToken('abc', 3600_000);
        signOut();
        expect(getAuth().mode).toBe('local');
        expect(getAuth().token).toBeNull();
    });
});
