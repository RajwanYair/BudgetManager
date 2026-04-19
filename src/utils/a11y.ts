/**
 * Accessibility utilities — keyboard navigation, ARIA management, focus trap.
 */

/** Trap focus within a container (for modals) */
export function trapFocus(container: HTMLElement): () => void {
    const focusable = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handler(e: KeyboardEvent): void {
        if (e.key !== 'Tab') return;
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last?.focus();
            }
        } else {
            if (document.activeElement === last) {
                e.preventDefault();
                first?.focus();
            }
        }
    }

    container.addEventListener('keydown', handler);
    first?.focus();

    return () => container.removeEventListener('keydown', handler);
}

/** Announce a message to screen readers via live region */
export function announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    let region = document.getElementById('a11y-live-region');
    if (!region) {
        region = document.createElement('div');
        region.id = 'a11y-live-region';
        region.setAttribute('aria-live', priority);
        region.setAttribute('aria-atomic', 'true');
        region.className = 'sr-only';
        document.body.appendChild(region);
    }
    region.setAttribute('aria-live', priority);
    region.textContent = '';
    // Force reflow for screen readers
    requestAnimationFrame(() => {
        region!.textContent = message;
    });
}

/** Set up keyboard navigation for a list of items */
export function initArrowNav(container: HTMLElement, selector: string): void {
    container.addEventListener('keydown', (e) => {
        const items = [...container.querySelectorAll<HTMLElement>(selector)];
        const idx = items.indexOf(document.activeElement as HTMLElement);
        if (idx === -1) return;

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            items[(idx + 1) % items.length]?.focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            items[(idx - 1 + items.length) % items.length]?.focus();
        }
    });
}

/** Ensure proper ARIA labels on interactive elements */
export function auditAccessibility(): string[] {
    const issues: string[] = [];

    // Check buttons without accessible names
    document.querySelectorAll('button').forEach((btn) => {
        if (!btn.textContent?.trim() && !btn.getAttribute('aria-label')) {
            issues.push(`Button without accessible name: ${btn.outerHTML.slice(0, 80)}`);
        }
    });

    // Check images without alt text
    document.querySelectorAll('img').forEach((img) => {
        if (!img.getAttribute('alt') && !img.getAttribute('role')) {
            issues.push(`Image without alt text: ${img.outerHTML.slice(0, 80)}`);
        }
    });

    // Check inputs without labels
    document.querySelectorAll('input, select, textarea').forEach((input) => {
        const id = input.getAttribute('id');
        const label = id ? document.querySelector(`label[for="${id}"]`) : null;
        const ariaLabel = input.getAttribute('aria-label') || input.getAttribute('aria-labelledby');
        if (!label && !ariaLabel && !input.getAttribute('placeholder')) {
            issues.push(`Input without label: ${input.outerHTML.slice(0, 80)}`);
        }
    });

    return issues;
}
