import type { Town } from "@/config/towns";
import type { GameId } from "@/config/games";
import type { FaqItem } from "@/data/faqs";
import { dueAtBooking, formatUsd, pricing } from "@/config/pricing";

type TownPageContent = {
  image: GameId | "on-the-lawn";
  intro: string;
  pickupNote: string;
  faqs: FaqItem[];
};

const radius = `${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}`;
const singlePrice = pricing.packages.single.pickup;

export const townCopy: Record<Town["slug"], TownPageContent> = {
  "santa-rosa-yard-game-rentals": {
    image: "cornhole",
    intro: "From a graduation near the junior college to a backyard birthday in Bennett Valley, pick up a set in Santa Rosa and keep it for the weekend.",
    pickupNote: "This is our home base. We’ll share the curbside pickup spot and confirm your handoff times when you book.",
    faqs: [
      {
        question: "Can I pick up a single cornhole set?",
        answer: `Yes. One set includes two regulation boards and eight bags for ${formatUsd(singlePrice)} per weekend, with Santa Rosa curbside pickup only. At booking confirmation, the total due is ${formatUsd(dueAtBooking(singlePrice))}, including the ${formatUsd(pricing.damageDeposit)} refundable deposit.`,
      },
      {
        question: "Do you deliver inside Santa Rosa?",
        answer: "Yes, for the 3-Game Bundle and Full 6-Game Pack. We’ll arrange drop-off and collection with you.",
      },
      {
        question: "Can I take the games to a park?",
        answer: "Check the park’s rules for outside rentals first. Look for a level spot with room for a clear throwing lane away from foot traffic.",
      },
    ],
  },
  "healdsburg-wedding-lawn-games": {
    image: "giant-jenga",
    intro: "Give guests a round of cornhole during photos or set up a Giant Jenga tower by the patio for a Healdsburg welcome dinner.",
    pickupNote: "Venues in Dry Creek and Alexander Valley can fall outside our delivery area. Include your venue or ZIP so we can check.",
    faqs: [
      {
        question: "Can you deliver to a Healdsburg winery?",
        answer: `We deliver and collect bundles at venues within ${radius}. Send your location so we can check before you plan around delivery.`,
      },
      {
        question: "Which package fits a cocktail hour?",
        answer: "The 3-Game Bundle includes one of each game. The Full 6-Game Pack includes two of each game, so more guests can play at the same time.",
      },
      {
        question: "What if we have two venues?",
        answer: "Mention both towns and handoff windows in your notes. We can check the distance and timing for the welcome party and wedding together.",
      },
    ],
  },
  "sonoma-wedding-yard-games": {
    image: "on-the-lawn",
    intro: "Planning a reception near the Plaza or a garden dinner in Sonoma Valley? Put Giant Connect Four by the tables and leave a clear strip of lawn for cornhole.",
    pickupNote: "Some Sonoma Valley venues sit near the edge of our delivery area. We’ll check your venue or ZIP before confirming delivery.",
    faqs: [
      {
        question: "Do you deliver to Sonoma weddings?",
        answer: `We deliver bundles within ${radius}. That can vary by venue in Sonoma, Glen Ellen and Kenwood, so please send the town or ZIP.`,
      },
      {
        question: "Where should the games go at a vineyard?",
        answer: "Look for level ground away from sloped rows. Keep the cornhole lane clear of dinner service and put the tower on a firm surface with space around it.",
      },
      {
        question: "Can we pick up in Santa Rosa instead?",
        answer: "Yes. All packages are available for curbside pickup. We’ll send the handoff location and confirm the return window when you book.",
      },
    ],
  },
  "petaluma-yard-game-rentals": {
    image: "giant-connect-four",
    intro: "Set up a doubles tournament in your Petaluma backyard or bring a bundle to a ranch wedding. Every game comes with its pieces for the weekend.",
    pickupNote: "Many Petaluma venues are in range. We’ll check the ZIP for western ranch roads and locations on the south end of town.",
    faqs: [
      {
        question: "Do you deliver to Petaluma?",
        answer: `Yes, for bundles within ${radius}. Tell us about any tight gates or gravel access so we can agree on a handoff spot.`,
      },
      {
        question: "Which game suits a small backyard?",
        answer: "Giant Connect Four fits on about four feet by four feet of level ground. Cornhole needs a clear lane, so save it for a longer yard.",
      },
      {
        question: "Will the sets work at a farm venue?",
        answer: "Yes. Pick a reasonably level, dry spot for the games. Include the setup window in the notes if guests will arrive before the ceremony.",
      },
    ],
  },
  "sebastopol-yard-game-rentals": {
    image: "giant-jenga",
    intro: "A block tower on the patio and cornhole on the lawn suit a West County garden wedding just as well as a backyard party in Sebastopol.",
    pickupNote: "Sebastopol is in our usual delivery area. Guests coming from Santa Rosa can also collect any package on the way west.",
    faqs: [
      {
        question: "Is Sebastopol inside the delivery area?",
        answer: `Yes. We deliver bundles within ${radius}. Single games are pickup only.`,
      },
      {
        question: "What fits a small garden wedding?",
        answer: "The 3-Game Bundle includes one game of each kind. For a tighter patio, consider just Giant Connect Four with curbside pickup.",
      },
      {
        question: "Can we move the games under cover?",
        answer: "Yes, as long as the ground is level and the wood and bags stay dry. If rain makes the lawn unsafe, contact us before your rental begins to reschedule.",
      },
    ],
  },
  "windsor-yard-game-rentals": {
    image: "cornhole",
    intro: "Bring a pair of cornhole boards to a Windsor graduation or spread games across the lawn for a family reunion at a winery.",
    pickupNote: "Windsor is within our usual delivery area. For a venue outside town, send the ZIP and the time someone will be there to meet us.",
    faqs: [
      {
        question: "Do you deliver to Windsor?",
        answer: `Yes, the 3-Game Bundle and Full 6-Game Pack include drop-off and collection at the delivered rate within ${radius}.`,
      },
      {
        question: "What works for a Windsor backyard party?",
        answer: "Choose the 3-Game Bundle to give guests all three games. A single set of Giant Connect Four works well when the lawn is small.",
      },
      {
        question: "Can I collect the games myself?",
        answer: "Yes. We offer Santa Rosa curbside pickup on every package. We’ll agree on times and share the handoff spot once you book.",
      },
    ],
  },
};
