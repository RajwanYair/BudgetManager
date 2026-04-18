/** Cached DOM element references */
export const el = {
    get main() { return document.getElementById('app-main')!; },
    get fab() { return document.getElementById('fab-add')!; },
    get toastContainer() { return document.getElementById('toast-container')!; },
    get modalOverlay() { return document.getElementById('modal-overlay')!; },
    get modalContent() { return document.getElementById('modal-content')!; },
    get themeToggle() { return document.getElementById('theme-toggle')!; },
    get xpBadge() { return document.getElementById('xp-badge')!; },
    get streakBadge() { return document.getElementById('streak-badge')!; },
    get confettiCanvas() { return document.getElementById('confetti-canvas') as HTMLCanvasElement; },
};
