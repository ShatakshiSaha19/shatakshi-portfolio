"use client";

import { useSyncExternalStore } from "react";

/** Tiny external store — lets non-React code (WebGL loop, Lenis) share state without re-renders. */
export function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set: (next: T) => {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((l) => l());
    },
    subscribe: (l: () => void) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

export type Store<T> = ReturnType<typeof createStore<T>>;

export function useStore<T>(store: Store<T>, serverValue?: T): T {
  return useSyncExternalStore(store.subscribe, store.get, () =>
    serverValue === undefined ? store.get() : serverValue,
  );
}

export const activeSection = createStore<string>("hero");
export const paletteOpen = createStore(false);
export const toastMessage = createStore<{ id: number; text: string } | null>(null);

let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function toast(text: string) {
  toastMessage.set({ id: Date.now(), text });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastMessage.set(null), 2600);
}
