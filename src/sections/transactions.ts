import { storeGet, storeSet, storeSubscribe } from '../core/store.js';
import { onAction, offAction } from '../core/events.js';
import { showModal, hideModal, showToast } from '../core/ui.js';
import { sanitize } from '../utils/sanitize.js';
import { isValidAmount, isValidString } from '../utils/validators.js';
import { formatCurrency } from '../utils/currency.js';
import { today, relativeDate } from '../utils/date.js';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../core/constants.js';
import type { Transaction } from '../types/budget.js';

let _unsubscribe: (() => void) | null = null;
let _currentFilter: 'all' | 'income' | 'expense' = 'all';
let _searchQuery = '';

function getCategoryEmoji(id: string): string {
    const all = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
    return all.find(c => c.id === id)?.emoji ?? '📦';
}

function getCategoryName(id: string): string {
    const all = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
    return all.find(c => c.id === id)?.nameHe ?? id;
}

function getFilteredTransactions(): Transaction[] {
    let txs = [...storeGet('transactions')];

    if (_currentFilter !== 'all') {
        txs = txs.filter(tx => tx.type === _currentFilter);
    }

    if (_searchQuery) {
        const q = _searchQuery.toLowerCase();
        txs = txs.filter(tx =>
            tx.note.toLowerCase().includes(q) ||
            getCategoryName(tx.category).toLowerCase().includes(q) ||
            tx.tags.some(tag => tag.toLowerCase().includes(q)),
        );
    }

    // Sort by date descending
    txs.sort((a, b) => b.date.localeCompare(a.date));
    return txs;
}

function renderTransactionList(): void {
    const container = document.getElementById('transaction-list');
    if (!container) return;

    const txs = getFilteredTransactions();
    const currency = storeGet('config').currency;

    if (txs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">💳</span>
                <p>אין תנועות עדיין. הוסף את הראשונה! 🚀</p>
            </div>`;
        return;
    }

    container.innerHTML = txs.map(tx => `
        <div class="tx-item" data-id="${sanitize(tx.id)}">
            <div class="tx-icon">${getCategoryEmoji(tx.category)}</div>
            <div class="tx-details">
                <div class="tx-category">${sanitize(getCategoryName(tx.category))}</div>
                <div class="tx-note">${tx.note ? sanitize(tx.note) : relativeDate(tx.date)}</div>
            </div>
            <div class="tx-amount ${tx.type}">${tx.type === 'income' ? '+' : '-'}${formatCurrency(tx.amount, currency)}</div>
            <button class="icon-btn" data-action="delete-transaction" data-id="${sanitize(tx.id)}" aria-label="מחיקה">🗑️</button>
        </div>
    `).join('');
}

function buildCategoryGrid(type: 'income' | 'expense'): string {
    const cats = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    return `<div class="category-grid">${cats.map(c => `
        <div class="category-item" data-action="select-category" data-category="${c.id}">
            <span class="category-emoji">${c.emoji}</span>
            <span>${c.nameHe}</span>
        </div>
    `).join('')}</div>`;
}

function openAddTransactionModal(): void {
    const html = `
        <h3 style="margin-bottom:var(--sp-4)">הוספת תנועה</h3>
        <div class="toggle" id="modal-tx-type" style="margin-bottom:var(--sp-3)">
            <button class="toggle-option active" data-action="set-tx-type" data-type="expense">הוצאה</button>
            <button class="toggle-option" data-action="set-tx-type" data-type="income">הכנסה</button>
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">סכום</label>
            <input type="number" id="modal-tx-amount" min="0" step="1" placeholder="0" style="width:100%;font-size:var(--font-size-xl);font-weight:700;text-align:center" inputmode="decimal" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">קטגוריה</label>
            <div id="modal-category-grid">${buildCategoryGrid('expense')}</div>
            <input type="hidden" id="modal-tx-category" value="" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">תאריך</label>
            <input type="date" id="modal-tx-date" value="${today()}" style="width:100%" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">הערה</label>
            <input type="text" id="modal-tx-note" placeholder="הערה (אופציונלי)" style="width:100%" maxlength="200" />
        </div>
        <div style="margin-bottom:var(--sp-4)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">תגיות</label>
            <input type="text" id="modal-tx-tags" placeholder="#קפה #לימודים" style="width:100%" maxlength="200" />
        </div>
        <div style="display:flex;gap:var(--sp-2)">
            <button class="btn btn-primary" style="flex:1" data-action="save-transaction">שמירה</button>
            <button class="btn btn-ghost" data-action="close-modal">ביטול</button>
        </div>
    `;
    showModal(html);

    // Focus amount
    setTimeout(() => document.getElementById('modal-tx-amount')?.focus(), 100);
}

function getModalTxType(): 'income' | 'expense' {
    const active = document.querySelector('#modal-tx-type .toggle-option.active') as HTMLElement | null;
    return (active?.dataset['type'] as 'income' | 'expense') ?? 'expense';
}

export function mount(): void {
    _unsubscribe = storeSubscribe('transactions', () => renderTransactionList());

    onAction('open-add-transaction', () => openAddTransactionModal());

    onAction('set-tx-type', (target) => {
        const type = target.dataset['type'] as 'income' | 'expense';
        document.querySelectorAll('#modal-tx-type .toggle-option').forEach(el => el.classList.remove('active'));
        target.classList.add('active');
        const grid = document.getElementById('modal-category-grid');
        if (grid) grid.innerHTML = buildCategoryGrid(type);
    });

    onAction('select-category', (target) => {
        document.querySelectorAll('.category-item').forEach(el => el.classList.remove('selected'));
        target.classList.add('selected');
        const input = document.getElementById('modal-tx-category') as HTMLInputElement | null;
        if (input) input.value = target.dataset['category'] ?? '';
    });

    onAction('save-transaction', () => {
        const amount = parseFloat((document.getElementById('modal-tx-amount') as HTMLInputElement)?.value ?? '0');
        const category = (document.getElementById('modal-tx-category') as HTMLInputElement)?.value ?? '';
        const date = (document.getElementById('modal-tx-date') as HTMLInputElement)?.value ?? today();
        const note = (document.getElementById('modal-tx-note') as HTMLInputElement)?.value ?? '';
        const tagsRaw = (document.getElementById('modal-tx-tags') as HTMLInputElement)?.value ?? '';
        const type = getModalTxType();

        if (!isValidAmount(amount)) {
            showToast('⚠️ נא להזין סכום תקין');
            return;
        }
        if (!isValidString(category, 50)) {
            showToast('⚠️ נא לבחור קטגוריה');
            return;
        }

        const tx: Transaction = {
            id: crypto.randomUUID(),
            date,
            amount,
            type,
            category,
            currency: storeGet('config').currency,
            note: sanitize(note),
            tags: tagsRaw.split(/[,\s]+/).filter(t => t.length > 0).map(t => sanitize(t)),
            recurring: false,
        };

        const txs = [...storeGet('transactions'), tx];
        storeSet('transactions', txs);
        hideModal();
        showToast(type === 'income' ? '✅ הכנסה נוספה!' : '✅ הוצאה נוספה!');
    });

    onAction('delete-transaction', (target) => {
        const id = target.dataset['id'];
        if (!id) return;
        const txs = storeGet('transactions').filter(tx => tx.id !== id);
        storeSet('transactions', txs);
        showToast('🗑️ תנועה נמחקה');
    });

    onAction('close-modal', () => hideModal());

    // Filter toggles
    const filterContainer = document.getElementById('tx-type-filter');
    filterContainer?.addEventListener('click', (e) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>('.toggle-option');
        if (!target) return;
        _currentFilter = (target.dataset['filter'] as typeof _currentFilter) ?? 'all';
        filterContainer.querySelectorAll('.toggle-option').forEach(el => el.classList.remove('active'));
        target.classList.add('active');
        renderTransactionList();
    });

    // Search
    const searchInput = document.getElementById('tx-search') as HTMLInputElement | null;
    searchInput?.addEventListener('input', () => {
        _searchQuery = searchInput.value;
        renderTransactionList();
    });

    renderTransactionList();
}

export function unmount(): void {
    _unsubscribe?.();
    _unsubscribe = null;
    _currentFilter = 'all';
    _searchQuery = '';
    offAction('open-add-transaction');
    offAction('set-tx-type');
    offAction('select-category');
    offAction('save-transaction');
    offAction('delete-transaction');
    offAction('close-modal');
}
