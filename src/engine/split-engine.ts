/**
 * Split expense engine — equal/custom division, settlement tracking.
 */
import type { SplitExpense, SplitParticipant, SplitMethod } from '../types/split.js';

/** Create a split expense with equal division */
export function createEqualSplit(
    title: string,
    totalAmount: number,
    participantNames: string[],
    createdBy: string,
    category = '',
    note = '',
): SplitExpense {
    const share = Math.round((totalAmount / participantNames.length) * 100) / 100;
    const participants: SplitParticipant[] = participantNames.map((name) => ({
        name,
        share,
        paid: name === createdBy,
    }));

    // Fix rounding — assign remainder to first participant
    const remainder = Math.round((totalAmount - share * participantNames.length) * 100) / 100;
    if (remainder !== 0 && participants[0]) {
        participants[0].share = Math.round((participants[0].share + remainder) * 100) / 100;
    }

    return {
        id: crypto.randomUUID(),
        title,
        totalAmount,
        method: 'equal',
        participants,
        createdBy,
        createdAt: new Date().toISOString(),
        status: 'open',
        category,
        note,
    };
}

/** Create a split with custom amounts per participant */
export function createCustomSplit(
    title: string,
    totalAmount: number,
    participantShares: { name: string; share: number }[],
    createdBy: string,
    category = '',
    note = '',
): SplitExpense {
    const participants: SplitParticipant[] = participantShares.map((p) => ({
        name: p.name,
        share: Math.round(p.share * 100) / 100,
        paid: p.name === createdBy,
    }));

    return {
        id: crypto.randomUUID(),
        title,
        totalAmount,
        method: 'custom',
        participants,
        createdBy,
        createdAt: new Date().toISOString(),
        status: 'open',
        category,
        note,
    };
}

/** Mark a participant as paid */
export function markPaid(split: SplitExpense, participantName: string): SplitExpense {
    const participants = split.participants.map((p) =>
        p.name === participantName ? { ...p, paid: true } : p,
    );
    const allPaid = participants.every((p) => p.paid);
    return { ...split, participants, status: allPaid ? 'settled' : 'open' };
}

/** Mark a participant as unpaid */
export function markUnpaid(split: SplitExpense, participantName: string): SplitExpense {
    const participants = split.participants.map((p) =>
        p.name === participantName ? { ...p, paid: false } : p,
    );
    return { ...split, participants, status: 'open' };
}

/** Get total still owed (unpaid shares) */
export function totalOwed(split: SplitExpense): number {
    return split.participants
        .filter((p) => !p.paid)
        .reduce((sum, p) => sum + p.share, 0);
}

/** Get total paid so far */
export function totalPaid(split: SplitExpense): number {
    return split.participants
        .filter((p) => p.paid)
        .reduce((sum, p) => sum + p.share, 0);
}

/** Validate split: shares should sum to total */
export function validateSplit(split: SplitExpense): boolean {
    const sharesSum = Math.round(split.participants.reduce((s, p) => s + p.share, 0) * 100) / 100;
    return Math.abs(sharesSum - split.totalAmount) < 0.01;
}
