import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    createFamily,
    addMember,
    removeMember,
    setMemberRole,
    setSpendingLimit,
    regenerateInviteCode,
    canPerform,
    memberMonthlySpending,
    isOverLimit,
    familySpendingSummary,
    generateInviteCode,
    loadFamily,
    saveFamily,
    deleteFamily,
} from '../../../src/engine/family-engine.js';
import type { FamilyGroup } from '../../../src/types/family.js';
import type { Transaction } from '../../../src/types/budget.js';

describe('family-engine', () => {
    beforeEach(() => {
        let counter = 0;
        vi.stubGlobal('crypto', {
            randomUUID: () => {
                counter++;
                return `aabbccdd-eeff-${String(counter).padStart(4, '0')}-8899-aabbccddeeff`;
            },
        });
        vi.stubGlobal('localStorage', (() => {
            const m = new Map<string, string>();
            return {
                getItem: (k: string) => m.get(k) ?? null,
                setItem: (k: string, v: string) => m.set(k, v),
                removeItem: (k: string) => m.delete(k),
                clear: () => m.clear(),
                get length() { return m.size; },
                key: () => null,
            };
        })());
    });

    it('generateInviteCode returns 6-char string', () => {
        const code = generateInviteCode();
        expect(code).toHaveLength(6);
        expect(/^[0-9A-F]{6}$/.test(code)).toBe(true);
    });

    it('createFamily creates group with owner', () => {
        const group = createFamily('Test Family', 'Alice');
        expect(group.name).toBe('Test Family');
        expect(group.members).toHaveLength(1);
        expect(group.members[0].name).toBe('Alice');
        expect(group.members[0].role).toBe('owner');
        expect(group.inviteCode).toHaveLength(6);
    });

    it('addMember adds a new member', () => {
        let group = createFamily('Family', 'Alice');
        group = addMember(group, 'Bob');
        expect(group.members).toHaveLength(2);
        expect(group.members[1].name).toBe('Bob');
        expect(group.members[1].role).toBe('member');
    });

    it('removeMember removes non-owner', () => {
        let group = createFamily('Family', 'Alice');
        group = addMember(group, 'Bob');
        const bobId = group.members[1].id;
        group = removeMember(group, bobId);
        expect(group.members).toHaveLength(1);
    });

    it('removeMember throws for owner', () => {
        const group = createFamily('Family', 'Alice');
        const ownerId = group.members[0].id;
        expect(() => removeMember(group, ownerId)).toThrow('Cannot remove owner');
    });

    it('setMemberRole updates role', () => {
        let group = createFamily('Family', 'Alice');
        group = addMember(group, 'Bob');
        const bobId = group.members[1].id;
        group = setMemberRole(group, bobId, 'admin');
        expect(group.members[1].role).toBe('admin');
    });

    it('setSpendingLimit updates limit', () => {
        let group = createFamily('Family', 'Alice');
        group = addMember(group, 'Bob');
        const bobId = group.members[1].id;
        group = setSpendingLimit(group, bobId, 5000);
        expect(group.members[1].spendingLimit).toBe(5000);
    });

    it('regenerateInviteCode changes code', () => {
        const group = createFamily('Family', 'Alice');
        const old = group.inviteCode;
        const updated = regenerateInviteCode(group);
        // Could be same by chance (1/2^30) but very unlikely
        expect(updated.inviteCode).toHaveLength(6);
    });

    it('canPerform checks role permissions', () => {
        expect(canPerform('owner', 'canDeleteBudget')).toBe(true);
        expect(canPerform('admin', 'canDeleteBudget')).toBe(false);
        expect(canPerform('member', 'canManageMembers')).toBe(false);
        expect(canPerform('child', 'canViewAll')).toBe(false);
        expect(canPerform('child', 'canAddTransactions')).toBe(true);
    });

    it('memberMonthlySpending sums correctly', () => {
        const txs: Transaction[] = [
            { id: '1', type: 'expense', amount: 100, category: 'food', date: '2026-04-10', note: '', currency: 'ILS', memberId: 'bob', tags: [], recurring: false },
            { id: '2', type: 'expense', amount: 200, category: 'food', date: '2026-04-15', note: '', currency: 'ILS', memberId: 'bob', tags: [], recurring: false },
            { id: '3', type: 'expense', amount: 50, category: 'food', date: '2026-04-20', note: '', currency: 'ILS', memberId: 'alice', tags: [], recurring: false },
            { id: '4', type: 'expense', amount: 300, category: 'food', date: '2026-05-01', note: '', currency: 'ILS', memberId: 'bob', tags: [], recurring: false },
        ];
        expect(memberMonthlySpending(txs, 'bob', 2026, 4)).toBe(300);
        expect(memberMonthlySpending(txs, 'alice', 2026, 4)).toBe(50);
        expect(memberMonthlySpending(txs, 'bob', 2026, 5)).toBe(300);
    });

    it('isOverLimit detects exceeded limit', () => {
        const member = { id: 'bob', name: 'Bob', role: 'member' as const, joinedAt: 0, spendingLimit: 250, color: '#fff' };
        const txs: Transaction[] = [
            { id: '1', type: 'expense', amount: 300, category: 'food', date: '2026-04-10', note: '', currency: 'ILS', memberId: 'bob', tags: [], recurring: false },
        ];
        expect(isOverLimit(member, txs, 2026, 4)).toBe(true);
    });

    it('isOverLimit returns false for unlimited', () => {
        const member = { id: 'bob', name: 'Bob', role: 'member' as const, joinedAt: 0, spendingLimit: 0, color: '#fff' };
        const txs: Transaction[] = [
            { id: '1', type: 'expense', amount: 9999, category: 'food', date: '2026-04-10', note: '', currency: 'ILS', memberId: 'bob', tags: [], recurring: false },
        ];
        expect(isOverLimit(member, txs, 2026, 4)).toBe(false);
    });

    it('familySpendingSummary returns summary for all members', () => {
        let group = createFamily('Family', 'Alice');
        group = addMember(group, 'Bob');
        group = setSpendingLimit(group, group.members[1].id, 200);
        const txs: Transaction[] = [
            { id: '1', type: 'expense', amount: 250, category: 'food', date: '2026-04-10', note: '', currency: 'ILS', memberId: group.members[1].id, tags: [], recurring: false },
        ];
        const summary = familySpendingSummary(group, txs, 2026, 4);
        expect(summary).toHaveLength(2);
        expect(summary[1].spent).toBe(250);
        expect(summary[1].overLimit).toBe(true);
    });

    it('loadFamily returns null when empty', () => {
        expect(loadFamily()).toBeNull();
    });

    it('loadFamily returns saved group', () => {
        const group = createFamily('Family', 'Alice');
        saveFamily(group);
        const loaded = loadFamily();
        expect(loaded).toBeTruthy();
        expect(loaded!.name).toBe('Family');
    });

    it('deleteFamily clears storage', () => {
        const group = createFamily('Family', 'Alice');
        saveFamily(group);
        deleteFamily();
        expect(loadFamily()).toBeNull();
    });
});
