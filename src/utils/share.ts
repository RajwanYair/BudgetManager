/**
 * Social sharing — share goal progress and achievements.
 */
import { t } from '../core/i18n.js';

export interface ShareData {
    title: string;
    text: string;
    url?: string;
}

/** Share via Web Share API or fallback to clipboard */
export async function shareContent(data: ShareData): Promise<boolean> {
    if (navigator.share) {
        try {
            await navigator.share(data);
            return true;
        } catch { return false; }
    }

    // Fallback: copy to clipboard
    try {
        await navigator.clipboard.writeText(`${data.title}\n${data.text}\n${data.url ?? ''}`);
        return true;
    } catch { return false; }
}

/** Generate shareable text for a savings goal */
export function goalShareText(goalName: string, progress: number, target: number): ShareData {
    const pct = Math.round((progress / target) * 100);
    const bar = '█'.repeat(Math.floor(pct / 10)) + '░'.repeat(10 - Math.floor(pct / 10));

    return {
        title: `🎯 ${goalName}`,
        text: `${bar} ${pct}%\n💰 ${progress.toLocaleString()} / ${target.toLocaleString()}\n\n${t('shared_via_budget_manager')}`,
        url: 'https://rajwanyair.github.io/BudgetManager/',
    };
}

/** Generate shareable text for an achievement */
export function achievementShareText(achievementName: string, achievementIcon: string): ShareData {
    return {
        title: `🏆 ${t('achievement_unlocked')}`,
        text: `${achievementIcon} ${achievementName}\n\n${t('shared_via_budget_manager')}`,
        url: 'https://rajwanyair.github.io/BudgetManager/',
    };
}

/** Generate shareable text for level up */
export function levelUpShareText(level: number, title: string): ShareData {
    return {
        title: `⭐ ${t('level_up')}`,
        text: `${t('level')} ${level} — ${title}\n\n${t('shared_via_budget_manager')}`,
        url: 'https://rajwanyair.github.io/BudgetManager/',
    };
}
