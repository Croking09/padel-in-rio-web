"use server";

import { CreateSeasonInput } from "@/features/league/types/season";
import { seasonService } from "@/features/league/service/season-service";
import { cacheLife, cacheTag, updateTag } from "next/cache";
import { cookies } from "next/headers";

export async function getSeasonsCount() {
  "use cache";
  cacheLife("days");
  cacheTag("season-count");
  return seasonService.getCount();
}

export async function getAllSeasons() {
  "use cache";
  cacheLife("days");
  cacheTag("seasons");
  return seasonService.getAll();
}

export async function getAllSeasonsWithMonths() {
  "use cache";
  cacheLife("days");
  cacheTag("seasons");
  return seasonService.getAllWithMonths();
}

export async function createSeason(data: CreateSeasonInput) {
  const result = await seasonService.create(data);

  if (result.success) {
    updateTag("season-count");
    updateTag("seasons");
  }
  return result;
}

export async function setActiveSeasonId(seasonId: number) {
  if (!Number.isSafeInteger(seasonId) || seasonId <= 0) {
    throw new Error("Invalid season ID.");
  }

  const cookieStore = await cookies();

  cookieStore.set("seasonId", String(seasonId), {
    path: "/",
  });
}
