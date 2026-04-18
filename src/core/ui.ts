import { el } from './dom.js';
import { STORAGE_KEYS } from './constants.js';

type Theme = 'light' | 'dark' | 'amoled' | 'auto';

let _currentTheme: Theme = 'auto';

/** Show a toast notification */
export function showToast(message: string, duration = 3000): void {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast-show'));
    setTimeout(() => {
        toast.classList.remove('toast-show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, duration);
}

/** Show a modal with HTML content */
export function showModal(html: string): void {
    el.modalContent.innerHTML = html;
    el.modalOverlay.classList.remove('hidden');
    el.modalOverlay.focus();
}

/** Hide the modal */
export function hideModal(): void {
    el.modalOverlay.classList.add('hidden');
    el.modalContent.innerHTML = '';
}

/** Get the resolved theme (resolves 'auto') */
function resolveTheme(theme: Theme): 'light' | 'dark' | 'amoled' {
    if (theme !== 'auto') return theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Apply a theme to the document */
export function setTheme(theme: Theme): void {
    _currentTheme = theme;
    const resolved = resolveTheme(theme);
    document.documentElement.setAttribute('data-theme', resolved);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);

    // Update toggle button icon
    const btn = el.themeToggle;
    if (btn) {
        btn.textContent = resolved === 'light' ? '🌙' : '☀️';
    }
}

/** Cycle through themes: auto → light → dark → amoled → auto */
export function toggleTheme(): void {
    const order: Theme[] = ['auto', 'light', 'dark', 'amoled'];
    const idx = order.indexOf(_currentTheme);
    const next = order[(idx + 1) % order.length]!;
    setTheme(next);
}

/** Initialize theme from storage or system preference */
export function initTheme(): void {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null;
    setTheme(stored ?? 'auto');

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (_currentTheme === 'auto') setTheme('auto');
    });
}

/** Create a skeleton loading placeholder */
export function createSkeleton(lines = 3): HTMLElement {
    const div = document.createElement('div');
    div.className = 'skeleton-container';
    div.setAttribute('aria-busy', 'true');
    for (let i = 0; i < lines; i++) {
        const line = document.createElement('div');
        line.className = 'skeleton-line';
        if (i === lines - 1) line.classList.add('skeleton-line-short');
        div.appendChild(line);
    }
    return div;
}
