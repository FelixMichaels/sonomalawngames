export const games = [
  {
    id: "cornhole",
    name: "Wooden Cornhole",
    quantity: 2,
    short:
      "Regulation boards and bags, built from hardwood for backyard tournaments and wedding lawns.",
    specs: [
      { label: "Boards", value: "Regulation 24 in × 48 in, 6 in hole" },
      { label: "Included", value: "Two boards and eight bags per set" },
      { label: "Play space", value: "About 8 ft × 30 ft of reasonably level ground per set" },
      { label: "Best for", value: "Backyard parties, cocktail hour, corporate mixers" },
    ],
  },
  {
    id: "giant-jenga",
    name: "Giant Jenga",
    quantity: 2,
    short:
      "Pull a block and add it to the top. Leave a little extra room around the tower for the crowd.",
    specs: [
      { label: "Build", value: "Oversized hardwood blocks with a storage crate" },
      { label: "Starting tower", value: "About 4 to 5 feet tall once stacked" },
      { label: "Play space", value: "About 8 ft × 8 ft of firm, level ground" },
      { label: "Best for", value: "Weddings, winery events, family reunions" },
    ],
  },
  {
    id: "giant-connect-four",
    name: "Giant Connect Four",
    quantity: 2,
    short:
      "Quick rounds of four in a row for all ages, with a small footprint that fits on most patios.",
    specs: [
      { label: "Build", value: "Freestanding wooden frame with playing discs" },
      { label: "Height", value: "About 3 to 4 feet tall" },
      { label: "Play space", value: "About 4 ft × 4 ft of level ground" },
      { label: "Best for", value: "Birthday parties, weddings, corporate picnics" },
    ],
  },
] as const;

export type GameId = (typeof games)[number]["id"];
