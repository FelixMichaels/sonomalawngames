"use client";

import { useMemo, useState } from "react";
import { usePersistedState } from "@/lib/play-storage";

type HouseMode = "standard" | "exact";

type Snapshot = {
  scoreA: number;
  scoreB: number;
};

type CornholeState = {
  teamAName: string;
  teamBName: string;
  scoreA: number;
  scoreB: number;
  houseMode: HouseMode;
  history: Snapshot[];
};

const STORAGE_KEY = "slg-play-cornhole";

const initialState: CornholeState = {
  teamAName: "Team A",
  teamBName: "Team B",
  scoreA: 0,
  scoreB: 0,
  houseMode: "standard",
  history: [],
};

function clampScore(value: number) {
  return Math.max(0, value);
}

function applyHouseRules(score: number, mode: HouseMode) {
  if (mode === "exact" && score > 21) return 15;
  return score;
}

function winnerName(state: CornholeState) {
  const aWins =
    state.houseMode === "exact" ? state.scoreA === 21 : state.scoreA >= 21;
  const bWins =
    state.houseMode === "exact" ? state.scoreB === 21 : state.scoreB >= 21;
  if (aWins && !bWins) return state.teamAName;
  if (bWins && !aWins) return state.teamBName;
  if (aWins && bWins) {
    return state.scoreA >= state.scoreB ? state.teamAName : state.teamBName;
  }
  return null;
}

export function CornholeScoreboard() {
  const { state, setState } = usePersistedState(STORAGE_KEY, initialState);
  const [roundA, setRoundA] = useState("0");
  const [roundB, setRoundB] = useState("0");
  const winner = useMemo(() => winnerName(state), [state]);
  const locked = Boolean(winner);

  function addPoints(team: "A" | "B", delta: number) {
    if (locked && delta > 0) return;
    setState((current) => {
      const nextScore =
        team === "A"
          ? applyHouseRules(clampScore(current.scoreA + delta), current.houseMode)
          : applyHouseRules(clampScore(current.scoreB + delta), current.houseMode);
      return {
        ...current,
        scoreA: team === "A" ? nextScore : current.scoreA,
        scoreB: team === "B" ? nextScore : current.scoreB,
        history: [
          ...current.history,
          { scoreA: current.scoreA, scoreB: current.scoreB },
        ],
      };
    });
  }

  function applyRound() {
    if (locked) return;
    const a = Number.parseInt(roundA, 10);
    const b = Number.parseInt(roundB, 10);
    if (!Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b < 0) return;
    const netA = Math.max(0, a - b);
    const netB = Math.max(0, b - a);
    setState((current) => ({
      ...current,
      scoreA: applyHouseRules(
        clampScore(current.scoreA + netA),
        current.houseMode,
      ),
      scoreB: applyHouseRules(
        clampScore(current.scoreB + netB),
        current.houseMode,
      ),
      history: [
        ...current.history,
        { scoreA: current.scoreA, scoreB: current.scoreB },
      ],
    }));
    setRoundA("0");
    setRoundB("0");
  }

  function undo() {
    setState((current) => {
      const previous = current.history.at(-1);
      if (!previous) return current;
      return {
        ...current,
        scoreA: previous.scoreA,
        scoreB: previous.scoreB,
        history: current.history.slice(0, -1),
      };
    });
  }

  function resetGame() {
    setState((current) => ({
      ...initialState,
      teamAName: current.teamAName,
      teamBName: current.teamBName,
      houseMode: current.houseMode,
    }));
    setRoundA("0");
    setRoundB("0");
  }

  return (
    <section className="mt-8 rounded-3xl border border-line bg-cream p-4 sm:p-6">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">Scoreboard</p>
      <h2 className="mt-2 font-serif text-3xl text-forest">Cornhole Scoreboard</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Scores stay on this phone if the page reloads mid-game.
      </p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-forest">
          House / Casual Rules
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() =>
              setState((current) => ({ ...current, houseMode: "standard" }))
            }
            className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${
              state.houseMode === "standard"
                ? "border-forest bg-forest text-linen"
                : "border-line bg-linen text-forest"
            }`}
          >
            First to 21
          </button>
          <button
            type="button"
            onClick={() =>
              setState((current) => ({ ...current, houseMode: "exact" }))
            }
            className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${
              state.houseMode === "exact"
                ? "border-forest bg-forest text-linen"
                : "border-line bg-linen text-forest"
            }`}
          >
            Exact 21
          </button>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">
          {state.houseMode === "exact"
            ? "House rules: land on exactly 21. Going over busts that team back to 15."
            : "Standard play: first team to 21 or more wins. No exact-score requirement."}
        </p>
      </fieldset>

      {winner ? (
        <div
          className="mt-5 rounded-2xl bg-oak px-4 py-4 text-center text-cream"
          role="status"
        >
          <p className="font-serif text-2xl">{winner} wins</p>
          <p className="mt-1 text-sm text-cream/90">
            {state.houseMode === "exact"
              ? "Exact 21. Reset for another match."
              : "First to 21. Reset for another match."}
          </p>
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <TeamPanel
          name={state.teamAName}
          score={state.scoreA}
          disabled={locked}
          onNameChange={(teamAName) =>
            setState((current) => ({ ...current, teamAName }))
          }
          onAdd={(delta) => addPoints("A", delta)}
        />
        <TeamPanel
          name={state.teamBName}
          score={state.scoreB}
          disabled={locked}
          onNameChange={(teamBName) =>
            setState((current) => ({ ...current, teamBName }))
          }
          onAdd={(delta) => addPoints("B", delta)}
        />
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-linen p-4">
        <p className="text-sm font-medium text-forest">Round cancellation</p>
        <p className="mt-1 text-sm leading-6 text-muted">
          Enter each team&apos;s raw points for the round. Only the difference is
          added.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="text-sm text-forest">
            {state.teamAName}
            <input
              className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-3 text-center text-lg text-ink outline-none ring-oak focus:ring-2"
              inputMode="numeric"
              min={0}
              type="number"
              value={roundA}
              onChange={(event) => setRoundA(event.target.value)}
            />
          </label>
          <label className="text-sm text-forest">
            {state.teamBName}
            <input
              className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-3 text-center text-lg text-ink outline-none ring-oak focus:ring-2"
              inputMode="numeric"
              min={0}
              type="number"
              value={roundB}
              onChange={(event) => setRoundB(event.target.value)}
            />
          </label>
        </div>
        <button
          type="button"
          onClick={applyRound}
          disabled={locked}
          className="mt-3 w-full rounded-full bg-forest px-4 py-3 text-sm font-semibold text-linen disabled:opacity-50"
        >
          Apply cancelled round
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={undo}
          disabled={state.history.length === 0}
          className="rounded-full border border-forest px-4 py-3 text-sm font-semibold text-forest disabled:opacity-40"
        >
          Undo last action
        </button>
        <button
          type="button"
          onClick={resetGame}
          className="rounded-full bg-oak px-4 py-3 text-sm font-semibold text-cream"
        >
          Reset game
        </button>
      </div>
    </section>
  );
}

function TeamPanel({
  name,
  score,
  disabled,
  onNameChange,
  onAdd,
}: {
  name: string;
  score: number;
  disabled: boolean;
  onNameChange: (name: string) => void;
  onAdd: (delta: number) => void;
}) {
  return (
    <div className="rounded-2xl border border-line bg-linen p-3">
      <label className="block text-xs uppercase tracking-[0.14em] text-oak">
        Team name
        <input
          className="mt-1 w-full rounded-xl border border-line bg-cream px-2 py-2 text-center text-sm font-medium text-forest outline-none ring-oak focus:ring-2"
          value={name}
          maxLength={24}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </label>
      <p className="mt-3 text-center font-serif text-5xl text-forest">{score}</p>
      <p className="text-center text-xs text-muted">to 21</p>
      <div className="mt-3 grid gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onAdd(3)}
          className="rounded-full bg-forest py-3 text-base font-semibold text-linen disabled:opacity-50"
        >
          +3 hole
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onAdd(1)}
          className="rounded-full border border-forest py-3 text-base font-semibold text-forest disabled:opacity-50"
        >
          +1 board
        </button>
        <button
          type="button"
          onClick={() => onAdd(-1)}
          className="rounded-full border border-line py-3 text-base font-semibold text-muted"
        >
          -1
        </button>
      </div>
    </div>
  );
}
