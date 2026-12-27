import type { Metadata } from "next";
import { TownLanding } from "@/components/TownLanding";
import { towns } from "@/config/towns";

const town = towns[1];

export const metadata: Metadata = {
  title: town.title,
  description: town.description,
  alternates: { canonical: `/${town.slug}` },
};

export default function Page() {
  return <TownLanding town={town} />;
}
