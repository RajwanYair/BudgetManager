import type { Budget, Goal, Transaction } from "../types/budget.js";
import type { AppConfig } from "../types/config.js";
import type { GamificationState } from "../types/gamification.js";
import type { RecurringTransaction } from "../types/recurring.js";
import type { Friend, SplitExpense } from "../types/split.js";
import { STORAGE_KEYS } from "./constants.js";

export interface StoreState {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  gamification: GamificationState;
  config: AppConfig;
  recurringItems: RecurringTransaction[];
  splits: SplitExpense[];
  friends: Friend[];
}

type Listener<K extends keyof StoreState> = (
  value: StoreState[K],
  key: K,
) => void;
type AnyListener = Listener<keyof StoreState>;

const listeners = new Map<keyof StoreState, Set<AnyListener>>();

let _state: StoreState;

function notify<K extends keyof StoreState>(key: K) {
  const set = listeners.get(key);
  if (set) {
    for (const fn of set) fn(_state[key], key);
  }
}

/** Create the reactive store proxy */
function createStore(initial: StoreState): StoreState {
  _state = new Proxy(initial, {
    set(target, prop, value) {
      if (typeof prop !== "string" || !(prop in target)) {
        return Reflect.set(target, prop, value);
      }
      const key = prop as keyof StoreState;
      target[key] = value;
      notify(key);
      return true;
    },
  });
  return _state;
}

export function storeGet<K extends keyof StoreState>(key: K): StoreState[K] {
  return _state[key];
}

export function storeSet<K extends keyof StoreState>(
  key: K,
  value: StoreState[K],
): void {
  _state[key] = value;
}

export function storeSubscribe<K extends keyof StoreState>(
  key: K,
  fn: Listener<K>,
): () => void {
  if (!listeners.has(key)) listeners.set(key, new Set());
  const set = listeners.get(key)!;
  set.add(fn as AnyListener);
  return () => set.delete(fn as AnyListener);
}

export function storeSnapshot(): Readonly<StoreState> {
  return { ..._state };
}

/** Persist a slice to localStorage */
export function storePersist<K extends keyof StoreState>(key: K): void {
  const storageKey =
    STORAGE_KEYS[key.toUpperCase() as keyof typeof STORAGE_KEYS];
  if (storageKey) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(_state[key]));
    } catch {
      /* quota exceeded — silent */
    }
  }
}

export { createStore };
