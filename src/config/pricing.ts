/**
 * Sonoma Lawn Games — single source of truth for prices and rental rules.
 * Edit the numbers below; pages, the estimator, the quote form, and schema all read from here.
 *
 * Weekend rental = Friday handoff through Sunday return, confirmed at booking.
 * Amounts are USD.
 */

export const pricing = {
  currency: "USD",
  weekendLabel: "weekend",
  /** Refundable damage deposit collected at booking confirmation. */
  damageDeposit: 100,
  /** Local delivery radius, measured from Downtown Santa Rosa. */
  deliveryRadiusMiles: 20,
  deliveryOrigin: "Downtown Santa Rosa",
  pickupSummary:
    "Convenient Santa Rosa Curbside Pickup (exact handoff spot shared upon booking confirmation).",
  packages: {
    single: {
      id: "single",
      name: "Single Game",
      shortName: "Single Game",
      tagline: "One set for a smaller gathering",
      description:
        "Choose one Wooden Cornhole, Giant Jenga, or Giant Connect Four set. Santa Rosa curbside pickup only — delivery is not offered on single games.",
      includes: "1 game of your choice, with all pieces",
      pickup: 60,
      delivery: null,
      deliveryAvailable: false,
    },
    bundle: {
      id: "bundle",
      name: "3-Game Bundle",
      shortName: "3-Game Bundle",
      tagline: "The weekend mix most parties book",
      description:
        "One Wooden Cornhole set, one Giant Jenga set, and one Giant Connect Four set. Pickup in Santa Rosa, or delivered and picked up within 20 miles of Downtown Santa Rosa.",
      includes: "1 Cornhole + 1 Giant Jenga + 1 Giant Connect Four",
      pickup: 150,
      delivery: 225,
      deliveryFee: 75,
      deliveryAvailable: true,
    },
    full: {
      id: "full",
      name: "Full 6-Game Pack",
      shortName: "Full 6-Game Pack",
      tagline: "Weddings, wineries, and larger guest lists",
      description:
        "All six handcrafted games: 2 Wooden Cornhole sets, 2 Giant Jenga sets, and 2 Giant Connect Four sets. Built for cocktail hour, winery lawns, and full backyard weekends.",
      includes:
        "2 Cornhole + 2 Giant Jenga + 2 Giant Connect Four (every game we own)",
      pickup: 250,
      delivery: 325,
      deliveryFee: 75,
      deliveryAvailable: true,
    },
    custom: {
      id: "custom",
      name: "Custom",
      shortName: "Custom",
      tagline: "A mix that is not on the menu",
      description:
        "Tell us which of the six games you want. We will confirm what is free on your date and send a quote. Delivery is available when the request is a bundle or larger.",
      includes: "A custom mix of the games we own",
      pickup: null,
      delivery: null,
      deliveryAvailable: true,
    },
  },
} as const;

export type PackageId = keyof typeof pricing.packages;
export type FulfillmentId = "pickup" | "delivery";

export const packageIds = Object.keys(pricing.packages) as PackageId[];

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: pricing.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isPackageId(value: string): value is PackageId {
  return value in pricing.packages;
}

export function deliveryAllowed(packageId: PackageId): boolean {
  return pricing.packages[packageId].deliveryAvailable;
}

export function quotePrice(
  packageId: PackageId,
  fulfillment: FulfillmentId,
): number | null {
  const pack = pricing.packages[packageId];
  if (fulfillment === "delivery") {
    if (!pack.deliveryAvailable || pack.delivery === null) return null;
    return pack.delivery;
  }
  return pack.pickup;
}

export function listedPackages() {
  return [pricing.packages.single, pricing.packages.bundle, pricing.packages.full];
}
