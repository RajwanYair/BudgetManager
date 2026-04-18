export interface Achievement {
    id: string;
    name: string;
    nameHe: string;
    description: string;
    descriptionHe: string;
    icon: string;
    condition: string;       // machine-readable condition key
    unlockedAt: string | null; // ISO date or null
}

export interface GamificationState {
    xp: number;
    level: number;
    streak: number;
    lastActiveDate: string;  // ISO date
    achievements: Achievement[];
}

export interface Challenge {
    id: string;
    title: string;
    titleHe: string;
    description: string;
    descriptionHe: string;
    xpReward: number;
    startDate: string;
    endDate: string;
    completed: boolean;
}
