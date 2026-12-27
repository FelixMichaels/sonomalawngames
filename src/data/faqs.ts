import { formatUsd, pricing } from "@/config/pricing";
import { site } from "@/config/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What games do you rent?",
    answer:
      "We rent the six handcrafted wooden games we own: two pro-grade Wooden Cornhole sets (regulation boards and bags), two Giant Jenga sets (oversized hardwood tumbling tower and crate), and two Giant Connect Four sets (freestanding wooden four-in-a-row). We do not list games that are not in inventory.",
  },
  {
    question: "How much does a weekend rental cost?",
    answer: `A Single Game is ${formatUsd(pricing.packages.single.pickup)} for the weekend, Santa Rosa curbside pickup only. The 3-Game Bundle is ${formatUsd(pricing.packages.bundle.pickup)} for pickup or ${formatUsd(pricing.packages.bundle.delivery)} delivered and picked up within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}. The Full 6-Game Pack is ${formatUsd(pricing.packages.full.pickup)} for pickup or ${formatUsd(pricing.packages.full.delivery)} delivered in that same radius.`,
  },
  {
    question: "Is there a deposit?",
    answer: `Yes. A ${formatUsd(pricing.damageDeposit)} refundable damage deposit is collected when the booking is confirmed. It is returned after the games come back complete and in rentable condition. Normal wear from a weekend of play is expected. Missing pieces or broken boards may be deducted from the deposit.`,
  },
  {
    question: "Do you deliver yard games in Sonoma County?",
    answer: `Delivery is offered on the 3-Game Bundle and the Full 6-Game Pack, within ${pricing.deliveryRadiusMiles} miles of ${pricing.deliveryOrigin}. Single games are Santa Rosa curbside pickup only. The usual towns inside that radius include Santa Rosa, Sebastopol, Windsor, Rohnert Park, and much of Petaluma and Healdsburg. Some Sonoma Valley and far-north venues sit near or past the line — include the town or ZIP on the quote request and we will confirm.`,
  },
  {
    question: "How does Santa Rosa curbside pickup work?",
    answer: `${pricing.pickupSummary} Pickup is the default for every package, and it is the only option for a Single Game. Weekend rentals typically run from a Friday handoff through a Sunday return; the exact window is confirmed with your booking.`,
  },
  {
    question: "What happens if it rains?",
    answer:
      `If rain or unsafe outdoor conditions make play unreasonable, email ${site.email} before the rental window and we will reschedule to an open weekend when inventory allows, at no extra rental fee. Games can still be used under a covered patio if the wood and bags stay dry. Standing water and saturated lawns are hard on the sets, so we would rather move the date than send the games out in a storm.`,
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "A quote request is an inquiry, not a confirmed booking. Once a date is confirmed: cancel 14 or more days before the event and the rental fee is refunded in full; cancel 7 to 13 days before and 50% of the rental fee is refunded; cancel fewer than 7 days before and the rental fee is non-refundable. The damage deposit is not charged if the games were never handed off. Weather rescheduling follows the rain policy above.",
  },
  {
    question: "What is included, and what do I need to provide?",
    answer:
      "Each rental includes the games and every piece that belongs to them — boards, bags, blocks, crates, frames, and discs. You provide a reasonably level play area and someone responsible for the sets during the event. We do not rent tents, tables, or extra games beyond the six we own.",
  },
  {
    question: "Do the games need supervision?",
    answer:
      "Yes. An adult should be present, especially around Giant Jenga. The towers are heavy hardwood, and the sets stay in better shape when someone resets a fallen stack and keeps drinks off the boards.",
  },
  {
    question: "How far ahead should I request a date?",
    answer:
      "Spring and summer weekends go first, especially for the Full 6-Game Pack. Send the date as soon as you have it. We reply with availability and next steps. Nothing is held until the booking is confirmed.",
  },
  {
    question: "How do I contact Sonoma Lawn Games?",
    answer: `Email ${site.email}, or send a quote request with your date, town or ZIP, and package. We reply by email with availability. A quote request is an inquiry, not a confirmed booking.`,
  },
];

export const faqPreview = faqs.slice(0, 4);
