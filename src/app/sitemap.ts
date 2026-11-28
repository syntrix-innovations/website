import type { MetadataRoute } from "next";
import { capabilities, industries, SITE_URL } from "@/lib/site";

const routes = [
  ...capabilities.map((c) => `/solutions/${c.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
 "", "/about", "/solutions", "/products", "/products/aquanex", "/products/grownex", "/industries", "/innovation", "/founders", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${SITE_URL}${r}`, priority: r === "" ? 1 : 0.8 }));
}
