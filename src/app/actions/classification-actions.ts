"use server";

import { CategoryClassification } from "@/features/league/types/classification";
import { classificationService } from "@/features/league/service/classification-service";
import { cacheLife, cacheTag, updateTag } from "next/cache";

export async function hasBonusGiven(monthId: number) {
  "use cache";
  cacheLife("days");
  cacheTag("bonus-exists");

  return classificationService.hasBonusGiven(monthId);
}

export async function giveMonthlyBonus(
  classification: CategoryClassification[],
  monthId: number,
) {
  const result = await classificationService.giveMonthlyBonus(
    classification,
    monthId,
  );

  if (result.success) {
    updateTag("general");
    updateTag("bonus-exists");
  }

  return result;
}

export async function getAscensor(monthId: number) {
  "use cache";
  cacheLife("days");
  cacheTag("ascensor", "classification", "members");

  return classificationService.getAscensor(monthId);
}

export async function getGeneralClassification(seasonId: number) {
  "use cache";
  cacheLife("days");
  cacheTag("general", "classification", "members");

  return classificationService.getGeneralClassification(seasonId);
}
