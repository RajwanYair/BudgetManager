/**
 * Auth service — Anonymous local-only mode + Google OAuth for sync.
 * For v0.8.0: Stub that manages a user ID and sync token.
 */
import { STORAGE_KEYS } from '../core/constants.js';

export interface AuthState {
    userId: string;
    mode: 'local' | 'google';
    token: string | null;
    expiresAt: number;
}

const AUTH_KEY = 'bm_auth';

let _auth: AuthState = {
    userId: '',
    mode: 'local',
    token: null,
    expiresAt: 0,
};

export function initAuth(): AuthState {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) {
        try {
            _auth = JSON.parse(stored) as AuthState;
        } catch { /* use default */ }
    }

    if (!_auth.userId) {
        _auth.userId = crypto.randomUUID();
        _auth.mode = 'local';
        _saveAuth();
    }

    return { ..._auth };
}

export function getAuth(): AuthState {
    return { ..._auth };
}

export function getUserId(): string {
    return _auth.userId;
}

export function isAuthenticated(): boolean {
    if (_auth.mode === 'local') return true;
    return !!_auth.token && _auth.expiresAt > Date.now();
}

/** Set Google OAuth token from external auth flow */
export function setGoogleToken(token: string, expiresInMs: number): void {
    _auth.mode = 'google';
    _auth.token = token;
    _auth.expiresAt = Date.now() + expiresInMs;
    _saveAuth();
}

/** Revert to local-only mode */
export function signOut(): void {
    _auth.mode = 'local';
    _auth.token = null;
    _auth.expiresAt = 0;
    _saveAuth();
}

/** Check if token needs refresh (within 5 min of expiry) */
export function needsRefresh(): boolean {
    if (_auth.mode === 'local') return false;
    return _auth.expiresAt - Date.now() < 5 * 60_000;
}

function _saveAuth(): void {
    localStorage.setItem(AUTH_KEY, JSON.stringify(_auth));
}
