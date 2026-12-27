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
    <section className="mt-8 rounded-3xl border border-line bg-cream p-4 sm:p-6">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">Turn counter</p>
      <h2 className="mt-2 font-serif text-3xl text-forest">Blocks Pulled</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Tap after each successful pull. The count stays on this phone if the
        page reloads.
      </p>
      <p className="mt-6 text-center font-serif text-7xl text-forest">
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
        className="mt-3 w-full rounded-full bg-oak px-4 py-4 text-lg font-semibold text-cream"
      >
        Timber! Reset
      </button>
    </section>
  );
}
