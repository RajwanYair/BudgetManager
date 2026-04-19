// @vitest-environment happy-dom

import { describe, it, expect } from 'vitest';

import { formatBytes, createReceiptUrl } from '../../../src/services/receipts.js';

describe('receipt service', () => {
    it('formatBytes formats bytes', () => {
        expect(formatBytes(500)).toBe('500 B');
        expect(formatBytes(1024)).toBe('1.0 KB');
        expect(formatBytes(1536)).toBe('1.5 KB');
        expect(formatBytes(1048576)).toBe('1.0 MB');
        expect(formatBytes(2621440)).toBe('2.5 MB');
    });

    it('formatBytes handles 0', () => {
        expect(formatBytes(0)).toBe('0 B');
    });

    it('formatBytes handles small values', () => {
        expect(formatBytes(1)).toBe('1 B');
        expect(formatBytes(1023)).toBe('1023 B');
    });

    it('formatBytes handles exact boundaries', () => {
        expect(formatBytes(1024)).toBe('1.0 KB');
        expect(formatBytes(1048576)).toBe('1.0 MB');
    });

    it('createReceiptUrl creates object URL', () => {
        const blob = new Blob(['test'], { type: 'image/jpeg' });
        const url = createReceiptUrl(blob);
        expect(url).toBeTruthy();
        expect(typeof url).toBe('string');
        URL.revokeObjectURL(url);
    });

    it('createReceiptUrl works with different mime types', () => {
        const png = new Blob(['png'], { type: 'image/png' });
        const url = createReceiptUrl(png);
        expect(url).toBeTruthy();
        URL.revokeObjectURL(url);
    });

    it('createCaptureInput returns file input', async () => {
        const { createCaptureInput } = await import('../../../src/services/receipts.js');
        const input = createCaptureInput(() => {});
        expect(input.type).toBe('file');
        expect(input.accept).toBe('image/*');
        expect(input.capture).toBe('environment');
    });
});
