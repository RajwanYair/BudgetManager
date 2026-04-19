/**
 * Family/Group engine — member management, permissions, spending tracking.
 */

import type { FamilyGroup, FamilyMember, FamilyRole } from '../types/family.js';
import { ROLE_PERMISSIONS, AVATAR_COLORS } from '../types/family.js';
import type { Transaction } from '../types/budget.js';

const STORAGE_KEY = 'bm_family_group';

/** Generate a 6-char invite code */
export function generateInviteCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no ambiguous: 0/O, 1/I
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
}

/** Create a new family group */
export function createFamily(name: string, ownerName: string): FamilyGroup {
    const ownerId = crypto.randomUUID();
    const group: FamilyGroup = {
        id: crypto.randomUUID(),
        name,
        createdAt: Date.now(),
        members: [{
            id: ownerId,
            name: ownerName,
            role: 'owner',
            joinedAt: Date.now(),
            spendingLimit: 0,
            color: AVATAR_COLORS[0],
        }],
        inviteCode: generateInviteCode(),
        sharedCategories: [],
    };
    _save(group);
    return group;
}

/** Add a member to the family */
export function addMember(
    group: FamilyGroup,
    name: string,
    role: FamilyRole = 'member',
): FamilyGroup {
    const color = AVATAR_COLORS[group.members.length % AVATAR_COLORS.length];
    const member: FamilyMember = {
        id: crypto.randomUUID(),
        name,
        role,
        joinedAt: Date.now(),
        spendingLimit: 0,
        color,
    };
    const updated = { ...group, members: [...group.members, member] };
    _save(updated);
    return updated;
}

/** Remove a member by ID */
export function removeMember(group: FamilyGroup, memberId: string): FamilyGroup {
    const member = group.members.find(m => m.id === memberId);
    if (member?.role === 'owner') throw new Error('Cannot remove owner');
    const updated = { ...group, members: group.members.filter(m => m.id !== memberId) };
    _save(updated);
    return updated;
}

/** Update a member's role */
export function setMemberRole(group: FamilyGroup, memberId: string, role: FamilyRole): FamilyGroup {
    const updated = {
        ...group,
        members: group.members.map(m => m.id === memberId ? { ...m, role } : m),
    };
    _save(updated);
    return updated;
}

/** Set spending limit for a member */
export function setSpendingLimit(group: FamilyGroup, memberId: string, limit: number): FamilyGroup {
    const updated = {
        ...group,
        members: group.members.map(m => m.id === memberId ? { ...m, spendingLimit: limit } : m),
    };
    _save(updated);
    return updated;
}

/** Regenerate invite code */
export function regenerateInviteCode(group: FamilyGroup): FamilyGroup {
    const updated = { ...group, inviteCode: generateInviteCode() };
    _save(updated);
    return updated;
}

/** Check if a member can perform an action */
export function canPerform(role: FamilyRole, action: keyof typeof ROLE_PERMISSIONS.owner): boolean {
    return ROLE_PERMISSIONS[role][action];
}

/** Get total spending by a member in a given month */
export function memberMonthlySpending(
    transactions: Transaction[],
    memberId: string,
    year: number,
    month: number,
): number {
    return transactions
        .filter(t =>
            t.type === 'expense' &&
            (t as Transaction & { memberId?: string }).memberId === memberId &&
            new Date(t.date).getFullYear() === year &&
            new Date(t.date).getMonth() + 1 === month,
        )
        .reduce((sum, t) => sum + t.amount, 0);
}

/** Check if member is over spending limit */
export function isOverLimit(
    member: FamilyMember,
    transactions: Transaction[],
    year: number,
    month: number,
): boolean {
    if (member.spendingLimit <= 0) return false;
    return memberMonthlySpending(transactions, member.id, year, month) > member.spendingLimit;
}

/** Get spending summary for all members */
export function familySpendingSummary(
    group: FamilyGroup,
    transactions: Transaction[],
    year: number,
    month: number,
): Array<{ member: FamilyMember; spent: number; limit: number; overLimit: boolean }> {
    return group.members.map(member => {
        const spent = memberMonthlySpending(transactions, member.id, year, month);
        return {
            member,
            spent,
            limit: member.spendingLimit,
            overLimit: member.spendingLimit > 0 && spent > member.spendingLimit,
        };
    });
}

/** Load family group from storage */
export function loadFamily(): FamilyGroup | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) as FamilyGroup : null;
    } catch { return null; }
}

/** Delete family group */
export function deleteFamily(): void {
    localStorage.removeItem(STORAGE_KEY);
}

/* ── Internal ── */
function _save(group: FamilyGroup): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(group)); } catch { /* quota */ }
}
