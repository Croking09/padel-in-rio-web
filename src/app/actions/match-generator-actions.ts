"use server";

import { GeneratedMatch } from "@/features/league/types/match";
import { matchGeneratorService } from "@/features/league/service/match-generator-service";
import { updateTag } from "next/cache";

export async function previewMonth(monthId: number) {
  return matchGeneratorService.previewMonth(monthId);
}

export async function confirmMonth(monthId: number, matches: GeneratedMatch[]) {
  const result = await matchGeneratorService.confirmMonth(monthId, matches);

  if (result.success) {
    updateTag("match-participants");
    updateTag("months");
  }

  return result;
}
