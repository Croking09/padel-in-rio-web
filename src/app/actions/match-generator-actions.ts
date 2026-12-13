"use server";

import type { GenerateMatchesPayload } from "@/features/league/types/match";
import { matchGeneratorService } from "@/features/league/service/match-generator-service";
import { updateTag } from "next/cache";

export async function confirmMonth(
  monthId: number,
  matches: GenerateMatchesPayload[],
  useFifthCategory: boolean,
): Promise<{ success: true } | { success: false; error: string }> {
  const result = await matchGeneratorService.confirmMonth(
    monthId,
    matches,
    useFifthCategory,
  );

  if (result.success) {
    updateTag("match-participants");
    updateTag("months");
    updateTag("matches");
    updateTag("classification");
    updateTag("seasons");
  }

  return result;
}
