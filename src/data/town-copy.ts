import type { Town } from "@/config/towns";

export type TownFaq = { question: string; answer: string };

export type TownPageContent = {
  slug: Town["slug"];
  kicker: string;
  intro: string[];
  pickupNote: string;
  faqs: TownFaq[];
};

export const townCopy: Record<Town["slug"], TownPageContent> = {
  "santa-rosa-yard-game-rentals": {
    slug: "santa-rosa-yard-game-rentals",
    kicker: "Home base · pickup default",
    intro: [
      "Santa Rosa is where Sonoma Lawn Games is based, so this is the easiest town to rent in. Weekend hosts here usually choose Convenient Santa Rosa Curbside Pickup: you collect the games, play through the weekend, and return them on the agreed window. The exact handoff spot is shared once the booking is confirmed. We do not publish a street address.",
      "Backyard birthdays in Rincon Valley, graduation parties near the junior college, and neighborhood weekends in Bennett Valley or Roseland are the events we see most. A Single Game at $60 is enough for a smaller gathering. The 3-Game Bundle puts cornhole, Giant Jenga, and Giant Connect Four on the same lawn, which is the mix that keeps a mixed-age crowd busy without a packed schedule.",
      "Bundle delivery is available inside Santa Rosa when you would rather not load boards into a car, including the Full 6-Game Pack for a larger guest list. Single games stay pickup-only. If you are hosting at a park, confirm the park’s rules for outside rentals before you request the date.",
      "From downtown, Sebastopol is a short drive west and Windsor is a short drive north, so Santa Rosa also works as the pickup town for guests staying nearby. Request the date with the town or ZIP, and we will confirm inventory — we own two of each game, six sets total.",
      "Spring graduations and summer block parties fill Santa Rosa weekends first. If you already know the Saturday, send the request even if the guest count is still moving. We would rather hold a conversation early than discover the Full 6-Game Pack is already out on a wine-country wedding the same day.",
    ],
    pickupNote:
      "Santa Rosa hosts can pick up any package, including a Single Game. Delivery is available for the 3-Game Bundle and Full 6-Game Pack within 20 miles of Downtown Santa Rosa.",
    faqs: [
      {
        question: "Can I pick up a single cornhole set in Santa Rosa?",
        answer:
          "Yes. A Single Game is $60 for the weekend and is Santa Rosa curbside pickup only. Choose cornhole, Giant Jenga, or Giant Connect Four when you request the date.",
      },
      {
        question: "Do you deliver inside Santa Rosa?",
        answer:
          "Yes, for the 3-Game Bundle and the Full 6-Game Pack. Delivery is not offered on a Single Game. The delivered bundle is $225; the delivered 6-game pack is $325.",
      },
      {
        question: "Where is the pickup spot?",
        answer:
          "Convenient Santa Rosa Curbside Pickup. The exact handoff spot is shared upon booking confirmation. We do not publish a personal street address.",
      },
    ],
  },
  "healdsburg-wedding-lawn-games": {
    slug: "healdsburg-wedding-lawn-games",
    kicker: "Weddings · winery cocktail hour",
    intro: [
      "Healdsburg weekends lean toward weddings, welcome parties, and winery lawns. Lawn games earn their keep during cocktail hour, while photos run long, and at a rehearsal dinner that spills into a backyard. The 3-Game Bundle is the usual wedding booking: one cornhole set, one Giant Jenga tower, and one Giant Connect Four frame. The Full 6-Game Pack doubles each game when the guest list is large or the lawn is wide.",
      "Downtown Healdsburg is roughly a half-hour north of Santa Rosa on Highway 101, and many Plaza-area and nearby venues fall inside the 20-mile delivery radius measured from Downtown Santa Rosa. Dry Creek and the far edges of Alexander Valley can sit outside that line. Put the venue town or ZIP on the request and we will confirm before anyone plans around delivery.",
      "Delivery is for bundles only. A Single Game still means a Santa Rosa curbside pickup, which some Healdsburg hosts choose when they are already driving south. We do not staff the games or run a tournament; a coordinator or a friend can reset Giant Jenga between rounds.",
      "Handcrafted wood sits more naturally on a winery lawn than plastic rental sets. The boards and towers are finished for outdoor weekends, and the six-game inventory is the honest limit of what we can place on one date.",
      "Welcome parties the night before a Healdsburg wedding are a good fit for the 3-Game Bundle: guests arrive, play a short round, and still have time for dinner. If the ceremony lawn and the welcome-party yard are different addresses, tell us both towns so delivery and timing stay realistic.",
    ],
    pickupNote:
      "Healdsburg bundle delivery is available when the venue is within 20 miles of Downtown Santa Rosa. Single games are Santa Rosa curbside pickup only. Farther Dry Creek or Alexander Valley sites should inquire so we can confirm the radius.",
    faqs: [
      {
        question: "Can you deliver wedding lawn games to Healdsburg?",
        answer:
          "Yes, when you book the 3-Game Bundle or the Full 6-Game Pack and the venue is within 20 miles of Downtown Santa Rosa. We deliver and pick up. Single games are not delivered.",
      },
      {
        question: "Which package fits a Healdsburg cocktail hour?",
        answer:
          "Most weddings book the 3-Game Bundle. Choose the Full 6-Game Pack if you want two of every game on a larger lawn. Both packages can be delivered inside the radius.",
      },
      {
        question: "What if the venue is past 20 miles?",
        answer:
          "Send the town or ZIP anyway. We will tell you whether the site is inside the delivery radius. Pickup in Santa Rosa remains an option for any package.",
      },
    ],
  },
  "sonoma-wedding-yard-games": {
    slug: "sonoma-wedding-yard-games",
    kicker: "Sonoma Valley · outdoor receptions",
    intro: [
      "Sonoma and the surrounding valley host outdoor weddings, plaza-adjacent receptions, and weekend gatherings in Kenwood and Glen Ellen. Yard games work here as a quiet activity beside dinner service: guests play a round of Giant Connect Four, wander to cornhole, and come back to the table. That is a different rhythm from a Santa Rosa birthday party, and it is why wedding hosts usually book a bundle rather than a single set.",
      "The drive from Downtown Santa Rosa to Sonoma Plaza is often around 30 to 40 minutes, depending on the route through the valley. Downtown Sonoma sits near the edge of a 20-mile radius from Downtown Santa Rosa. Some valley venues fall inside; others do not. We confirm delivery from the town or ZIP on your request rather than promising every Sonoma Valley address.",
      "When delivery is available, it applies to the 3-Game Bundle ($225 delivered) and the Full 6-Game Pack ($325 delivered). Pickup in Santa Rosa is $150 and $250 for those same packages, and it is the only path for a Single Game. Couples who already have a rental van sometimes prefer pickup; everyone else should ask about delivery first.",
      "Rain in the valley is a real planning note in spring. If the lawn is soaked, we reschedule when inventory allows rather than sending hardwood games onto saturated ground. Covered patios work if the pieces stay dry.",
      "Sonoma Valley receptions often run long into the evening. Plan a flat patch of lawn near cocktail hour rather than a sloped vineyard row. Giant Jenga wants firm ground, and cornhole needs a clear throwing lane that does not cut through the dinner tables.",
    ],
    pickupNote:
      "Sonoma bundle delivery depends on the venue sitting within 20 miles of Downtown Santa Rosa. Include the town or ZIP so we can confirm. Single games remain Santa Rosa curbside pickup only.",
    faqs: [
      {
        question: "Do you deliver to Sonoma weddings?",
        answer:
          "We deliver bundles within 20 miles of Downtown Santa Rosa. Some Sonoma Valley venues are inside that radius and some are not. Send the town or ZIP and we will confirm.",
      },
      {
        question: "What games work at an outdoor reception?",
        answer:
          "The 3-Game Bundle covers cocktail hour without crowding a dinner lawn. The Full 6-Game Pack is the better fit when two matches of each game need to run at once.",
      },
      {
        question: "Can we pick up in Santa Rosa instead?",
        answer:
          "Yes. Pickup is available for every package, including a Single Game. The handoff spot is shared after booking confirmation.",
      },
    ],
  },
  "petaluma-yard-game-rentals": {
    slug: "petaluma-yard-game-rentals",
    kicker: "Farm venues · backyard parties",
    intro: [
      "Petaluma events split between backyard parties in town and farm or ranch venues on the edges. Both settings suit wooden lawn games: a driveway tournament, a kids’ table that turns into Giant Connect Four, or a wedding lawn that needs something to do between ceremony and dinner. We rent the same six handcrafted sets we use everywhere else — two cornhole, two Giant Jenga, two Giant Connect Four.",
      "Petaluma is about 20 to 25 minutes south of Santa Rosa on Highway 101. Much of the city sits inside the 20-mile delivery radius from Downtown Santa Rosa; western ranch roads and some southern addresses can sit closer to the line. The quote form asks for town or ZIP so we can confirm delivery before you count on it.",
      "Birthday and graduation weekends often book the 3-Game Bundle for pickup or delivery. Farm weddings more often want the Full 6-Game Pack so two groups can play at once. A Single Game is available at $60 if you only need cornhole or one giant game, and that package is Santa Rosa curbside pickup only.",
      "Petaluma hosts who are already in Santa Rosa for errands sometimes pick up on Friday and return Sunday. Delivery is the easier path when the games need to land at a venue before guests arrive. Either way, the $100 damage deposit is refundable after the sets come back complete.",
      "Riverfront gatherings and west Petaluma backyards both work if the play surface is reasonably level. Tell us about gravel, a tight gate, or a venue that needs the games staged before a ceremony. Those notes belong on the quote request so the handoff is planned, not improvised.",
    ],
    pickupNote:
      "Most Petaluma addresses are within 20 miles of Downtown Santa Rosa, so bundle delivery is often available. Confirm with the town or ZIP. Single games are pickup only in Santa Rosa.",
    faqs: [
      {
        question: "Do you deliver yard games to Petaluma?",
        answer:
          "Yes, for the 3-Game Bundle and Full 6-Game Pack when the address is within 20 miles of Downtown Santa Rosa. Many Petaluma locations qualify; we confirm from the town or ZIP.",
      },
      {
        question: "What should a Petaluma backyard party book?",
        answer:
          "The 3-Game Bundle is the usual choice: cornhole, Giant Jenga, and Giant Connect Four. Book the Full 6-Game Pack if two groups will play at the same time.",
      },
      {
        question: "Are farm venues okay for the games?",
        answer:
          "Yes, if the play area is reasonably level and the wood can stay dry. Tell us about gravel, slopes, or a tight load-in when you request the date.",
      },
    ],
  },
  "sebastopol-yard-game-rentals": {
    slug: "sebastopol-yard-game-rentals",
    kicker: "West county · backyards and small weddings",
    intro: [
      "Sebastopol is close enough to Santa Rosa that both pickup and delivery are practical. The drive west on Highway 12 is usually about 15 minutes, and the town sits comfortably inside the 20-mile radius. West county hosts book backyard parties, small outdoor weddings, and weekend gatherings where the lawn is the venue.",
      "A Single Game works for a smaller Sebastopol backyard if someone can collect it in Santa Rosa. Most parties still prefer the 3-Game Bundle, because Giant Jenga and Connect Four give younger guests a game while cornhole holds the adults. Delivery on that bundle is $225; pickup is $150.",
      "Small weddings around Sebastopol often want games that look at home on grass and gravel paths. The sets are hardwood, not molded plastic, which matters when the rest of the day is linen, oak, and garden light. We still keep the inventory honest: six games, and a date can hold one Full 6-Game Pack or two 3-Game Bundles if both mixes are free.",
      "If you are pairing a Sebastopol party with guests staying in Santa Rosa, pickup can be simpler than delivery. If the host will be on site all afternoon, delivery and pickup of a bundle saves a trip across town. Request the date and we will confirm which games are open.",
      "West county weather can turn cool even in summer once the fog comes over the hills. Covered patios still work if the wood stays dry. If the lawn is the whole plan and rain is likely, use the weather policy and we will look for another open weekend rather than sending the sets out wet.",
      "Apple-season weekends and small garden weddings are the Sebastopol dates that book first. The inventory is still six games, so a Saturday that already holds a Full 6-Game Pack cannot also hold a second bundle.",
    ],
    pickupNote:
      "Sebastopol is inside the usual delivery radius. Bundles can be delivered and picked up; a Single Game is Santa Rosa curbside pickup only. Pickup is also an easy option given the short drive.",
    faqs: [
      {
        question: "Is Sebastopol inside the delivery area?",
        answer:
          "Yes. Sebastopol is within 20 miles of Downtown Santa Rosa. Bundle delivery is available; single games are pickup only.",
      },
      {
        question: "What do west county weddings usually rent?",
        answer:
          "The 3-Game Bundle for a smaller guest list, or the Full 6-Game Pack when the lawn needs two of each game. Both can be delivered in Sebastopol.",
      },
      {
        question: "Can I pick up instead of paying for delivery?",
        answer:
          "Yes. Santa Rosa curbside pickup is available for every package. The exact handoff spot is shared upon booking confirmation.",
      },
    ],
  },
  "windsor-yard-game-rentals": {
    slug: "windsor-yard-game-rentals",
    kicker: "North county · parties and winery lawns",
    intro: [
      "Windsor sits between Santa Rosa and Healdsburg, about 15 minutes north on Highway 101. That makes it a natural town for backyard parties, Town Green weekends, and winery events just outside the neighborhoods. Hosts here often want the games on site before guests arrive, which is why bundle delivery is the usual request.",
      "The 3-Game Bundle covers a Windsor birthday or graduation without overfilling a typical yard. Nearby winery gatherings and larger family weekends more often take the Full 6-Game Pack. Single games remain available at $60 for anyone willing to do Santa Rosa curbside pickup.",
      "Windsor is inside the 20-mile delivery radius from Downtown Santa Rosa, so the delivered bundle is $225 and the delivered 6-game pack is $325. Delivery includes drop-off and pickup. We do not leave games unattended without a confirmed handoff plan.",
      "If your event is a Healdsburg wedding with guests staying in Windsor, the same inventory serves both towns — there are only two of each game. Request the date early for spring and summer Saturdays, and include the town or ZIP so fulfillment is clear from the first reply.",
      "Windsor backyards are often the right size for three games and a folding table, not a carnival midway. That is why the 3-Game Bundle is the default recommendation here. Step up to the Full 6-Game Pack when two households are hosting together or the winery lawn is wide enough for duplicate matches.",
      "Pickup remains available if you would rather collect the games in Santa Rosa on Friday. Delivery is the better fit when the host will already be setting up the yard and does not want boards in the back seat.",
    ],
    pickupNote:
      "Windsor is within 20 miles of Downtown Santa Rosa. Bundle delivery is available. Single games are Santa Rosa curbside pickup only.",
    faqs: [
      {
        question: "Do you deliver to Windsor?",
        answer:
          "Yes. Windsor is inside the 20-mile radius. Delivery is offered on the 3-Game Bundle and the Full 6-Game Pack, including drop-off and pickup.",
      },
      {
        question: "What should a Windsor backyard party book?",
        answer:
          "The 3-Game Bundle is the usual weekend package. Choose the Full 6-Game Pack for a larger guest list or a winery lawn that needs two of every game.",
      },
      {
        question: "Can Windsor hosts pick up in Santa Rosa?",
        answer:
          "Yes. Pickup is available for every package, including a Single Game. The handoff spot is shared after the booking is confirmed.",
      },
    ],
  },
};
