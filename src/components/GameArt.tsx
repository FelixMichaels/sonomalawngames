import Image from "next/image";
import type { GameId } from "@/config/games";

const photos = {
  cornhole: { alt: "Green and yellow bags beside the hole on a wooden board", position: "50%" },
  "giant-jenga": { alt: "A player pulling a block from a hardwood tower", position: "97%" },
  "giant-connect-four": { alt: "A freestanding wooden board with red and yellow discs", position: "100%" },
};

export function GameArt({
  gameId, sizes, eager = false,
}: { gameId: GameId; sizes: string; eager?: boolean }) {
  const photo = photos[gameId];
  return (
    <Image
      src={`/images/${gameId}.webp`}
      alt={photo.alt}
      fill
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      style={{ objectPosition: photo.position }}
    />
  );
}
