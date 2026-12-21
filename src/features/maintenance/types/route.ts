import type { Database } from "@/lib/database.types";

export type MaintenanceRoute =
  Database["public"]["Tables"]["maintenance_routes"]["Row"];

export type MaintenanceChange =
  | { kind: "save"; original: string | null; route: MaintenanceRoute }
  | { kind: "toggle"; path: string; enabled: boolean }
  | { kind: "delete"; path: string };
