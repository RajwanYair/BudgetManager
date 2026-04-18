/** Register the service worker */
export function registerSW(): void {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/BudgetManager/sw.js').catch(() => {
            /* SW registration failed — app still works */
        });
    });
}
