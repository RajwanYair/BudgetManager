import type { AppConfig } from '../types/config.js';
import { DEFAULT_CONFIG } from '../types/config.js';
import { STORAGE_KEYS } from './constants.js';

/** Load config from localStorage */
export function loadConfig(): AppConfig {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.CONFIG);
        if (raw) {
            const parsed = JSON.parse(raw) as Partial<AppConfig>;
            return { ...DEFAULT_CONFIG, ...parsed };
        }
    } catch { /* corrupt — fall through */ }
    return { ...DEFAULT_CONFIG };
}

/** Save config to localStorage */
export function saveConfig(config: AppConfig): void {
    try {
        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
    } catch { /* quota exceeded */ }
}

/** Validate imported config against known keys */
export function validateConfig(raw: unknown): AppConfig | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    if (typeof obj['currency'] !== 'string') return null;
    if (typeof obj['locale'] !== 'string') return null;
    return { ...DEFAULT_CONFIG, ...obj } as AppConfig;
}
