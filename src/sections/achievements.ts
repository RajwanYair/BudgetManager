import { storeGet, storeSubscribe } from '../core/store.js';
import { sanitize } from '../utils/sanitize.js';

let _unsub: (() => void) | null = null;

function renderAchievements(): void {
    const gamification = storeGet('gamification');
    if (!gamification) return;

    const achievements = gamification.achievements;
    const unlocked = achievements.filter(a => a.unlockedAt !== null);
    const locked = achievements.filter(a => a.unlockedAt === null);

    const container = document.getElementById('achievements-list');
    if (!container) return;

    const counterEl = document.getElementById('achievements-counter');
    if (counterEl) counterEl.textContent = `${unlocked.length} / ${achievements.length}`;

    const progressEl = document.getElementById('achievements-progress-fill');
    if (progressEl) {
        const pct = achievements.length > 0 ? Math.round((unlocked.length / achievements.length) * 100) : 0;
        progressEl.style.width = `${pct}%`;
    }

    if (achievements.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">🏆</span>
                <p>אין הישגים עדיין. התחל להשתמש באפליקציה כדי לפתוח הישגים!</p>
            </div>`;
        return;
    }

    const html = `
        <h4 style="margin-bottom:var(--sp-3)">🏆 הישגים שנפתחו (${unlocked.length})</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--sp-2);margin-bottom:var(--sp-4)">
            ${unlocked.map(a => `
                <div class="achievement-card unlocked animate-bounce-in">
                    <span style="font-size:var(--font-size-xl)">${sanitize(a.icon)}</span>
                    <p style="font-weight:600;font-size:var(--font-size-sm)">${sanitize(a.nameHe)}</p>
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary)">${sanitize(a.descriptionHe)}</p>
                    <p style="font-size:var(--font-size-xs);color:var(--color-success)">${a.unlockedAt}</p>
                </div>
            `).join('')}
        </div>
        <h4 style="margin-bottom:var(--sp-3);opacity:0.7">🔒 הישגים נעולים (${locked.length})</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--sp-2)">
            ${locked.map(a => `
                <div class="achievement-card locked">
                    <span style="font-size:var(--font-size-xl);filter:grayscale(1) opacity(0.4)">${sanitize(a.icon)}</span>
                    <p style="font-weight:600;font-size:var(--font-size-sm);opacity:0.5">${sanitize(a.nameHe)}</p>
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary);opacity:0.5">${sanitize(a.descriptionHe)}</p>
                </div>
            `).join('')}
        </div>
    `;
    container.innerHTML = html;
}

export function mount(): void {
    _unsub = storeSubscribe('gamification', () => renderAchievements());
    renderAchievements();
}

export function unmount(): void {
    _unsub?.();
    _unsub = null;
}
