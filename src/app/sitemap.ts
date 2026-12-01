import type { MetadataRoute } from "next";
import { capabilities, industries, SITE_URL } from "@/lib/site";

const routes = [
  ...capabilities.map((c) => `/solutions/${c.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
 "", "/about", "/solutions", "/products", "/products/aquanex", "/products/grownex", "/industries", "/innovation", "/founders", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const top = ["", "/products", "/products/aquanex", "/products/grownex", "/contact"];
  return routes.map((r) => ({ url: `${SITE_URL}${r}`, lastModified, changeFrequency: "monthly", priority: r === "" ? 1 : top.includes(r) ? 0.9 : 0.7 }));
}
