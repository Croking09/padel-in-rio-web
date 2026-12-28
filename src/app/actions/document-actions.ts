"use server";

import { documentService } from "@/features/documents/service/document-service";
import { cacheLife } from "next/cache";

export async function getLeagueRules(seasonId: number) {
  "use cache";
  cacheLife("max");

  return documentService.getLeagueRules(seasonId);
}

export async function getCookiePolicy(): Promise<string> {
  "use cache";
  cacheLife("max");

  return documentService.getCookiePolicy();
}
