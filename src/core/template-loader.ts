import type { SectionName } from './constants.js';
import { el } from './dom.js';
import { createSkeleton } from './ui.js';

const loaded = new Set<string>();

/** Load a section's template HTML into the main container */
export async function loadSection(section: SectionName): Promise<void> {
    const main = el.main;

    // Show skeleton while loading
    main.innerHTML = '';
    main.appendChild(createSkeleton(5));

    try {
        const module = await import(`../templates/${section}.html?raw`);
        const html = module.default as string;
        main.innerHTML = html;
        loaded.add(section);
    } catch {
        main.innerHTML = `<div class="empty-state"><p>😕 לא הצלחנו לטעון את הדף</p></div>`;
    }
}

/** Check if a section template is already loaded */
export function isSectionLoaded(section: SectionName): boolean {
    return loaded.has(section);
}
