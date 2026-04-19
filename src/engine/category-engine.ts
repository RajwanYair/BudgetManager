/**
 * Custom Categories — user-defined expense/income categories.
 */

export interface CustomCategory {
    id: string;
    name: string;
    nameHe: string;
    emoji: string;
    type: 'expense' | 'income';
    color: string;
    createdAt: number;
    sortOrder: number;
}

const STORAGE_KEY = 'bm_custom_categories';

export function loadCustomCategories(): CustomCategory[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) as CustomCategory[] : [];
    } catch { return []; }
}

export function saveCustomCategories(cats: CustomCategory[]): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cats)); } catch { /* quota */ }
}

export function addCategory(cats: CustomCategory[], cat: Omit<CustomCategory, 'id' | 'createdAt' | 'sortOrder'>): CustomCategory[] {
    const newCat: CustomCategory = {
        ...cat,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        sortOrder: cats.length,
    };
    const updated = [...cats, newCat];
    saveCustomCategories(updated);
    return updated;
}

export function removeCategory(cats: CustomCategory[], id: string): CustomCategory[] {
    const updated = cats.filter(c => c.id !== id);
    saveCustomCategories(updated);
    return updated;
}

export function updateCategory(cats: CustomCategory[], id: string, patch: Partial<CustomCategory>): CustomCategory[] {
    const updated = cats.map(c => c.id === id ? { ...c, ...patch, id } : c);
    saveCustomCategories(updated);
    return updated;
}

export function reorderCategories(cats: CustomCategory[], ids: string[]): CustomCategory[] {
    const map = new Map(cats.map(c => [c.id, c]));
    const reordered = ids.map((id, i) => {
        const cat = map.get(id);
        return cat ? { ...cat, sortOrder: i } : null;
    }).filter((c): c is CustomCategory => c !== null);
    // Add any missing categories at the end
    for (const cat of cats) {
        if (!ids.includes(cat.id)) {
            reordered.push({ ...cat, sortOrder: reordered.length });
        }
    }
    saveCustomCategories(reordered);
    return reordered;
}

export function getCategoriesByType(cats: CustomCategory[], type: 'expense' | 'income'): CustomCategory[] {
    return cats.filter(c => c.type === type).sort((a, b) => a.sortOrder - b.sortOrder);
}

export const DEFAULT_COLORS = [
    '#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0',
    '#00BCD4', '#FF5722', '#607D8B', '#795548', '#CDDC39',
] as const;
