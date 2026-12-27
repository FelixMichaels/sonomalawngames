"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Map<string, Set<() => void>>();

function emit(key: string) {
  listeners.get(key)?.forEach((listener) => listener());
}

function subscribe(key: string, onStoreChange: () => void) {
  let bucket = listeners.get(key);
  if (!bucket) {
    bucket = new Set();
    listeners.set(key, bucket);
  }
  bucket.add(onStoreChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key === key) onStoreChange();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    bucket?.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function mergeStored<T>(initial: T, parsed: unknown): T {
  if (
    parsed &&
    typeof parsed === "object" &&
    !Array.isArray(parsed) &&
    initial &&
    typeof initial === "object" &&
    !Array.isArray(initial)
  ) {
    return { ...initial, ...parsed };
  }
  return parsed as T;
}

function readStored<T>(key: string, initial: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return initial;
    return mergeStored(initial, JSON.parse(raw) as unknown);
  } catch {
    return initial;
  }
}

export function usePersistedState<T>(key: string, initial: T) {
  const getSnapshot = useCallback(
    () => JSON.stringify(readStored(key, initial)),
    [initial, key],
  );
  const getServerSnapshot = useCallback(() => JSON.stringify(initial), [initial]);

  const raw = useSyncExternalStore(
    (onStoreChange) => subscribe(key, onStoreChange),
    getSnapshot,
    getServerSnapshot,
  );

  const state = JSON.parse(raw) as T;

  const setState = useCallback(
    (updater: T | ((current: T) => T)) => {
      const current = readStored(key, initial);
      const next =
        typeof updater === "function"
          ? (updater as (current: T) => T)(current)
          : updater;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Private browsing or a full quota should not break play.
      }
      emit(key);
    },
    [initial, key],
  );

  return { state, setState };
}
