import { storeGet, storeSet, storeSubscribe } from '../core/store.js';
import { onAction, offAction } from '../core/events.js';
import { showModal, hideModal, showToast } from '../core/ui.js';
import { sanitize } from '../utils/sanitize.js';
import { isValidAmount } from '../utils/validators.js';
import { formatCurrency } from '../utils/currency.js';
import { EXPENSE_CATEGORIES } from '../core/constants.js';
import { calcAllBudgets, totalBudgetLimit, totalBudgetSpent } from '../engine/budget-engine.js';
import type { Budget } from '../types/budget.js';


let _unsubTx: (() => void) | null = null;
let _unsubBudgets: (() => void) | null = null;

function getCategoryEmoji(id: string): string {
    return EXPENSE_CATEGORIES.find(c => c.id === id)?.emoji ?? '📦';
}

function getCategoryName(id: string): string {
    return EXPENSE_CATEGORIES.find(c => c.id === id)?.nameHe ?? id;
}

function renderBudgets(): void {
    const budgets = storeGet('budgets');
    const transactions = storeGet('transactions');
    const currency = storeGet('config').currency;
    const statuses = calcAllBudgets(budgets, transactions);
    const total = totalBudgetLimit(budgets);
    const spent = totalBudgetSpent(statuses);

    // Overview
    const budgetTotal = document.getElementById('budget-total');
    const budgetSpent = document.getElementById('budget-spent');
    const budgetRemaining = document.getElementById('budget-remaining');
    const overallFill = document.getElementById('budget-overall-fill');

    if (budgetTotal) budgetTotal.textContent = formatCurrency(total, currency);
    if (budgetSpent) budgetSpent.textContent = `הוצאת ${formatCurrency(spent, currency)}`;
    if (budgetRemaining) budgetRemaining.textContent = `נותר ${formatCurrency(Math.max(0, total - spent), currency)}`;
    if (overallFill) {
        const pct = total > 0 ? Math.min(100, Math.round((spent / total) * 100)) : 0;
        overallFill.style.width = `${pct}%`;
        overallFill.style.background = pct > 100 ? 'var(--color-danger)' : pct > 80 ? 'var(--color-warning)' : 'var(--color-success)';
    }

    // Envelopes
    const container = document.getElementById('budget-envelopes');
    if (!container) return;

    if (statuses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">📊</span>
                <p>עדיין לא הגדרת תקציבים. התחל עם הגדרת קטגוריות!</p>
            </div>`;
        return;
    }

    container.innerHTML = statuses.map(s => {
        const pct = Math.min(100, s.percentage);
        const color = s.isOver ? 'var(--color-danger)' : s.isWarning ? 'var(--color-warning)' : 'var(--color-success)';
        const shakeClass = s.isOver ? 'animate-shake' : '';

        return `
        <div class="envelope ${shakeClass}">
            <div class="envelope-fill" style="height:${pct}%;background:${color.replace('var(', 'color-mix(in oklch, ').replace(')', ' 15%, transparent)')}"></div>
            <div class="envelope-content">
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <span style="font-weight:600">${getCategoryEmoji(s.budget.category)} ${sanitize(getCategoryName(s.budget.category))}</span>
                    <button class="icon-btn" data-action="delete-budget" data-id="${sanitize(s.budget.id)}" aria-label="מחיקת תקציב">🗑️</button>
                </div>
                <div class="progress-bar" style="margin:var(--sp-2) 0">
                    <div class="progress-fill" style="width:${pct}%;background:${color}"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:var(--font-size-xs);color:var(--text-secondary)">
                    <span>${formatCurrency(s.spent, currency)} / ${formatCurrency(s.budget.limit, currency)}</span>
                    <span style="color:${color}">${s.isOver ? '⚠️ חריגה!' : `נותר ${formatCurrency(s.remaining, currency)}`}</span>
                </div>
            </div>
        </div>`;
    }).join('');
}

function openAddBudgetModal(): void {
    const existing = storeGet('budgets').map(b => b.category);
    const available = EXPENSE_CATEGORIES.filter(c => !existing.includes(c.id));

    if (available.length === 0) {
        showToast('כל הקטגוריות כבר מוגדרות!');
        return;
    }

    const html = `
        <h3 style="margin-bottom:var(--sp-4)">הגדרת תקציב</h3>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">קטגוריה</label>
            <div class="category-grid" id="modal-budget-categories">
                ${available.map(c => `
                    <div class="category-item" data-action="select-budget-category" data-category="${c.id}">
                        <span class="category-emoji">${c.emoji}</span>
                        <span>${c.nameHe}</span>
                    </div>
                `).join('')}
            </div>
            <input type="hidden" id="modal-budget-category" value="" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">מגבלה חודשית (₪)</label>
            <input type="number" id="modal-budget-limit" min="1" step="10" placeholder="500" style="width:100%;font-size:var(--font-size-lg);text-align:center" inputmode="decimal" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">תקופה</label>
            <div class="toggle" id="modal-budget-period">
                <button class="toggle-option active" data-action="set-budget-period" data-period="monthly">חודשי</button>
                <button class="toggle-option" data-action="set-budget-period" data-period="weekly">שבועי</button>
            </div>
        </div>
        <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-4)">
            <button class="btn btn-primary" style="flex:1" data-action="save-budget">שמירה</button>
            <button class="btn btn-ghost" data-action="close-modal">ביטול</button>
        </div>
    `;
    showModal(html);
}

function getModalBudgetPeriod(): 'weekly' | 'monthly' {
    const active = document.querySelector('#modal-budget-period .toggle-option.active') as HTMLElement | null;
    return (active?.dataset['period'] as 'weekly' | 'monthly') ?? 'monthly';
}

export function mount(): void {
    _unsubTx = storeSubscribe('transactions', () => renderBudgets());
    _unsubBudgets = storeSubscribe('budgets', () => renderBudgets());

    onAction('open-add-budget', () => openAddBudgetModal());

    onAction('select-budget-category', (target) => {
        document.querySelectorAll('#modal-budget-categories .category-item').forEach(el => el.classList.remove('selected'));
        target.classList.add('selected');
        const input = document.getElementById('modal-budget-category') as HTMLInputElement | null;
        if (input) input.value = target.dataset['category'] ?? '';
    });

    onAction('set-budget-period', (target) => {
        document.querySelectorAll('#modal-budget-period .toggle-option').forEach(el => el.classList.remove('active'));
        target.classList.add('active');
    });

    onAction('save-budget', () => {
        const category = (document.getElementById('modal-budget-category') as HTMLInputElement)?.value ?? '';
        const limit = parseFloat((document.getElementById('modal-budget-limit') as HTMLInputElement)?.value ?? '0');
        const period = getModalBudgetPeriod();

        if (!category) { showToast('⚠️ נא לבחור קטגוריה'); return; }
        if (!isValidAmount(limit)) { showToast('⚠️ נא להזין סכום תקין'); return; }

        const budget: Budget = { id: crypto.randomUUID(), category, limit, period, rollover: false };
        storeSet('budgets', [...storeGet('budgets'), budget]);
        hideModal();
        showToast('✅ תקציב נוסף!');
    });

    onAction('delete-budget', (target) => {
        const id = target.dataset['id'];
        if (!id) return;
        storeSet('budgets', storeGet('budgets').filter(b => b.id !== id));
        showToast('🗑️ תקציב נמחק');
    });

    renderBudgets();
}

export function unmount(): void {
    _unsubTx?.();
    _unsubBudgets?.();
    _unsubTx = null;
    _unsubBudgets = null;
    offAction('open-add-budget');
    offAction('select-budget-category');
    offAction('set-budget-period');
    offAction('save-budget');
    offAction('delete-budget');
}
