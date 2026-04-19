/**
 * Skeleton loading screens — shown while sections load async.
 */

/** Create a skeleton card */
export function skeletonCard(lines = 3): string {
    const skeletonLines = Array.from({ length: lines }, (_, i) =>
        `<div class="skeleton-line" style="width:${i === 0 ? '60%' : i === lines - 1 ? '40%' : '80%'};height:12px;background:var(--border);border-radius:6px;animation:pulse 1.5s ease-in-out infinite"></div>`,
    ).join('');

    return `
        <div class="card skeleton-card" style="display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4)" aria-busy="true" aria-label="Loading...">
            ${skeletonLines}
        </div>
    `;
}

/** Create skeleton for a section */
export function skeletonSection(cardCount = 3): string {
    return `
        <div class="skeleton-section" style="display:flex;flex-direction:column;gap:var(--sp-3)">
            ${Array.from({ length: cardCount }, () => skeletonCard()).join('')}
        </div>
    `;
}

/** Create skeleton for dashboard */
export function skeletonDashboard(): string {
    return `
        <div style="display:flex;flex-direction:column;gap:var(--sp-3)">
            <!-- Balance card skeleton -->
            <div class="card" style="height:120px;background:var(--border);border-radius:var(--radius-lg);animation:pulse 1.5s ease-in-out infinite" aria-busy="true"></div>
            <!-- Quick stats -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2)">
                ${skeletonCard(2)}
                ${skeletonCard(2)}
            </div>
            <!-- Recent transactions -->
            ${skeletonCard(4)}
        </div>
    `;
}
