import { storeGet, storeSet } from '../core/store.js';
import { onAction } from '../core/events.js';
import { showToast } from '../core/ui.js';
import { navigateTo } from '../core/nav.js';
import { EXPENSE_CATEGORIES, STORAGE_KEYS, SECTIONS } from '../core/constants.js';
import { t } from '../core/i18n.js';
import { suggest503020 } from '../engine/budget-engine.js';
import { initAchievements } from '../engine/gamification-engine.js';
import { sanitize } from '../utils/sanitize.js';

let _currentStep = 0;
const _selections: { name: string; income: number; categories: string[] } = {
    name: '',
    income: 0,
    categories: [],
};

/** Check if onboarding has been completed */
export function isOnboardingDone(): boolean {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE) === 'true';
}

function renderStep(): void {
    const container = document.getElementById('onboarding-content');
    if (!container) return;

    const steps = [renderStep1, renderStep2, renderStep3];
    container.innerHTML = steps[_currentStep]?.() ?? '';

    // Progress dots
    const dots = document.getElementById('onboarding-dots');
    if (dots) {
        dots.innerHTML = [0, 1, 2].map(i =>
            `<span class="dot ${i === _currentStep ? 'active' : ''}" style="width:8px;height:8px;border-radius:50%;background:${i === _currentStep ? 'var(--color-primary)' : 'var(--bg-tertiary)'};display:inline-block"></span>`,
        ).join('');
    }
}

function renderStep1(): string {
    return `
        <div style="text-align:center;padding:var(--sp-6) var(--sp-4)">
            <span style="font-size:3rem">👋</span>
            <h2 style="margin:var(--sp-3) 0">${t('onboarding_step1')}</h2>
            <p style="color:var(--text-secondary);margin-bottom:var(--sp-4)">${t('onboarding_name')}</p>
            <input type="text" id="onb-name" placeholder="${t('your_name')}" maxlength="30"
                style="width:100%;text-align:center;font-size:var(--font-size-lg);padding:var(--sp-3)"
                value="${sanitize(_selections.name)}" autocomplete="off" />
            <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-6)">
                <button class="btn btn-primary" style="flex:1" data-action="onb-next">${t('onboarding_next')}</button>
            </div>
            <button class="btn btn-ghost" style="margin-top:var(--sp-2);width:100%" data-action="onb-skip">${t('onboarding_skip')}</button>
        </div>
    `;
}

function renderStep2(): string {
    return `
        <div style="text-align:center;padding:var(--sp-6) var(--sp-4)">
            <span style="font-size:3rem">💰</span>
            <h2 style="margin:var(--sp-3) 0">${t('onboarding_step2')}</h2>
            <p style="color:var(--text-secondary);margin-bottom:var(--sp-4)">${t('onboarding_income')}</p>
            <input type="number" id="onb-income" min="0" step="100" placeholder="5000"
                style="width:100%;text-align:center;font-size:var(--font-size-xl);padding:var(--sp-3)"
                value="${_selections.income || ''}" inputmode="decimal" />
            <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-6)">
                <button class="btn btn-ghost" data-action="onb-back">${t('onboarding_back')}</button>
                <button class="btn btn-primary" style="flex:1" data-action="onb-next">${t('onboarding_next')}</button>
            </div>
        </div>
    `;
}

function renderStep3(): string {
    return `
        <div style="text-align:center;padding:var(--sp-6) var(--sp-4)">
            <span style="font-size:3rem">🛍️</span>
            <h2 style="margin:var(--sp-3) 0">${t('onboarding_step3')}</h2>
            <p style="color:var(--text-secondary);margin-bottom:var(--sp-4)">${t('pick_categories')}</p>
            <div class="category-grid" id="onb-categories">
                ${EXPENSE_CATEGORIES.map(c => `
                    <div class="category-item ${_selections.categories.includes(c.id) ? 'selected' : ''}"
                        data-action="onb-toggle-category" data-category="${c.id}">
                        <span class="category-emoji">${c.emoji}</span>
                        <span>${c.nameHe}</span>
                    </div>
                `).join('')}
            </div>
            <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-6)">
                <button class="btn btn-ghost" data-action="onb-back">${t('onboarding_back')}</button>
                <button class="btn btn-primary" style="flex:1" data-action="onb-finish">${t('onboarding_finish')}</button>
            </div>
        </div>
    `;
}

function finishOnboarding(): void {
    // Save user name in config
    const config = storeGet('config');
    storeSet('config', { ...config, userName: _selections.name || '' });

    // Auto-create budgets if income provided
    if (_selections.income > 0 && _selections.categories.length > 0) {
        const budgets = suggest503020(_selections.income, _selections.categories);
        storeSet('budgets', budgets);
    }

    // Initialize achievements if empty
    const gam = storeGet('gamification');
    if (gam.achievements.length === 0) {
        storeSet('gamification', { ...gam, achievements: initAchievements() });
    }

    localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true');
    showToast(t('onboarding_done'));
    navigateTo(SECTIONS.DASHBOARD);
}

export function mount(): void {
    _currentStep = 0;

    onAction('onb-next', () => {
        if (_currentStep === 0) {
            _selections.name = (document.getElementById('onb-name') as HTMLInputElement)?.value?.trim() ?? '';
        } else if (_currentStep === 1) {
            _selections.income = parseFloat((document.getElementById('onb-income') as HTMLInputElement)?.value ?? '0');
        }
        if (_currentStep < 2) {
            _currentStep++;
            renderStep();
        }
    });

    onAction('onb-back', () => {
        if (_currentStep > 0) {
            _currentStep--;
            renderStep();
        }
    });

    onAction('onb-toggle-category', (target) => {
        const cat = target.dataset['category'] ?? '';
        const idx = _selections.categories.indexOf(cat);
        if (idx >= 0) {
            _selections.categories.splice(idx, 1);
            target.classList.remove('selected');
        } else if (_selections.categories.length < 3) {
            _selections.categories.push(cat);
            target.classList.add('selected');
        } else {
            showToast('⚠️ ניתן לבחור עד 3 קטגוריות');
        }
    });

    onAction('onb-skip', () => {
        localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true');
        // Init achievements anyway
        const gam = storeGet('gamification');
        if (gam.achievements.length === 0) {
            storeSet('gamification', { ...gam, achievements: initAchievements() });
        }
        showToast(t('onboarding_done'));
        navigateTo(SECTIONS.DASHBOARD);
    });

    onAction('onb-finish', () => finishOnboarding());

    renderStep();
}

export function unmount(): void {
    _currentStep = 0;
}
