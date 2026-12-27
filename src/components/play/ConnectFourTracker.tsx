"use client";

import { usePersistedState } from "@/lib/play-storage";

const STORAGE_KEY = "slg-play-connect-four";

type ConnectFourState = {
  player1Name: string;
  player2Name: string;
  player1Wins: number;
  player2Wins: number;
};

const initialState: ConnectFourState = {
  player1Name: "Player 1",
  player2Name: "Player 2",
  player1Wins: 0,
  player2Wins: 0,
};

export function ConnectFourTracker() {
  const { state, setState } = usePersistedState(STORAGE_KEY, initialState);

  return (
    <section className="mt-8 rounded-3xl border border-line bg-cream p-4 sm:p-6">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">
        Match tracker
      </p>
      <h2 className="mt-2 font-serif text-3xl text-forest">
        Match Score Tracker
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Count round wins. Scores stay on this phone if the page reloads.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <PlayerCard
          name={state.player1Name}
          wins={state.player1Wins}
          onNameChange={(player1Name) =>
            setState((current) => ({ ...current, player1Name }))
          }
          onWin={() =>
            setState((current) => ({
              ...current,
              player1Wins: current.player1Wins + 1,
            }))
          }
        />
        <PlayerCard
          name={state.player2Name}
          wins={state.player2Wins}
          onNameChange={(player2Name) =>
            setState((current) => ({ ...current, player2Name }))
          }
          onWin={() =>
            setState((current) => ({
              ...current,
              player2Wins: current.player2Wins + 1,
            }))
          }
        />
      </div>

      <button
        type="button"
        onClick={() =>
          setState((current) => ({
            ...initialState,
            player1Name: current.player1Name,
            player2Name: current.player2Name,
          }))
        }
        className="mt-4 w-full rounded-full bg-oak px-4 py-3 text-sm font-semibold text-cream"
      >
        Reset
      </button>
    </section>
  );
}

function PlayerCard({
  name,
  wins,
  onNameChange,
  onWin,
}: {
  name: string;
  wins: number;
  onNameChange: (name: string) => void;
  onWin: () => void;
}) {
  return (
    <div className="rounded-2xl border border-line bg-linen p-3">
      <label className="block text-xs uppercase tracking-[0.14em] text-oak">
        Name
        <input
          className="mt-1 w-full rounded-xl border border-line bg-cream px-2 py-2 text-center text-sm font-medium text-forest outline-none ring-oak focus:ring-2"
          value={name}
          maxLength={24}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </label>
      <p className="mt-3 text-center font-serif text-5xl text-forest">{wins}</p>
      <p className="text-center text-xs text-muted">round wins</p>
      <button
        type="button"
        onClick={onWin}
        className="mt-3 w-full rounded-full bg-forest py-3 text-base font-semibold text-linen"
      >
        Won round
      </button>
    </div>
  );
}
