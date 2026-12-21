"use server";

import { cacheLife, cacheTag, updateTag } from "next/cache";
import { memberService } from "@/features/members/service/member-service";
import type {
  CreateMemberInput,
  MemberUpdate,
  MemberRow,
} from "@/features/members/types/member";

export async function getActiveMembersCount(): Promise<number | null> {
  "use cache";
  cacheLife("days");
  cacheTag("members-count");

  return memberService.getActiveCount();
}

export async function getMembers(
  scope: "active" | "all" = "active",
): Promise<MemberRow[]> {
  "use cache";
  cacheLife("days");
  cacheTag("members");

  return memberService.getAll(scope);
}

export async function toggleActiveMember(id: number, active: boolean) {
  const result = await memberService.toggleActive(id, active);
  if (result.success) {
    updateTag("members");
    updateTag("members-count");
  }

  return result;
}

export async function editMember(id: number, data: MemberUpdate) {
  const result = await memberService.update(id, data);
  if (result.success) {
    updateTag("members");
    if (data.is_active !== undefined) updateTag("members-count");
  }

  return result;
}

export async function createMember(data: CreateMemberInput) {
  const result = await memberService.create(data);
  if (result.success) {
    updateTag("members");
    updateTag("members-count");
  }

  return result;
}
