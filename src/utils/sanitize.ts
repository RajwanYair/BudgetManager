const ENTITY_MAP: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
    '`': '&#96;',
};

const ENTITY_RE = /[&<>"'/`]/g;

/** Escape HTML entities in a string to prevent XSS */
export function sanitize(str: string): string {
    return str.replace(ENTITY_RE, (ch) => ENTITY_MAP[ch] ?? ch);
}

/** Strip all HTML tags from a string */
export function stripTags(str: string): string {
    return str.replace(/<[^>]*>/g, '');
}

/** Sanitize and trim user input, with max length */
export function sanitizeInput(input: string, maxLength = 500): string {
    return sanitize(input.trim().slice(0, maxLength));
}

/** Sanitize a number input — NaN returns 0, clamp to range */
export function sanitizeNumber(input: string | number, min = 0, max = 1_000_000): number {
    const num = typeof input === 'string' ? parseFloat(input) : input;
    if (isNaN(num)) return 0;
    return Math.min(Math.max(num, min), max);
}

/** Validate an ISO date string */
export function isValidDate(dateStr: string): boolean {
    const d = new Date(dateStr);
    return !isNaN(d.getTime()) && /^\d{4}-\d{2}-\d{2}/.test(dateStr);
}

/** Sanitize an array of tags — escape each, remove empty, deduplicate */
export function sanitizeTags(tags: string[]): string[] {
    return [...new Set(tags.map(t => sanitize(t.trim().slice(0, 50))).filter(Boolean))];
}
