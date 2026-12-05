import { appRoutes } from "@/lib/app-routes";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.padelinrio.com",
      lastModified: new Date(),
    },
    {
      url: `https://www.padelinrio.com${appRoutes.LEAGUE}`,
      lastModified: new Date(),
    },
    {
      url: `https://www.padelinrio.com${appRoutes.TOURNAMENTS}`,
      lastModified: new Date(),
    },
    {
      url: `https://www.padelinrio.com${appRoutes.ASSOCIATION}`,
      lastModified: new Date(),
    },
    {
      url: `https://www.padelinrio.com${appRoutes.TEAM}`,
      lastModified: new Date(),
    },
  ];
}
