import { siteConfig } from "@/config/site";

export default function sitemap() {
  const routes = ["", "/about", "/services", "/contact"];
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));
}
