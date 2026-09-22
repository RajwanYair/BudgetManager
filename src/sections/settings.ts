import { storeGet, storeSet } from '../core/store.js';
import { onAction, offAction } from '../core/events.js';
import { showToast, showModal, hideModal, setTheme } from '../core/ui.js';
import { setLocale, getLocale, t } from '../core/i18n.js';
import { clearState } from '../core/state.js';
import { toCSV, toJSON, downloadFile } from '../utils/export.js';
import { STORAGE_KEYS } from '../core/constants.js';

export function mount(): void {
    renderSettings();

    onAction('set-theme-light', () => { setTheme('light'); renderSettings(); });
    onAction('set-theme-dark', () => { setTheme('dark'); renderSettings(); });
    onAction('set-theme-amoled', () => { setTheme('amoled'); renderSettings(); });
    onAction('set-theme-auto', () => { setTheme('auto'); renderSettings(); });

    onAction('set-lang-he', () => void setLocale('he').then(() => renderSettings()));
    onAction('set-lang-en', () => void setLocale('en').then(() => renderSettings()));

    onAction('export-csv', () => {
        const transactions = storeGet('transactions');
        const csv = toCSV(transactions);
        downloadFile(csv, 'budget-manager-export.csv', 'text/csv');
        showToast(t('data_exported'));
    });

    onAction('export-json', () => {
        const data = toJSON(storeGet('transactions'));
        downloadFile(data, 'budget-manager-export.json', 'application/json');
        showToast(t('data_exported'));
    });

    onAction('clear-data-confirm', () => {
        showModal(`
            <h3 style="margin-bottom:var(--sp-3)">⚠️ ${t('clear_data')}</h3>
            <p style="margin-bottom:var(--sp-4)">${t('confirm_clear')}</p>
            <div style="display:flex;gap:var(--sp-2)">
                <button class="btn btn-danger" style="flex:1" data-action="do-clear-data">${t('clear_data')}</button>
                <button class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
            </div>
        `);
    });

    onAction('do-clear-data', () => {
        clearState();
        hideModal();
        showToast(t('data_cleared'));
        setTimeout(() => window.location.reload(), 500);
    });

    onAction('set-currency', (target) => {
        const currency = target.dataset['currency'];
        if (currency !== 'ILS' && currency !== 'USD' && currency !== 'EUR') return;
        const config = storeGet('config');
        storeSet('config', { ...config, currency });
        renderSettings();
    });
}

export function unmount(): void {
    offAction('set-theme-light');
    offAction('set-theme-dark');
    offAction('set-theme-amoled');
    offAction('set-theme-auto');
    offAction('set-lang-he');
    offAction('set-lang-en');
    offAction('export-csv');
    offAction('export-json');
    offAction('clear-data-confirm');
    offAction('do-clear-data');
    offAction('set-currency');
}

function renderSettings(): void {
    const container = document.getElementById('settings-content');
    if (!container) return;

    const config = storeGet('config');
    const locale = getLocale();
    const currentTheme = localStorage.getItem(STORAGE_KEYS.THEME) ?? 'auto';
    const currency = config.currency;
    const txCount = storeGet('transactions').length;
    const gam = storeGet('gamification');

    container.innerHTML = `
        <!-- Theme -->
        <div class="card" style="margin-bottom:var(--sp-3)">
            <h4 style="margin-bottom:var(--sp-3)">🎨 ${t('theme')}</h4>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:var(--sp-2)">
                <button class="btn ${currentTheme === 'auto' ? 'btn-primary' : 'btn-ghost'}" data-action="set-theme-auto">${t('theme_auto')}</button>
                <button class="btn ${currentTheme === 'light' ? 'btn-primary' : 'btn-ghost'}" data-action="set-theme-light">${t('theme_light')}</button>
                <button class="btn ${currentTheme === 'dark' ? 'btn-primary' : 'btn-ghost'}" data-action="set-theme-dark">${t('theme_dark')}</button>
                <button class="btn ${currentTheme === 'amoled' ? 'btn-primary' : 'btn-ghost'}" data-action="set-theme-amoled">AMOLED</button>
            </div>
        </div>

        <!-- Language -->
        <div class="card" style="margin-bottom:var(--sp-3)">
            <h4 style="margin-bottom:var(--sp-3)">🌐 ${t('language')}</h4>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2)">
                <button class="btn ${locale === 'he' ? 'btn-primary' : 'btn-ghost'}" data-action="set-lang-he">${t('lang_he')}</button>
                <button class="btn ${locale === 'en' ? 'btn-primary' : 'btn-ghost'}" data-action="set-lang-en">${t('lang_en')}</button>
            </div>
        </div>

        <!-- Currency -->
        <div class="card" style="margin-bottom:var(--sp-3)">
            <h4 style="margin-bottom:var(--sp-3)">💱 ${t('currency')}</h4>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-2)">
                <button class="btn ${currency === 'ILS' ? 'btn-primary' : 'btn-ghost'}" data-action="set-currency" data-currency="ILS">₪ ILS</button>
                <button class="btn ${currency === 'USD' ? 'btn-primary' : 'btn-ghost'}" data-action="set-currency" data-currency="USD">$ USD</button>
                <button class="btn ${currency === 'EUR' ? 'btn-primary' : 'btn-ghost'}" data-action="set-currency" data-currency="EUR">€ EUR</button>
            </div>
        </div>

        <!-- Data -->
        <div class="card" style="margin-bottom:var(--sp-3)">
            <h4 style="margin-bottom:var(--sp-3)">📦 ${t('export_data')}</h4>
            <p style="font-size:var(--font-size-xs);color:var(--text-secondary);margin-bottom:var(--sp-2)">${txCount} ${t('nav_transactions')}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2);margin-bottom:var(--sp-3)">
                <button class="btn btn-ghost" data-action="export-csv">${t('export_csv')}</button>
                <button class="btn btn-ghost" data-action="export-json">${t('export_json')}</button>
            </div>
            <button class="btn btn-ghost" style="width:100%;color:var(--color-danger)" data-action="clear-data-confirm">🗑️ ${t('clear_data')}</button>
        </div>

        <!-- Stats -->
        <div class="card" style="margin-bottom:var(--sp-3)">
            <h4 style="margin-bottom:var(--sp-3)">📊 ${t('insights')}</h4>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2);font-size:var(--font-size-sm)">
                <div><span style="color:var(--text-secondary)">⭐ ${t('level')}</span><br>${gam.level}</div>
                <div><span style="color:var(--text-secondary)">✨ ${t('xp')}</span><br>${gam.xp}</div>
                <div><span style="color:var(--text-secondary)">🔥 ${t('streak')}</span><br>${gam.streak} ${t('streak_days')}</div>
                <div><span style="color:var(--text-secondary)">🏆 ${t('achievements')}</span><br>${gam.achievements.filter(a => a.unlockedAt).length}/${gam.achievements.length}</div>
            </div>
        </div>

        <!-- Version -->
        <p style="text-align:center;font-size:var(--font-size-xs);color:var(--text-secondary);margin-top:var(--sp-4)">
            ${t('version')} 0.7.0 · Budget Manager
        </p>
    `;
}

