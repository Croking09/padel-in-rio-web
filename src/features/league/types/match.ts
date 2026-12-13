import type { Database } from "@/lib/database.types";
import type { CategoryRow } from "@/features/league/types/category";
import type { Player } from "@/features/members/types/member";

type MatchRow = Database["public"]["Tables"]["matches"]["Row"];

export type Match = Pick<MatchRow, "id"> & {
  matchday: number;
} & { category: Pick<CategoryRow, "id" | "name" | "order"> } & {
  players: Player[];
};

export type GeneratorData = {
  categories: CategoryRow[];
  players: Player[];
  useFifthCategory: boolean;
};

export type GeneratedMatch = {
  category: CategoryRow;
  matchday: number;
  players: Player[];
};

export type CategoryMatches = {
  category: GeneratedMatch["category"];
  matches: Pick<GeneratedMatch, "matchday" | "players">[];
};

export type GenerateMatchesPayload = {
  category_id: number;
  matchday: number;
  players: number[];
};
