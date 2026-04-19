/**
 * Family / Group Mode types — shared budgets with multiple members.
 */

export type FamilyRole = 'owner' | 'admin' | 'member' | 'child';

export interface FamilyMember {
    id: string;
    name: string;
    role: FamilyRole;
    joinedAt: number;
    /** Monthly spending limit — 0 = unlimited */
    spendingLimit: number;
    /** Avatar color — hex */
    color: string;
}

export interface FamilyGroup {
    id: string;
    name: string;
    createdAt: number;
    members: FamilyMember[];
    /** Invite code for joining */
    inviteCode: string;
    /** Shared budget categories — empty = share all */
    sharedCategories: string[];
}

export const ROLE_PERMISSIONS: Record<FamilyRole, {
    canAddTransactions: boolean;
    canEditOthers: boolean;
    canManageMembers: boolean;
    canDeleteBudget: boolean;
    canViewAll: boolean;
    canSetLimits: boolean;
}> = {
    owner: {
        canAddTransactions: true,
        canEditOthers: true,
        canManageMembers: true,
        canDeleteBudget: true,
        canViewAll: true,
        canSetLimits: true,
    },
    admin: {
        canAddTransactions: true,
        canEditOthers: true,
        canManageMembers: true,
        canDeleteBudget: false,
        canViewAll: true,
        canSetLimits: true,
    },
    member: {
        canAddTransactions: true,
        canEditOthers: false,
        canManageMembers: false,
        canDeleteBudget: false,
        canViewAll: true,
        canSetLimits: false,
    },
    child: {
        canAddTransactions: true,
        canEditOthers: false,
        canManageMembers: false,
        canDeleteBudget: false,
        canViewAll: false,
        canSetLimits: false,
    },
};

export const AVATAR_COLORS = [
    '#4CAF50', '#2196F3', '#FF9800', '#E91E63',
    '#9C27B0', '#00BCD4', '#FF5722', '#607D8B',
] as const;
