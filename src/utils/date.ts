/** Get today's date as ISO string (YYYY-MM-DD) */
export function today(): string {
    return new Date().toISOString().slice(0, 10);
}

/** Format an ISO date string to localized display */
export function formatDate(iso: string, locale = 'he-IL'): string {
    try {
        return new Date(iso).toLocaleDateString(locale, {
            day: 'numeric',
            month: 'short',
        });
    } catch {
        return iso;
    }
}

/** Get relative time string ("היום", "אתמול", "לפני 3 ימים") */
export function relativeDate(iso: string): string {
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
    if (diff === 0) return 'היום';
    if (diff === 1) return 'אתמול';
    if (diff < 7) return `לפני ${diff} ימים`;
    if (diff < 30) return `לפני ${Math.floor(diff / 7)} שבועות`;
    return formatDate(iso);
}

/** Days remaining until a target date */
export function daysUntil(target: string): number {
    return Math.max(0, Math.ceil((new Date(target).getTime() - Date.now()) / 86_400_000));
}

/** Check if two ISO dates are the same calendar day */
export function isSameDay(a: string, b: string): boolean {
    return a.slice(0, 10) === b.slice(0, 10);
}

/** Start of the current week (Sunday) */
export function startOfWeek(): string {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    return d.toISOString().slice(0, 10);
}

/** Start of the current month */
export function startOfMonth(): string {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().slice(0, 10);
}
