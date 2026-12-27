export const towns = [
  {
    slug: "santa-rosa-yard-game-rentals",
    name: "Santa Rosa",
    navLabel: "Santa Rosa",
    primaryPhrase: "Santa Rosa yard game rentals",
    title: "Santa Rosa Yard Game Rentals",
    description:
      "Yard game rentals in Santa Rosa: handcrafted cornhole, Giant Jenga, and Giant Connect Four. Curbside pickup is the default; bundle delivery is available within 20 miles.",
    h1: "Santa Rosa yard game rentals",
    neighbors: [
      { href: "/sebastopol-yard-game-rentals", label: "Sebastopol yard game rentals" },
      { href: "/windsor-yard-game-rentals", label: "Windsor yard game rentals" },
    ],
  },
  {
    slug: "healdsburg-wedding-lawn-games",
    name: "Healdsburg",
    navLabel: "Healdsburg",
    primaryPhrase: "Healdsburg wedding lawn games",
    title: "Healdsburg Wedding Lawn Games",
    description:
      "Healdsburg wedding lawn games and winery yard games: cornhole, Giant Jenga, and Giant Connect Four. Bundle delivery within 20 miles of Downtown Santa Rosa; single games are pickup only.",
    h1: "Healdsburg wedding lawn games",
    neighbors: [
      { href: "/windsor-yard-game-rentals", label: "Windsor yard game rentals" },
      { href: "/santa-rosa-yard-game-rentals", label: "Santa Rosa yard game rentals" },
    ],
  },
  {
    slug: "sonoma-wedding-yard-games",
    name: "Sonoma",
    navLabel: "Sonoma",
    primaryPhrase: "Sonoma wedding yard games",
    title: "Sonoma Wedding Yard Games",
    description:
      "Sonoma wedding yard games and Sonoma Valley lawn game rentals for outdoor receptions. Confirm the venue is within 20 miles of Downtown Santa Rosa for bundle delivery.",
    h1: "Sonoma wedding yard games",
    neighbors: [
      { href: "/petaluma-yard-game-rentals", label: "Petaluma yard game rentals" },
      { href: "/santa-rosa-yard-game-rentals", label: "Santa Rosa yard game rentals" },
    ],
  },
  {
    slug: "petaluma-yard-game-rentals",
    name: "Petaluma",
    navLabel: "Petaluma",
    primaryPhrase: "Petaluma yard game rentals",
    title: "Petaluma Yard Game Rentals",
    description:
      "Petaluma yard game rentals for backyard parties, farm venues, and weekend weddings. Handcrafted cornhole, Giant Jenga, and Giant Connect Four from Santa Rosa.",
    h1: "Petaluma yard game rentals",
    neighbors: [
      { href: "/sonoma-wedding-yard-games", label: "Sonoma wedding yard games" },
      { href: "/sebastopol-yard-game-rentals", label: "Sebastopol yard game rentals" },
    ],
  },
  {
    slug: "sebastopol-yard-game-rentals",
    name: "Sebastopol",
    navLabel: "Sebastopol",
    primaryPhrase: "Sebastopol yard game rentals",
    title: "Sebastopol Yard Game Rentals",
    description:
      "Sebastopol yard game rentals for west county backyard parties and small outdoor weddings. Pickup in Santa Rosa or bundle delivery within 20 miles.",
    h1: "Sebastopol yard game rentals",
    neighbors: [
      { href: "/santa-rosa-yard-game-rentals", label: "Santa Rosa yard game rentals" },
      { href: "/petaluma-yard-game-rentals", label: "Petaluma yard game rentals" },
    ],
  },
  {
    slug: "windsor-yard-game-rentals",
    name: "Windsor",
    navLabel: "Windsor",
    primaryPhrase: "Windsor yard game rentals",
    title: "Windsor Yard Game Rentals",
    description:
      "Windsor yard game rentals for north county parties and nearby winery events. Bundle delivery from Santa Rosa; single games are curbside pickup only.",
    h1: "Windsor yard game rentals",
    neighbors: [
      { href: "/healdsburg-wedding-lawn-games", label: "Healdsburg wedding lawn games" },
      { href: "/santa-rosa-yard-game-rentals", label: "Santa Rosa yard game rentals" },
    ],
  },
] as const;

export type Town = (typeof towns)[number];

export const serviceAreaTowns = [
  "Santa Rosa",
  "Healdsburg",
  "Sebastopol",
  "Petaluma",
  "Sonoma",
  "Windsor",
  "Rohnert Park",
] as const;
