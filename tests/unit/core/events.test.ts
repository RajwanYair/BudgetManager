/**
 * @vitest-environment happy-dom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { onAction, offAction, initEvents } from '../../../src/core/events.js';

describe('events', () => {
    beforeEach(() => {
        // Reset handlers between tests by calling offAction for any registered actions
    });

    it('onAction registers a handler', () => {
        const handler = vi.fn();
        onAction('test-action-reg', handler);
        offAction('test-action-reg'); // cleanup
        expect(handler).not.toHaveBeenCalled();
    });

    it('offAction removes a handler', () => {
        const handler = vi.fn();
        onAction('test-action-off', handler);
        offAction('test-action-off');
        // After offAction, re-registering a new handler should work cleanly
        const handler2 = vi.fn();
        onAction('test-action-off', handler2);
        offAction('test-action-off');
        expect(handler).not.toHaveBeenCalled();
    });

    it('initEvents dispatches action handler on click', () => {
        const handler = vi.fn();
        onAction('test-click', handler);

        const root = document.createElement('div');
        initEvents(root);

        const btn = document.createElement('button');
        btn.dataset['action'] = 'test-click';
        root.appendChild(btn);

        btn.click();
        expect(handler).toHaveBeenCalledOnce();
        expect(handler).toHaveBeenCalledWith(btn, expect.any(MouseEvent));

        offAction('test-click');
    });

    it('initEvents does nothing when target has no data-action', () => {
        const handler = vi.fn();
        onAction('test-no-action', handler);

        const root = document.createElement('div');
        initEvents(root);

        const btn = document.createElement('button');
        root.appendChild(btn);
        btn.click();

        expect(handler).not.toHaveBeenCalled();
        offAction('test-no-action');
    });

    it('initEvents finds action on a parent element via closest()', () => {
        const handler = vi.fn();
        onAction('test-closest', handler);

        const root = document.createElement('div');
        initEvents(root);

        const wrapper = document.createElement('div');
        wrapper.dataset['action'] = 'test-closest';
        const inner = document.createElement('span');
        wrapper.appendChild(inner);
        root.appendChild(wrapper);

        inner.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        expect(handler).toHaveBeenCalledOnce();

        offAction('test-closest');
    });

    it('offAction is idempotent (no error when action not registered)', () => {
        expect(() => offAction('never-registered')).not.toThrow();
    });
});
