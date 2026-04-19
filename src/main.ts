/**
 * BudgetManager — Main Bootstrap
 * Entry point: initializes core, loads first section, wires events.
 */

import { createStore, storeSubscribe } from './core/store.js';
import { initEvents, onAction } from './core/events.js';
import { initNav, onNav, navigateTo } from './core/nav.js';
import { loadState, saveSlice } from './core/state.js';
import { initTheme, toggleTheme, hideModal, showToast } from './core/ui.js';
import { loadSection } from './core/template-loader.js';
import { registerSW } from './core/sw-register.js';
import { initI18n } from './core/i18n.js';
import { SECTIONS } from './core/constants.js';
import type { SectionName } from './core/constants.js';
import { isOnboardingDone } from './core/onboarding-state.js';

/* ── Bootstrap ── */

const state = loadState();
createStore(state);

// Auto-persist on every store change
storeSubscribe('transactions', (v) => saveSlice('transactions', v));
storeSubscribe('budgets', (v) => saveSlice('budgets', v));
storeSubscribe('goals', (v) => saveSlice('goals', v));
storeSubscribe('gamification', (v) => saveSlice('gamification', v));
storeSubscribe('config', (v) => saveSlice('config', v));

// Section mount/unmount registry
type SectionModule = { mount(): void; unmount(): void };
const sectionModules = new Map<string, SectionModule>();

async function loadSectionModule(section: SectionName): Promise<void> {
    await loadSection(section);
    if (!sectionModules.has(section)) {
        try {
            const mod = (await import(`./sections/${section}.js`)) as SectionModule;
            sectionModules.set(section, mod);
        } catch {
            /* section JS not yet implemented — template-only render is fine */
        }
    }
    sectionModules.get(section)?.mount();
}

// Navigation wiring
onNav(async (section) => {
    // Unmount previous
    for (const [, mod] of sectionModules) {
        try { mod.unmount(); } catch { /* safe */ }
    }
    await loadSectionModule(section);
});

// Init subsystems
initEvents();
initTheme();
initNav();
registerSW();
void initI18n();

// Action handlers
onAction('toggle-theme', () => toggleTheme());
onAction('close-modal', () => hideModal());
onAction('quick-add', () => {
    navigateTo(SECTIONS.TRANSACTIONS);
    // Will trigger add form once section mounts
    setTimeout(() => {
        const addBtn = document.querySelector<HTMLButtonElement>('[data-action="open-add-transaction"]');
        addBtn?.click();
    }, 100);
});

// Load initial section — redirect to onboarding if not done
const initialSection = isOnboardingDone()
    ? ((window.location.hash.slice(1) || SECTIONS.DASHBOARD) as SectionName)
    : SECTIONS.ONBOARDING;
void loadSectionModule(initialSection).then(() => {
    if (isOnboardingDone()) showToast('💰 ברוכים הבאים!', 2000);
});
