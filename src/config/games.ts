export const games = [
  {
    id: "cornhole",
    name: "Wooden Cornhole",
    quantity: 2,
    short:
      "Regulation boards and bags, built from hardwood for backyard tournaments and wedding lawns.",
    description:
      "Each pro-grade set is a pair of regulation wooden boards with a full set of bags. The boards are sized for standard play, finished to sit cleanly on grass or a packed patio, and sturdy enough for a full weekend of doubles. We own two complete sets, so a wedding or a larger party can run two matches at once.",
    specs: [
      { label: "Quantity owned", value: "2 complete sets" },
      { label: "Boards", value: "Regulation 24 in × 48 in, 6 in hole" },
      { label: "Included", value: "Two boards and eight bags per set" },
      { label: "Play space", value: "About 8 ft × 30 ft of reasonably level ground per set" },
      { label: "Best for", value: "Backyard parties, cocktail hour, corporate mixers" },
    ],
    eventFit:
      "Cornhole is the easiest game to drop into a mixed-age crowd. Guests can play a full match or toss a few bags between conversations, which is why it earns a place at winery lawns and rehearsal-dinner backyards.",
  },
  {
    id: "giant-jenga",
    name: "Giant Jenga",
    quantity: 2,
    short:
      "Oversized hardwood tumbling towers with a storage crate — a lawn centerpiece guests gather around.",
    description:
      "Each Giant Jenga set is an oversized hardwood tumbling tower that stacks well above waist height, plus the crate that keeps every block together between events. We own two sets. They photograph well on a lawn, keep a cocktail hour moving, and give kids and adults the same game without a screen in sight.",
    specs: [
      { label: "Quantity owned", value: "2 complete sets" },
      { label: "Build", value: "Oversized hardwood blocks with a storage crate" },
      { label: "Starting tower", value: "About 4 to 5 feet tall once stacked" },
      { label: "Play space", value: "About 8 ft × 8 ft of firm, level ground" },
      { label: "Best for", value: "Weddings, winery events, family reunions" },
    ],
    eventFit:
      "Giant Jenga wants a flat patch of lawn or a packed patio, not a slope. An adult should stay nearby while younger guests play. It is the game people wander toward during cocktail hour because the tower is visible from across the yard.",
  },
  {
    id: "giant-connect-four",
    name: "Giant Connect Four",
    quantity: 2,
    short:
      "Freestanding wooden four-in-a-row — fast rounds, clear rules, and a strong fit for all ages.",
    description:
      "Each Giant Connect Four set is a freestanding wooden four-in-a-row frame with a full set of discs. Rounds are short, the rules take a sentence, and the upright frame reads clearly on a lawn. We own two sets, so two games can run side by side at a larger event.",
    specs: [
      { label: "Quantity owned", value: "2 complete sets" },
      { label: "Build", value: "Freestanding wooden frame with playing discs" },
      { label: "Height", value: "About 3 to 4 feet tall" },
      { label: "Play space", value: "About 4 ft × 4 ft of level ground" },
      { label: "Best for", value: "Birthday parties, weddings, corporate picnics" },
    ],
    eventFit:
      "Connect Four is the game grandparents and kids can share without a tutorial. It needs less lawn than cornhole, which helps on tighter patios and winery terraces.",
  },
] as const;

export const inventorySummary =
  "2 Wooden Cornhole sets, 2 Giant Jenga sets, and 2 Giant Connect Four sets — 6 handcrafted games total.";
