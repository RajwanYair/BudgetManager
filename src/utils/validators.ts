/** Validate a transaction amount (positive, finite, reasonable) */
export function isValidAmount(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value) && value > 0 && value < 10_000_000;
}

/** Validate an ISO date string */
export function isValidDate(value: unknown): value is string {
    if (typeof value !== 'string') return false;
    const d = new Date(value);
    return !Number.isNaN(d.getTime());
}

/** Validate a non-empty trimmed string (max length) */
export function isValidString(value: unknown, maxLength = 200): value is string {
    return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

/** Validate a category ID exists */
export function isValidCategory(id: unknown, validIds: readonly string[]): boolean {
    return typeof id === 'string' && validIds.includes(id);
}
