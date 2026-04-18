const ENTITY_MAP: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
};

const ENTITY_RE = /[&<>"']/g;

/** Escape HTML entities in a string to prevent XSS */
export function sanitize(str: string): string {
    return str.replace(ENTITY_RE, (ch) => ENTITY_MAP[ch] ?? ch);
}

/** Strip all HTML tags from a string */
export function stripTags(str: string): string {
    return str.replace(/<[^>]*>/g, '');
}
