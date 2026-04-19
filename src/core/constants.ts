/** Section name constants */
export const SECTIONS = {
    DASHBOARD: 'dashboard',
    TRANSACTIONS: 'transactions',
    BUDGETS: 'budgets',
    GOALS: 'goals',
    ANALYTICS: 'analytics',
    ACHIEVEMENTS: 'achievements',
    SPLIT: 'split',
    RECURRING: 'recurring',
    SETTINGS: 'settings',
    ONBOARDING: 'onboarding',
} as const;

export type SectionName = (typeof SECTIONS)[keyof typeof SECTIONS];

/** Transaction categories with emoji icons */
export const EXPENSE_CATEGORIES = [
    { id: 'food', emoji: '🍔', nameHe: 'אוכל', nameEn: 'Food' },
    { id: 'transport', emoji: '🚌', nameHe: 'תחבורה', nameEn: 'Transport' },
    { id: 'entertainment', emoji: '🎮', nameHe: 'בידור', nameEn: 'Entertainment' },
    { id: 'education', emoji: '📚', nameHe: 'לימודים', nameEn: 'Education' },
    { id: 'clothes', emoji: '👕', nameHe: 'ביגוד', nameEn: 'Clothes' },
    { id: 'rent', emoji: '🏠', nameHe: 'שכירות', nameEn: 'Rent' },
    { id: 'health', emoji: '💊', nameHe: 'בריאות', nameEn: 'Health' },
    { id: 'gifts', emoji: '🎁', nameHe: 'מתנות', nameEn: 'Gifts' },
    { id: 'subscriptions', emoji: '📱', nameHe: 'מנויים', nameEn: 'Subscriptions' },
    { id: 'other', emoji: '📦', nameHe: 'אחר', nameEn: 'Other' },
] as const;

export const INCOME_CATEGORIES = [
    { id: 'salary', emoji: '💰', nameHe: 'משכורת', nameEn: 'Salary' },
    { id: 'scholarship', emoji: '🎓', nameHe: 'מלגה', nameEn: 'Scholarship' },
    { id: 'allowance', emoji: '👪', nameHe: 'דמי כיס', nameEn: 'Allowance' },
    { id: 'freelance', emoji: '💻', nameHe: 'פרילנס', nameEn: 'Freelance' },
    { id: 'other_income', emoji: '💵', nameHe: 'אחר', nameEn: 'Other' },
] as const;

export type ExpenseCategoryId = (typeof EXPENSE_CATEGORIES)[number]['id'];
export type IncomeCategoryId = (typeof INCOME_CATEGORIES)[number]['id'];
export type CategoryId = ExpenseCategoryId | IncomeCategoryId;

/** XP rewards */
export const XP_REWARDS = {
    ADD_TRANSACTION: 10,
    DAILY_LOGIN: 5,
    FUND_GOAL: 25,
    UNDER_BUDGET_WEEK: 50,
    STREAK_BONUS: 15,
    COMPLETE_GOAL: 100,
} as const;

/** Level thresholds — XP needed to reach each level */
export const LEVEL_THRESHOLDS: readonly number[] = Array.from(
    { length: 50 },
    (_, i) => Math.round(50 * (i + 1) ** 1.5),
);

/** Level titles */
export const LEVEL_TITLES: readonly string[] = [
    '🐣 מתחיל', '🐥 צעיר', '🐤 זהיר', '🐦 חוסך', '🦜 שומר',
    '🦉 נבון', '🦅 מנוסה', '🏅 מקצוען', '🥇 אלוף', '🏆 אגדה',
];

/** Storage keys */
export const STORAGE_KEYS = {
    TRANSACTIONS: 'bm_transactions',
    BUDGETS: 'bm_budgets',
    GOALS: 'bm_goals',
    CONFIG: 'bm_config',
    GAMIFICATION: 'bm_gamification',
    THEME: 'bm_theme',
    LOCALE: 'bm_locale',
    ONBOARDING_DONE: 'bm_onboarding_done',
    RECURRINGITEMS: 'bm_recurring',
    SPLITS: 'bm_splits',
    FRIENDS: 'bm_friends',
} as const;
