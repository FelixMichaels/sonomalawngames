"use client";

import { usePersistedState } from "@/lib/play-storage";

const STORAGE_KEY = "slg-play-jenga";

type JengaState = {
  blocksPulled: number;
};

const initialState: JengaState = { blocksPulled: 0 };

export function JengaTurnCounter() {
  const { state, setState } = usePersistedState(STORAGE_KEY, initialState);

  return (
    <section className="border border-line bg-cream p-4 sm:p-7">
      <h2 className="font-serif text-2xl text-forest sm:text-3xl">Blocks pulled</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Tap after each successful pull. The count stays on this phone if the
        page reloads.
      </p>
      <p aria-live="polite" className="mt-6 text-center font-serif text-7xl text-forest">
        {state.blocksPulled}
      </p>
      <button
        type="button"
        onClick={() =>
          setState((current) => ({ blocksPulled: current.blocksPulled + 1 }))
        }
        className="mt-6 w-full rounded-full bg-forest px-4 py-4 text-lg font-semibold text-linen"
      >
        Block pulled
      </button>
      <button
        type="button"
        onClick={() => setState(initialState)}
        className="mt-3 w-full rounded-full bg-[var(--sun)] px-4 py-4 text-lg font-semibold text-forest"
      >
        Timber! Reset
      </button>
    </section>
  );
}
