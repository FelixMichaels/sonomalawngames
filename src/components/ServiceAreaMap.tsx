import Link from "next/link";
import { towns } from "@/config/towns";

const pins = [
  { name: "Healdsburg", x: 168, y: 42, href: "/healdsburg-wedding-lawn-games" },
  { name: "Windsor", x: 176, y: 78, href: "/windsor-yard-game-rentals" },
  { name: "Santa Rosa", x: 168, y: 118, href: "/santa-rosa-yard-game-rentals" },
  { name: "Sebastopol", x: 108, y: 128, href: "/sebastopol-yard-game-rentals" },
  { name: "Rohnert Park", x: 158, y: 158, href: null },
  { name: "Petaluma", x: 148, y: 198, href: "/petaluma-yard-game-rentals" },
  { name: "Sonoma", x: 228, y: 168, href: "/sonoma-wedding-yard-games" },
] as const;

export function ServiceAreaMap() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
      <div className="overflow-hidden rounded-3xl border border-line bg-cream p-4 sm:p-6">
        <svg
          viewBox="0 0 320 250"
          className="h-auto w-full"
          role="img"
          aria-label="Stylized map of Sonoma County towns served from Santa Rosa. No street address is shown."
        >
          <rect width="320" height="250" fill="#F7F1E6" />
          <path
            d="M78 28c28-16 78-18 118-6 34 10 62 34 74 64 14 36 8 78-16 108-22 28-62 42-104 40-46-2-86-24-104-58C28 140 34 92 58 62c8-12 12-24 20-34Z"
            fill="#E4EBD9"
            stroke="#233329"
            strokeWidth="1.5"
          />
          <circle
            cx="168"
            cy="118"
            r="78"
            fill="none"
            stroke="#B87333"
            strokeDasharray="4 5"
            strokeWidth="1.4"
          />
          {pins.map((pin) => (
            <g key={pin.name}>
              <circle
                cx={pin.x}
                cy={pin.y}
                r={pin.name === "Santa Rosa" ? 6 : 4.5}
                fill={pin.name === "Santa Rosa" ? "#B87333" : "#233329"}
              />
              <text
                x={pin.x + 8}
                y={pin.y + 4}
                fill="#233329"
                fontSize="10"
                fontFamily="Georgia, serif"
              >
                {pin.name}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-3 text-sm text-muted">
          Stylized service-area sketch. The dashed ring is about 20 miles from
          Downtown Santa Rosa. No home or pickup pin is shown.
        </p>
      </div>
      <div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {towns.map((town) => (
            <li key={town.slug}>
              <Link
                href={`/${town.slug}`}
                className="block rounded-2xl border border-line bg-cream px-4 py-3 text-forest transition hover:border-oak"
              >
                <span className="font-serif text-lg">{town.name}</span>
                <span className="mt-1 block text-sm text-muted">
                  {town.primaryPhrase}
                </span>
              </Link>
            </li>
          ))}
          <li className="rounded-2xl border border-dashed border-line px-4 py-3">
            <span className="font-serif text-lg text-forest">Rohnert Park</span>
            <span className="mt-1 block text-sm text-muted">
              Inside the usual delivery radius. Request a date with the town or
              ZIP.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
