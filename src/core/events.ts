type ActionHandler = (target: HTMLElement, event: Event) => void;

const handlers = new Map<string, ActionHandler>();

/** Register a data-action handler */
export function onAction(action: string, handler: ActionHandler): void {
    handlers.set(action, handler);
}

/** Unregister a data-action handler */
export function offAction(action: string): void {
    handlers.delete(action);
}

/** Initialize event delegation on a root element */
export function initEvents(root: HTMLElement = document.body): void {
    root.addEventListener('click', (e) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
        if (!target) return;
        const action = target.dataset['action'];
        if (action && handlers.has(action)) {
            e.preventDefault();
            handlers.get(action)!(target, e);
        }
    });
}
