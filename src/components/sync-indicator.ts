/**
 * Sync status indicator component.
 * Shows a colored dot (green/yellow/red) and pending write count.
 */
import { getSyncState, onSyncChange } from '../services/sheets.js';
import { t } from '../core/i18n.js';
import type { SyncState, SyncStatus } from '../types/sheets.js';

const STATUS_COLORS: Record<SyncStatus, string> = {
    connected: 'var(--color-success)',
    syncing: 'var(--color-warning)',
    offline: 'var(--text-secondary)',
    error: 'var(--color-danger)',
};

const STATUS_ICONS: Record<SyncStatus, string> = {
    connected: '🟢',
    syncing: '🟡',
    offline: '⚫',
    error: '🔴',
};

let _el: HTMLElement | null = null;

export function mountSyncIndicator(container: HTMLElement): void {
    _el = document.createElement('div');
    _el.className = 'sync-indicator';
    _el.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: var(--sp-1);
        font-size: var(--font-size-xs);
        color: var(--text-secondary);
        cursor: default;
    `;
    container.appendChild(_el);

    _render(getSyncState());
    onSyncChange(_render);
}

export function unmountSyncIndicator(): void {
    _el?.remove();
    _el = null;
}

function _render(state: SyncState): void {
    if (!_el) return;

    const icon = STATUS_ICONS[state.status];
    const label = t(`sync_${state.status}`);
    const pending = state.pendingWrites > 0 ? ` (${state.pendingWrites})` : '';
    const lastSync = state.lastSync
        ? new Date(state.lastSync).toLocaleTimeString()
        : '';

    _el.innerHTML = `
        <span title="${label}${pending}">${icon}</span>
        <span>${label}${pending}</span>
        ${lastSync ? `<span style="opacity:0.6">· ${lastSync}</span>` : ''}
    `;
}
