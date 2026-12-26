import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin-verification", "/api"],
    },
    sitemap: "https://tanvirmahmud.online/sitemap.xml",
  };
}
