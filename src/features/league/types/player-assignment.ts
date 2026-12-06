import type { Database } from "@/lib/database.types";
import type { CategoryRow } from "@/features/league/types/category";
import type { Player } from "@/features/members/types/member";
import type { MonthStatus } from "@/features/league/types/month";

export type PlayerAssignmentRow =
  Database["public"]["Tables"]["player_category_assignments"]["Row"];

export type PlayerAssignmentWithPlayer = Pick<
  PlayerAssignmentRow,
  "id" | "category_id" | "month_id"
> & { player: Player };

export type AssignmentData = {
  categories: CategoryRow[];
  players: Player[];
  assignments: PlayerAssignmentRow[];
  status: MonthStatus;
  useFifthCategory: boolean;
};
