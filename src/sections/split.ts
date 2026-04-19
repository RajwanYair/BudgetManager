/**
 * Split expenses section — create, view, settle splits.
 */
import { storeGet, storeSet } from '../core/store.js';
import { onAction, offAction } from '../core/events.js';
import { showToast, showModal, hideModal } from '../core/ui.js';
import { t } from '../core/i18n.js';
import { createEqualSplit, createCustomSplit, markPaid, markUnpaid, totalOwed, validateSplit } from '../engine/split-engine.js';
import { formatCurrency } from '../utils/currency.js';
import type { SplitExpense, Friend } from '../types/split.js';

const SPLITS_KEY = 'bm_splits';
const FRIENDS_KEY = 'bm_friends';

function loadSplits(): SplitExpense[] {
    try {
        return JSON.parse(localStorage.getItem(SPLITS_KEY) ?? '[]') as SplitExpense[];
    } catch { return []; }
}

function saveSplits(splits: SplitExpense[]): void {
    localStorage.setItem(SPLITS_KEY, JSON.stringify(splits));
}

function loadFriends(): Friend[] {
    try {
        return JSON.parse(localStorage.getItem(FRIENDS_KEY) ?? '[]') as Friend[];
    } catch { return []; }
}

function saveFriends(friends: Friend[]): void {
    localStorage.setItem(FRIENDS_KEY, JSON.stringify(friends));
}

export function mount(): void {
    renderSplits();

    onAction('open-add-split', () => renderAddSplitForm());

    onAction('submit-split', () => {
        const title = (document.getElementById('split-title') as HTMLInputElement)?.value.trim();
        const amount = parseFloat((document.getElementById('split-amount') as HTMLInputElement)?.value ?? '0');
        const namesRaw = (document.getElementById('split-participants') as HTMLInputElement)?.value.trim();

        if (!title || !amount || !namesRaw) {
            showToast('⚠️ ' + t('required_fields'));
            return;
        }

        const names = namesRaw.split(',').map(n => n.trim()).filter(Boolean);
        if (names.length < 2) {
            showToast('⚠️ ' + t('split_min_participants'));
            return;
        }

        const config = storeGet('config');
        const split = createEqualSplit(title, amount, names, config.userName || names[0]!);
        const splits = loadSplits();
        splits.unshift(split);
        saveSplits(splits);

        // Add new friends
        const friends = loadFriends();
        for (const name of names) {
            if (!friends.find(f => f.name === name)) {
                friends.push({ id: crypto.randomUUID(), name, addedAt: new Date().toISOString() });
            }
        }
        saveFriends(friends);

        showToast('✅ ' + t('split_created'));
        renderSplits();
    });

    onAction('settle-participant', (target) => {
        const splitId = target.dataset['splitId'];
        const name = target.dataset['name'];
        if (!splitId || !name) return;

        const splits = loadSplits();
        const idx = splits.findIndex(s => s.id === splitId);
        if (idx === -1) return;

        splits[idx] = markPaid(splits[idx]!, name);
        saveSplits(splits);
        renderSplits();
        showToast('✅ ' + t('split_settled'));
    });

    onAction('unsettle-participant', (target) => {
        const splitId = target.dataset['splitId'];
        const name = target.dataset['name'];
        if (!splitId || !name) return;

        const splits = loadSplits();
        const idx = splits.findIndex(s => s.id === splitId);
        if (idx === -1) return;

        splits[idx] = markUnpaid(splits[idx]!, name);
        saveSplits(splits);
        renderSplits();
    });

    onAction('share-split', (target) => {
        const splitId = target.dataset['splitId'];
        const splits = loadSplits();
        const split = splits.find(s => s.id === splitId);
        if (!split) return;

        const text = `${split.title}: ${formatCurrency(split.totalAmount)}\n` +
            split.participants.map(p => `${p.name}: ${formatCurrency(p.share)} ${p.paid ? '✅' : '⏳'}`).join('\n');

        if (navigator.share) {
            void navigator.share({ title: split.title, text });
        } else {
            void navigator.clipboard.writeText(text);
            showToast('📋 ' + t('copied'));
        }
    });
}

export function unmount(): void {
    offAction('open-add-split');
    offAction('submit-split');
    offAction('settle-participant');
    offAction('unsettle-participant');
    offAction('share-split');
}

function renderSplits(): void {
    const container = document.getElementById('split-content');
    if (!container) return;

    const splits = loadSplits();

    if (splits.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:var(--sp-6);color:var(--text-secondary)">
                <div style="font-size:3rem;margin-bottom:var(--sp-3)">💸</div>
                <p>${t('split_title')}</p>
                <button class="btn btn-primary" style="margin-top:var(--sp-3)" data-action="open-add-split">+ ${t('add_split')}</button>
            </div>
        `;
        return;
    }

    const openSplits = splits.filter(s => s.status === 'open');
    const settledSplits = splits.filter(s => s.status === 'settled');

    container.innerHTML = `
        <button class="btn btn-primary" style="width:100%;margin-bottom:var(--sp-3)" data-action="open-add-split">+ ${t('add_split')}</button>
        ${openSplits.length > 0 ? `
            <h4 style="margin-bottom:var(--sp-2);color:var(--text-secondary)">⏳ ${t('split_unsettled')}</h4>
            ${openSplits.map(renderSplitCard).join('')}
        ` : ''}
        ${settledSplits.length > 0 ? `
            <h4 style="margin:var(--sp-3) 0 var(--sp-2);color:var(--text-secondary)">✅ ${t('split_settled')}</h4>
            ${settledSplits.map(renderSplitCard).join('')}
        ` : ''}
    `;
}

function renderSplitCard(split: SplitExpense): string {
    const owed = totalOwed(split);
    return `
        <div class="card" style="margin-bottom:var(--sp-2)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-2)">
                <strong>${split.title}</strong>
                <span style="font-weight:600">${formatCurrency(split.totalAmount)}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:var(--sp-1)">
                ${split.participants.map(p => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--sp-1) 0;border-bottom:1px solid var(--border)">
                        <span>${p.paid ? '✅' : '⏳'} ${p.name}</span>
                        <div style="display:flex;align-items:center;gap:var(--sp-2)">
                            <span>${formatCurrency(p.share)}</span>
                            ${!p.paid ? `<button class="btn btn-ghost" style="font-size:var(--font-size-xs);padding:2px 8px" data-action="settle-participant" data-split-id="${split.id}" data-name="${p.name}">${t('pay')}</button>` : `<button class="btn btn-ghost" style="font-size:var(--font-size-xs);padding:2px 8px;opacity:0.5" data-action="unsettle-participant" data-split-id="${split.id}" data-name="${p.name}">↩</button>`}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:var(--sp-2)">
                <span style="font-size:var(--font-size-xs);color:var(--text-secondary)">${owed > 0 ? `${t('remaining')}: ${formatCurrency(owed)}` : t('split_settled')}</span>
                <button class="btn btn-ghost" style="font-size:var(--font-size-xs)" data-action="share-split" data-split-id="${split.id}">📤 ${t('share')}</button>
            </div>
        </div>
    `;
}

function renderAddSplitForm(): void {
    const friends = loadFriends();
    const friendsSuggestion = friends.length > 0
        ? `<p style="font-size:var(--font-size-xs);color:var(--text-secondary);margin-top:var(--sp-1)">${t('recent_friends')}: ${friends.map(f => f.name).join(', ')}</p>`
        : '';

    showModal(`
        <h3 style="margin-bottom:var(--sp-3)">💸 ${t('add_split')}</h3>
        <div style="display:flex;flex-direction:column;gap:var(--sp-2)">
            <input id="split-title" type="text" class="input" placeholder="${t('title')}" />
            <input id="split-amount" type="number" class="input" placeholder="${t('amount')}" min="0" step="0.01" />
            <input id="split-participants" type="text" class="input" placeholder="${t('participants_csv')}" />
            ${friendsSuggestion}
            <button class="btn btn-primary" data-action="submit-split">${t('create')}</button>
            <button class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
        </div>
    `);
}
