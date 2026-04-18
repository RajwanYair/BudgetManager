import { describe, it, expect } from 'vitest';
import {
    addXP,
    calcLevel,
    levelTitle,
    xpForNextLevel,
    levelProgress,
    updateStreak,
    initAchievements,
    ACHIEVEMENTS_CATALOG,
    generateWeeklyChallenge,
} from '../../../src/engine/gamification-engine.js';
import type { GamificationState } from '../../../src/types/gamification.js';

function baseState(overrides: Partial<GamificationState> = {}): GamificationState {
    return {
        xp: 0,
        level: 1,
        streak: 0,
        lastActiveDate: '2020-01-01',
        achievements: initAchievements(),
        ...overrides,
    };
}

describe('gamification-engine', () => {
    it('calcLevel returns 1 for 0 XP', () => {
        expect(calcLevel(0)).toBe(1);
    });

    it('calcLevel increases with XP', () => {
        expect(calcLevel(50)).toBe(2);
        expect(calcLevel(200)).toBeGreaterThan(2);
    });

    it('levelTitle returns a title string', () => {
        const title = levelTitle(1);
        expect(title).toBeTruthy();
        expect(typeof title).toBe('string');
    });

    it('xpForNextLevel returns threshold', () => {
        const xp = xpForNextLevel(1);
        expect(xp).toBeGreaterThan(0);
    });

    it('levelProgress returns 0-1', () => {
        const progress = levelProgress(0, 1);
        expect(progress).toBeGreaterThanOrEqual(0);
        expect(progress).toBeLessThanOrEqual(1);
    });

    it('addXP increases XP and checks achievements', () => {
        const state = baseState();
        const { state: newState, unlocked } = addXP(state, 100, { tx_count: 1 });
        expect(newState.xp).toBe(100);
        expect(newState.level).toBeGreaterThanOrEqual(1);
        // first_tx should unlock since tx_count >= 1
        const firstTx = unlocked.find(a => a.id === 'first_tx');
        expect(firstTx).toBeDefined();
        expect(firstTx?.unlockedAt).toBeTruthy();
    });

    it('addXP does not re-unlock achievements', () => {
        const state = baseState();
        // First call unlocks first_tx
        const { state: s1 } = addXP(state, 10, { tx_count: 1 });
        // Second call should not re-unlock
        const { unlocked } = addXP(s1, 10, { tx_count: 2 });
        const firstTx = unlocked.find(a => a.id === 'first_tx');
        expect(firstTx).toBeUndefined();
    });

    it('updateStreak increments for consecutive days', () => {
        const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        const state = baseState({ streak: 5, lastActiveDate: yesterday });
        const updated = updateStreak(state);
        expect(updated.streak).toBe(6);
    });

    it('updateStreak resets for non-consecutive days', () => {
        const state = baseState({ streak: 5, lastActiveDate: '2020-01-01' });
        const updated = updateStreak(state);
        expect(updated.streak).toBe(1);
    });

    it('updateStreak no-ops for same day', () => {
        const todayStr = new Date().toISOString().slice(0, 10);
        const state = baseState({ streak: 3, lastActiveDate: todayStr });
        const updated = updateStreak(state);
        expect(updated.streak).toBe(3);
    });

    it('initAchievements creates all from catalog', () => {
        const achievements = initAchievements();
        expect(achievements).toHaveLength(ACHIEVEMENTS_CATALOG.length);
        expect(achievements.every(a => a.unlockedAt === null)).toBe(true);
    });

    it('ACHIEVEMENTS_CATALOG has 30+ achievements', () => {
        expect(ACHIEVEMENTS_CATALOG.length).toBeGreaterThanOrEqual(30);
    });

    it('generateWeeklyChallenge creates valid challenge', () => {
        const challenge = generateWeeklyChallenge();
        expect(challenge.id).toBeTruthy();
        expect(challenge.xpReward).toBeGreaterThan(0);
        expect(challenge.startDate).toBeTruthy();
        expect(challenge.endDate).toBeTruthy();
        expect(challenge.completed).toBe(false);
    });

    it('levelProgress is 1 when at max level', () => {
        const maxLevel = 51;
        const progress = levelProgress(999999, maxLevel);
        expect(progress).toBe(1);
    });

    it('addXP grants XP achievement at 500', () => {
        const state = baseState({ xp: 490 });
        const { unlocked } = addXP(state, 10, {});
        const xp500 = unlocked.find(a => a.id === 'xp_500');
        expect(xp500).toBeDefined();
    });
});
