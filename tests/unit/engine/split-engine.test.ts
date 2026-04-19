import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    createEqualSplit,
    createCustomSplit,
    markPaid,
    markUnpaid,
    totalOwed,
    totalPaid,
    validateSplit,
} from '../../../src/engine/split-engine.js';

vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid' });

describe('split-engine', () => {
    it('createEqualSplit divides evenly', () => {
        const split = createEqualSplit('Dinner', 300, ['Alice', 'Bob', 'Carol'], 'Alice');
        expect(split.totalAmount).toBe(300);
        expect(split.participants).toHaveLength(3);
        expect(split.participants[0]!.share).toBe(100);
        expect(split.participants[1]!.share).toBe(100);
        expect(split.participants[2]!.share).toBe(100);
        expect(split.method).toBe('equal');
    });

    it('createEqualSplit handles rounding', () => {
        const split = createEqualSplit('Coffee', 100, ['A', 'B', 'C'], 'A');
        const sum = split.participants.reduce((s, p) => s + p.share, 0);
        expect(Math.abs(sum - 100)).toBeLessThan(0.02);
    });

    it('createEqualSplit marks creator as paid', () => {
        const split = createEqualSplit('Lunch', 200, ['Alice', 'Bob'], 'Alice');
        expect(split.participants[0]!.paid).toBe(true);
        expect(split.participants[1]!.paid).toBe(false);
    });

    it('createCustomSplit sets custom shares', () => {
        const split = createCustomSplit('Trip', 500, [
            { name: 'A', share: 200 },
            { name: 'B', share: 300 },
        ], 'A');
        expect(split.participants[0]!.share).toBe(200);
        expect(split.participants[1]!.share).toBe(300);
        expect(split.method).toBe('custom');
    });

    it('markPaid marks participant and settles when all paid', () => {
        let split = createEqualSplit('Test', 200, ['A', 'B'], 'A');
        expect(split.status).toBe('open');
        split = markPaid(split, 'B');
        expect(split.participants[1]!.paid).toBe(true);
        expect(split.status).toBe('settled');
    });

    it('markUnpaid reopens settled split', () => {
        let split = createEqualSplit('Test', 200, ['A', 'B'], 'A');
        split = markPaid(split, 'B');
        expect(split.status).toBe('settled');
        split = markUnpaid(split, 'B');
        expect(split.status).toBe('open');
    });

    it('totalOwed calculates unpaid total', () => {
        const split = createEqualSplit('Test', 300, ['A', 'B', 'C'], 'A');
        // A is paid (creator), B and C are not
        expect(totalOwed(split)).toBe(200);
    });

    it('totalPaid calculates paid total', () => {
        const split = createEqualSplit('Test', 300, ['A', 'B', 'C'], 'A');
        expect(totalPaid(split)).toBe(100);
    });

    it('validateSplit returns true for valid split', () => {
        const split = createEqualSplit('Test', 300, ['A', 'B', 'C'], 'A');
        expect(validateSplit(split)).toBe(true);
    });

    it('validateSplit returns false when shares dont match total', () => {
        const split = createEqualSplit('Test', 300, ['A', 'B', 'C'], 'A');
        split.participants[0]!.share = 50; // Tamper with share
        expect(validateSplit(split)).toBe(false);
    });
});
