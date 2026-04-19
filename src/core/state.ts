import type { StoreState } from './store.js';
import { STORAGE_KEYS } from './constants.js';
import { DEFAULT_STORE } from './defaults.js';

/** Load a slice from localStorage, falling back to default */
function loadSlice<K extends keyof StoreState>(key: K): StoreState[K] {
    const storageKey = STORAGE_KEYS[key.toUpperCase() as keyof typeof STORAGE_KEYS];
    if (!storageKey) return DEFAULT_STORE[key];
    try {
        const raw = localStorage.getItem(storageKey);
        if (raw) return JSON.parse(raw) as StoreState[K];
    } catch { /* corrupt data — fall through */ }
    return DEFAULT_STORE[key];
}

/** Load full state from localStorage */
export function loadState(): StoreState {
    return {
        transactions: loadSlice('transactions'),
        budgets: loadSlice('budgets'),
        goals: loadSlice('goals'),
        gamification: loadSlice('gamification'),
        config: loadSlice('config'),
        recurringItems: loadSlice('recurringItems'),
        splits: loadSlice('splits'),
        friends: loadSlice('friends'),
    };
}

/** Save a single slice to localStorage */
export function saveSlice<K extends keyof StoreState>(key: K, value: StoreState[K]): void {
    const storageKey = STORAGE_KEYS[key.toUpperCase() as keyof typeof STORAGE_KEYS];
    if (!storageKey) return;
    try {
        localStorage.setItem(storageKey, JSON.stringify(value));
    } catch { /* quota exceeded — silent */ }
}

/** Clear all app data from localStorage */
export function clearState(): void {
    for (const key of Object.values(STORAGE_KEYS)) {
        localStorage.removeItem(key);
    }
}
