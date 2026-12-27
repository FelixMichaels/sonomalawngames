import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { towns } from "@/config/towns";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sonomalawngames.com";
  const base = siteUrl.replace(/\/$/, "") || getSiteUrl();
  const lastModified = new Date();

  const routes = [
    "",
    "/games",
    "/packages",
    "/faq",
    "/availability",
    "/play",
    "/play/cornhole",
    "/play/giant-jenga",
    "/play/giant-connect-four",
    ...towns.map((town) => `/${town.slug}`),
  ];

  return routes.map((route) => ({
    url: `${base}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
