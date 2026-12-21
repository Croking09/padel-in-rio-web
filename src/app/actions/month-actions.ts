"use server";

import {
  monthService,
  getCachedMonthsBySeason,
} from "@/features/league/service/month-service";
import { cacheLife, cacheTag } from "next/cache";

export async function getMonthsBySeason(seasonId: number) {
  return getCachedMonthsBySeason(seasonId);
}

export async function getMonthByDate(month: number, year: number) {
  "use cache";
  cacheLife("days");
  cacheTag("months");

  return monthService.getByMonthAndYear(month, year);
}
