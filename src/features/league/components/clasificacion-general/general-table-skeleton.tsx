import type { ReactElement } from "react";
import { StandingsTableSkeleton } from "../standings-table-skeleton";

export default function GeneralClassificationTableSkeleton(): ReactElement {
  return (
    <div className="bg-card rounded-xl overflow-hidden border md:w-xl">
      <StandingsTableSkeleton variant="general" />
    </div>
  );
}
