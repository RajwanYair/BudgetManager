/**
 * Empty state components — friendly illustrations + CTAs for empty sections.
 */
import { t } from '../core/i18n.js';

export type EmptyStateType = 'transactions' | 'budgets' | 'goals' | 'achievements' | 'split' | 'recurring' | 'analytics';

interface EmptyConfig {
    emoji: string;
    titleKey: string;
    descKey: string;
    ctaKey?: string;
    ctaAction?: string;
}

const EMPTY_CONFIGS: Record<EmptyStateType, EmptyConfig> = {
    transactions: {
        emoji: '📝',
        titleKey: 'no_transactions',
        descKey: 'empty_transactions_desc',
        ctaKey: 'add_transaction',
        ctaAction: 'open-add-transaction',
    },
    budgets: {
        emoji: '💰',
        titleKey: 'empty_budgets',
        descKey: 'empty_budgets_desc',
        ctaKey: 'set_budget',
        ctaAction: 'open-add-budget',
    },
    goals: {
        emoji: '🎯',
        titleKey: 'empty_goals',
        descKey: 'empty_goals_desc',
        ctaKey: 'new_goal',
        ctaAction: 'open-add-goal',
    },
    achievements: {
        emoji: '🏆',
        titleKey: 'empty_achievements',
        descKey: 'empty_achievements_desc',
    },
    split: {
        emoji: '💸',
        titleKey: 'empty_splits',
        descKey: 'empty_splits_desc',
        ctaKey: 'add_split',
        ctaAction: 'open-add-split',
    },
    recurring: {
        emoji: '🔄',
        titleKey: 'empty_recurring',
        descKey: 'empty_recurring_desc',
        ctaKey: 'add_recurring',
        ctaAction: 'open-add-recurring',
    },
    analytics: {
        emoji: '📊',
        titleKey: 'empty_analytics',
        descKey: 'empty_analytics_desc',
    },
};

/** Render an empty state component */
export function renderEmptyState(type: EmptyStateType): string {
    const config = EMPTY_CONFIGS[type];
    const cta = config.ctaKey && config.ctaAction
        ? `<button class="btn btn-primary" style="margin-top:var(--sp-3)" data-action="${config.ctaAction}">${t(config.ctaKey)}</button>`
        : '';

    return `
        <div class="empty-state" style="text-align:center;padding:var(--sp-8) var(--sp-4);color:var(--text-secondary)">
            <div style="font-size:4rem;margin-bottom:var(--sp-3);animation:float 3s ease-in-out infinite">${config.emoji}</div>
            <h3 style="margin-bottom:var(--sp-2);color:var(--text-primary)">${t(config.titleKey)}</h3>
            <p style="font-size:var(--font-size-sm);max-width:280px;margin:0 auto">${t(config.descKey)}</p>
            ${cta}
        </div>
    `;
}
