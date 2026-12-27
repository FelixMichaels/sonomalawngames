import Link from "next/link";
import { games } from "@/config/games";
import { GameArt } from "./GameArt";

const scorekeepers = {
  cornhole: "Rules & scoreboard",
  "giant-jenga": "Rules & turn counter",
  "giant-connect-four": "Rules & match tracker",
};

export function GameLineup({ play = false }: { play?: boolean }) {
  return (
    <div className={`columns game-lineup${play ? " play-lineup" : ""}`}>
      {games.map((game) => (
        <Link
          key={game.id}
          href={play ? `/play/${game.id}` : `/games#${game.id}`}
          className="game-link"
        >
          <div className="photo">
            <GameArt
              gameId={game.id}
              eager={play}
              sizes={`(max-width: 760px) ${play ? "240px" : "120vw"}, (min-width: 1500px) 680px, 48vw`}
            />
          </div>
          <div className="game-caption">
            {play ? <h2>{game.name}</h2> : <h3>{game.name}</h3>}
            {play && <p>{scorekeepers[game.id]}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}
