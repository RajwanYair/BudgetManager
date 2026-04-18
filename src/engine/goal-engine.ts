import type { Goal } from '../types/budget.js';
import { daysUntil } from '../utils/date.js';

export interface GoalProgress {
    goal: Goal;
    percentage: number;      // 0–100
    isComplete: boolean;
    daysLeft: number;
    dailyTarget: number;     // how much to save per day to reach goal
}

/** Calculate progress for a single goal */
export function calcGoalProgress(goal: Goal): GoalProgress {
    const percentage = goal.targetAmount > 0
        ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
        : 0;
    const isComplete = goal.currentAmount >= goal.targetAmount;
    const daysLeft = daysUntil(goal.deadline);
    const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
    const dailyTarget = daysLeft > 0 ? Math.ceil(remaining / daysLeft) : remaining;

    return { goal, percentage, isComplete, daysLeft, dailyTarget };
}

/** Calculate all goal progresses */
export function calcAllGoals(goals: Goal[]): GoalProgress[] {
    return goals.map(g => calcGoalProgress(g));
}

/** Fund a goal: add amount to currentAmount */
export function fundGoal(goal: Goal, amount: number): Goal {
    return {
        ...goal,
        currentAmount: Math.min(goal.targetAmount, goal.currentAmount + amount),
        status: goal.currentAmount + amount >= goal.targetAmount ? 'completed' : goal.status,
    };
}

/** Total progress across all goals */
export function totalGoalsProgress(goals: Goal[]): number {
    if (goals.length === 0) return 0;
    const total = goals.reduce((s, g) => s + g.targetAmount, 0);
    const current = goals.reduce((s, g) => s + g.currentAmount, 0);
    return total > 0 ? Math.round((current / total) * 100) : 0;
}

/** Get milestones for a goal (25%, 50%, 75%, 100%) */
export function getReachedMilestones(percentage: number): number[] {
    return [25, 50, 75, 100].filter(m => percentage >= m);
}
