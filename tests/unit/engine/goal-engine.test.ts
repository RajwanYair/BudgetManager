import { describe, it, expect } from 'vitest';
import { calcGoalProgress, calcAllGoals, fundGoal, totalGoalsProgress, getReachedMilestones } from '../../../src/engine/goal-engine.js';
import type { Goal } from '../../../src/types/budget.js';

function goal(overrides: Partial<Goal> = {}): Goal {
    const future = new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10);
    return { id: 'g1', name: 'New Phone', targetAmount: 5000, currentAmount: 0, deadline: future, icon: '📱', status: 'active', ...overrides };
}

describe('goal-engine', () => {
    it('calculates percentage and daysLeft', () => {
        const p = calcGoalProgress(goal({ currentAmount: 2500 }));
        expect(p.percentage).toBe(50);
        expect(p.isComplete).toBe(false);
        expect(p.daysLeft).toBeGreaterThan(0);
    });

    it('detects completed goals', () => {
        const p = calcGoalProgress(goal({ currentAmount: 5000 }));
        expect(p.isComplete).toBe(true);
        expect(p.percentage).toBe(100);
    });

    it('clamps percentage at 100', () => {
        const p = calcGoalProgress(goal({ currentAmount: 9999 }));
        expect(p.percentage).toBe(100);
    });

    it('calculates daily target', () => {
        const p = calcGoalProgress(goal({ currentAmount: 0, targetAmount: 3000 }));
        expect(p.dailyTarget).toBeGreaterThan(0);
        expect(p.dailyTarget).toBeLessThanOrEqual(3000);
    });

    it('calcAllGoals maps each goal', () => {
        const goals = [goal({ id: 'g1' }), goal({ id: 'g2', currentAmount: 5000 })];
        const progresses = calcAllGoals(goals);
        expect(progresses).toHaveLength(2);
        expect(progresses[1]!.isComplete).toBe(true);
    });

    it('fundGoal adds amount and caps at target', () => {
        const g = goal({ currentAmount: 4800 });
        const updated = fundGoal(g, 500);
        expect(updated.currentAmount).toBe(5000);
        expect(updated.status).toBe('completed');
    });

    it('fundGoal partial amount keeps active', () => {
        const g = goal({ currentAmount: 1000 });
        const updated = fundGoal(g, 500);
        expect(updated.currentAmount).toBe(1500);
        expect(updated.status).toBe('active');
    });

    it('totalGoalsProgress across all goals', () => {
        const goals = [goal({ targetAmount: 1000, currentAmount: 500 }), goal({ targetAmount: 1000, currentAmount: 1000 })];
        expect(totalGoalsProgress(goals)).toBe(75);
    });

    it('totalGoalsProgress returns 0 for empty array', () => {
        expect(totalGoalsProgress([])).toBe(0);
    });

    it('getReachedMilestones at 60%', () => {
        expect(getReachedMilestones(60)).toEqual([25, 50]);
    });

    it('getReachedMilestones at 100%', () => {
        expect(getReachedMilestones(100)).toEqual([25, 50, 75, 100]);
    });

    it('getReachedMilestones at 0%', () => {
        expect(getReachedMilestones(0)).toEqual([]);
    });
});
