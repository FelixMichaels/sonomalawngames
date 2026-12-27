"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { FulfillmentId, PackageId } from "@/config/pricing";
import type { GameId } from "@/config/games";
import { towns } from "@/config/towns";

type Choices = {
  packageId?: PackageId;
  fulfillment?: FulfillmentId;
  game?: GameId;
};

export function QuoteLink({
  children, className, defaults = {},
}: { children: ReactNode; className?: string; defaults?: Choices }) {
  const path = usePathname();
  const town = towns.find((town) => path === `/${town.slug}`);
  const query = new URLSearchParams(defaults);
  if (town) query.set("town", town.name);
  const href = query.size ? `/availability?${query}` : "/availability";
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
