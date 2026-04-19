/**
 * Recurring transactions section — manage subscriptions and recurring payments.
 */
import { storeGet, storeSet } from '../core/store.js';
import { onAction, offAction } from '../core/events.js';
import { showToast, showModal, hideModal } from '../core/ui.js';
import { t } from '../core/i18n.js';
import { formatCurrency } from '../utils/currency.js';
import {
    createRecurring,
    pauseRecurring,
    resumeRecurring,
    processAllDue,
    calcMonthlySubscriptionCost,
    getUpcomingRenewals,
} from '../engine/recurring-engine.js';
import type { RecurringTransaction, RecurringFrequency } from '../types/recurring.js';

const RECURRING_KEY = 'bm_recurring';

function loadRecurrings(): RecurringTransaction[] {
    try {
        return JSON.parse(localStorage.getItem(RECURRING_KEY) ?? '[]') as RecurringTransaction[];
    } catch { return []; }
}

function saveRecurrings(recs: RecurringTransaction[]): void {
    localStorage.setItem(RECURRING_KEY, JSON.stringify(recs));
}

export function mount(): void {
    // Process due recurrings on mount
    const recurrings = loadRecurrings();
    const { newTransactions, updatedRecurrings } = processAllDue(recurrings);
    if (newTransactions.length > 0) {
        const txs = storeGet('transactions');
        storeSet('transactions', [...txs, ...newTransactions]);
        saveRecurrings(updatedRecurrings);
        showToast(`🔄 ${newTransactions.length} ${t('recurring_processed')}`);
    }

    renderRecurrings();

    onAction('open-add-recurring', () => renderAddForm());

    onAction('submit-recurring', () => {
        const amount = parseFloat((document.getElementById('rec-amount') as HTMLInputElement)?.value ?? '0');
        const category = (document.getElementById('rec-category') as HTMLSelectElement)?.value ?? '';
        const note = (document.getElementById('rec-note') as HTMLInputElement)?.value.trim() ?? '';
        const frequency = (document.getElementById('rec-frequency') as HTMLSelectElement)?.value as RecurringFrequency;
        const nextDate = (document.getElementById('rec-next-date') as HTMLInputElement)?.value ?? '';
        const type = (document.getElementById('rec-type') as HTMLSelectElement)?.value as 'income' | 'expense';

        if (!amount || !category || !nextDate) {
            showToast('⚠️ ' + t('required_fields'));
            return;
        }

        const rec = createRecurring({ amount, type, category, note, tags: [], frequency, nextDate, active: true, currency: storeGet('config').currency });
        const recs = loadRecurrings();
        recs.unshift(rec);
        saveRecurrings(recs);
        hideModal();
        showToast('✅ ' + t('recurring_added'));
        renderRecurrings();
    });

    onAction('toggle-recurring', (target) => {
        const id = target.dataset['recId'];
        if (!id) return;
        const recs = loadRecurrings();
        const idx = recs.findIndex(r => r.id === id);
        if (idx === -1) return;

        recs[idx] = recs[idx]!.active ? pauseRecurring(recs[idx]!) : resumeRecurring(recs[idx]!);
        saveRecurrings(recs);
        renderRecurrings();
    });

    onAction('delete-recurring', (target) => {
        const id = target.dataset['recId'];
        if (!id) return;
        const recs = loadRecurrings().filter(r => r.id !== id);
        saveRecurrings(recs);
        renderRecurrings();
        showToast('🗑️ ' + t('deleted'));
    });
}

export function unmount(): void {
    offAction('open-add-recurring');
    offAction('submit-recurring');
    offAction('toggle-recurring');
    offAction('delete-recurring');
}

function renderRecurrings(): void {
    const container = document.getElementById('recurring-content');
    if (!container) return;

    const recurrings = loadRecurrings();
    const monthlyTotal = calcMonthlySubscriptionCost(recurrings);
    const upcoming = getUpcomingRenewals(recurrings, 7);
    const active = recurrings.filter(r => r.active);
    const paused = recurrings.filter(r => !r.active);

    if (recurrings.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:var(--sp-6);color:var(--text-secondary)">
                <div style="font-size:3rem;margin-bottom:var(--sp-3)">🔄</div>
                <p>${t('recurring_title')}</p>
                <button class="btn btn-primary" style="margin-top:var(--sp-3)" data-action="open-add-recurring">+ ${t('add_recurring')}</button>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <!-- Monthly Total Card -->
        <div class="card" style="margin-bottom:var(--sp-3);background:var(--surface-elevated);text-align:center">
            <div style="font-size:var(--font-size-xs);color:var(--text-secondary)">${t('subscription_total')}</div>
            <div style="font-size:1.5rem;font-weight:700;margin:var(--sp-1) 0">${formatCurrency(monthlyTotal)}<span style="font-size:var(--font-size-xs);color:var(--text-secondary)">/${t('monthly')}</span></div>
        </div>

        <button class="btn btn-primary" style="width:100%;margin-bottom:var(--sp-3)" data-action="open-add-recurring">+ ${t('add_recurring')}</button>

        ${upcoming.length > 0 ? `
            <h4 style="margin-bottom:var(--sp-2);color:var(--color-warning)">⏰ ${t('upcoming_renewals')} (${upcoming.length})</h4>
            ${upcoming.map(renderRecurringCard).join('')}
            <div style="margin-bottom:var(--sp-3)"></div>
        ` : ''}

        ${active.length > 0 ? `
            <h4 style="margin-bottom:var(--sp-2);color:var(--text-secondary)">✅ ${t('recurring_active')} (${active.length})</h4>
            ${active.map(renderRecurringCard).join('')}
        ` : ''}

        ${paused.length > 0 ? `
            <h4 style="margin:var(--sp-3) 0 var(--sp-2);color:var(--text-secondary)">⏸️ ${t('recurring_paused')} (${paused.length})</h4>
            ${paused.map(renderRecurringCard).join('')}
        ` : ''}
    `;
}

function renderRecurringCard(rec: RecurringTransaction): string {
    const freqLabel = t(rec.frequency);
    return `
        <div class="card" style="margin-bottom:var(--sp-2);opacity:${rec.active ? 1 : 0.6}">
            <div style="display:flex;justify-content:space-between;align-items:center">
                <div>
                    <strong>${rec.category}</strong>
                    ${rec.note ? `<span style="color:var(--text-secondary);font-size:var(--font-size-xs)"> · ${rec.note}</span>` : ''}
                </div>
                <span style="font-weight:600;color:${rec.type === 'expense' ? 'var(--color-danger)' : 'var(--color-success)'}">
                    ${rec.type === 'expense' ? '-' : '+'}${formatCurrency(rec.amount)}
                </span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:var(--sp-1)">
                <span style="font-size:var(--font-size-xs);color:var(--text-secondary)">
                    ${freqLabel} · ${t('next')}: ${rec.nextDate}
                </span>
                <div style="display:flex;gap:var(--sp-1)">
                    <button class="btn btn-ghost" style="font-size:var(--font-size-xs);padding:2px 6px" data-action="toggle-recurring" data-rec-id="${rec.id}">
                        ${rec.active ? '⏸️' : '▶️'}
                    </button>
                    <button class="btn btn-ghost" style="font-size:var(--font-size-xs);padding:2px 6px;color:var(--color-danger)" data-action="delete-recurring" data-rec-id="${rec.id}">
                        🗑️
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderAddForm(): void {
    const today = new Date().toISOString().slice(0, 10);
    showModal(`
        <h3 style="margin-bottom:var(--sp-3)">🔄 ${t('add_recurring')}</h3>
        <div style="display:flex;flex-direction:column;gap:var(--sp-2)">
            <select id="rec-type" class="input">
                <option value="expense">${t('expense')}</option>
                <option value="income">${t('income')}</option>
            </select>
            <input id="rec-amount" type="number" class="input" placeholder="${t('amount')}" min="0" step="0.01" />
            <input id="rec-category" type="text" class="input" placeholder="${t('category')}" />
            <input id="rec-note" type="text" class="input" placeholder="${t('note')}" />
            <select id="rec-frequency" class="input">
                <option value="monthly">${t('monthly')}</option>
                <option value="weekly">${t('weekly')}</option>
                <option value="biweekly">${t('biweekly')}</option>
                <option value="daily">${t('daily')}</option>
                <option value="yearly">${t('yearly')}</option>
            </select>
            <input id="rec-next-date" type="date" class="input" value="${today}" />
            <button class="btn btn-primary" data-action="submit-recurring">${t('create')}</button>
            <button class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
        </div>
    `);
}
