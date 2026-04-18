import type { SectionName } from './constants.js';
import { SECTIONS } from './constants.js';

type NavCallback = (section: SectionName) => void;

let _currentSection: SectionName = SECTIONS.DASHBOARD;
const navListeners: Set<NavCallback> = new Set();

/** Get current active section */
export function currentSection(): SectionName {
    return _currentSection;
}

/** Navigate to a section by hash */
export function navigateTo(section: SectionName): void {
    if (_currentSection === section) return;
    _currentSection = section;
    window.location.hash = section;
    for (const fn of navListeners) fn(section);
    updateNavUI(section);
}

/** Subscribe to nav changes */
export function onNav(fn: NavCallback): () => void {
    navListeners.add(fn);
    return () => navListeners.delete(fn);
}

/** Initialize hash-based router */
export function initNav(): void {
    const onHashChange = () => {
        const hash = window.location.hash.slice(1) as SectionName;
        const validSections = Object.values(SECTIONS) as string[];
        if (validSections.includes(hash)) {
            _currentSection = hash;
            for (const fn of navListeners) fn(hash);
            updateNavUI(hash);
        }
    };

    window.addEventListener('hashchange', onHashChange);

    // Initial route
    const initial = window.location.hash.slice(1) as SectionName;
    const validSections = Object.values(SECTIONS) as string[];
    if (validSections.includes(initial)) {
        _currentSection = initial;
    } else {
        window.location.hash = SECTIONS.DASHBOARD;
    }
    updateNavUI(_currentSection);
}

/** Highlight active nav item */
function updateNavUI(section: SectionName): void {
    const items = document.querySelectorAll<HTMLElement>('.nav-item');
    for (const item of items) {
        const isActive = item.dataset['section'] === section;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-current', isActive ? 'page' : 'false');
    }
}
