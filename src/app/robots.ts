import { appRoutes } from "@/lib/app-routes";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: appRoutes.HOME,
    },
    sitemap: `https://www.padelinrio.com${appRoutes.SITEMAP}`,
  };
}
