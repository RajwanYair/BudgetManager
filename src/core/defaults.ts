import type { StoreState } from './store.js';
import type { GamificationState } from '../types/gamification.js';
import type { AppConfig } from '../types/config.js';
import { DEFAULT_CONFIG } from '../types/config.js';

const DEFAULT_GAMIFICATION: GamificationState = {
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    achievements: [],
};

export const DEFAULT_STORE: StoreState = {
    transactions: [],
    budgets: [],
    goals: [],
    gamification: DEFAULT_GAMIFICATION,
    config: { ...DEFAULT_CONFIG },
    recurringItems: [],
    splits: [],
    friends: [],
};

export function getDefaultConfig(): AppConfig {
    return { ...DEFAULT_CONFIG };
}

export function getDefaultGamification(): GamificationState {
    return { ...DEFAULT_GAMIFICATION };
}
