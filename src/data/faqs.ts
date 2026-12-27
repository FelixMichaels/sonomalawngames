import { dueAtBooking, formatUsd, pricing } from "@/config/pricing";
import { site } from "@/config/site";

export type FaqItem = {
  id?: string;
  question: string;
  answer: string;
};

const { single, bundle, full } = pricing.packages;
const deposit = formatUsd(pricing.damageDeposit);

const depositQuestions: FaqItem[] = [
  {
    id: "deposit",
    question: `When do I get my ${deposit} deposit back?`,
    answer: `We collect the rental fee plus the ${deposit} refundable damage deposit when you confirm a booking. We refund the ${deposit} in full within 24 hours of Sunday evening return, once the games come back complete and undamaged. Normal wear is fine. Damage or missing pieces may reduce the amount you get back.`,
  },
  {
    question: "When do you collect the rental fee and deposit?",
    answer: `Only when you confirm a booking. Checking availability and requesting a quote are free and collect nothing. For a ${formatUsd(single.pickup)} Single Game rental, the total due at booking is ${formatUsd(dueAtBooking(single.pickup))}. That includes the ${deposit} refundable deposit.`,
  },
];

const pickupAndPolicies: FaqItem[] = [
  {
    question: "Where do you deliver?",
    answer: `We deliver and collect the 3-Game Bundle and the Full 6-Game Pack within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}. That covers Santa Rosa, Sebastopol, Windsor, Rohnert Park and much of Petaluma and Healdsburg. Some Sonoma Valley venues are farther out. Send your town or ZIP and we’ll check. Single games are pickup only.`,
  },
  {
    question: "How does Santa Rosa curbside pickup work?",
    answer: "You can pick up any package. Once you book, we’ll share the handoff spot and agree on pickup and return times. A typical weekend runs from Friday evening through Sunday evening.",
  },
  {
    question: "What happens if it rains?",
    answer: `If the weather makes outdoor play unsafe, email ${site.email} before your rental begins. We’ll move your reservation to another available weekend at no extra rental charge. A covered patio works if the wood and bags stay dry. Please keep the games off soaked lawns.`,
  },
  {
    question: "What is the cancellation policy?",
    answer: `A quote request doesn’t reserve a date. For confirmed bookings, cancel at least 14 days before the event for a full rental refund, or 7 to 13 days before for a 50% refund. The rental fee is nonrefundable with fewer than 7 days’ notice. If you never received the games, we refund the full ${deposit} damage deposit. Weather rescheduling follows the rain policy.`,
  },
];

export const rentalPolicies = [...depositQuestions, ...pickupAndPolicies];

export const faqs: FaqItem[] = [
  ...depositQuestions,
  {
    question: "What games do you rent?",
    answer: "We rent handcrafted wooden cornhole boards with bags, Giant Jenga with a crate and Giant Connect Four with discs.",
  },
  {
    question: "How much does a weekend rental cost?",
    answer: `A Single Game costs ${formatUsd(single.pickup)} with Santa Rosa curbside pickup only. The 3-Game Bundle includes one of each game for ${formatUsd(bundle.pickup)} pickup or ${formatUsd(bundle.delivery)} delivered. The Full 6-Game Pack includes two of each game for ${formatUsd(full.pickup)} pickup or ${formatUsd(full.delivery)} delivered. Delivery includes collection within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}. The total due at booking is the rental price plus one ${deposit} refundable deposit for the entire booking.`,
  },
  ...pickupAndPolicies,
  {
    question: "What do I need to provide?",
    answer: "We supply all the game pieces, including boards, bags, blocks, crates, frames and discs. You’ll need a level space and someone to look after the sets. We don’t rent tables or tents.",
  },
  {
    question: "Do the games need supervision?",
    answer: "Yes. Keep an adult nearby, especially around Giant Jenga. Leave room for the hardwood blocks to fall, keep drinks off the boards and reset the tower between rounds.",
  },
  {
    question: "How far ahead should I request a date?",
    answer: "Send a Friday, Saturday, or Sunday as soon as you know it, especially for spring and summer weekends. That date reserves the whole Friday through Sunday weekend. We’ll reply with availability and next steps. We only reserve the games once you’ve confirmed the booking.",
  },
  {
    question: "How do I contact Sonoma Lawn Games?",
    answer: `Email ${site.email} or use the availability form. Include your date, town or ZIP and the games you have in mind. For a weekday corporate or winery event, email ${site.email}.`,
  },
];
