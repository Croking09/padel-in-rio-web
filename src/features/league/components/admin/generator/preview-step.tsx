import type { ReactElement } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import type {
  CategoryMatches,
  GeneratedMatch,
} from "@/features/league/types/match";
import { Button } from "@/shared/components/ui/button";
import MatchdaysList from "./matchdays-list";
import ConfirmationDialog from "./confirmation-dialog";

function groupMatches(
  matches: GeneratedMatch[],
  firstMatchday: number,
): Record<number, CategoryMatches[]> {
  const days: Record<number, CategoryMatches[]> = {};

  for (const match of matches) {
    const day = firstMatchday + match.matchday - 1;
    const categories = (days[day] ??= []);
    const existing = categories.find(
      (entry) => entry.category.id === match.category.id,
    );
    if (existing) existing.matches.push(match);
    else categories.push({ category: match.category, matches: [match] });
  }

  return days;
}

type PreviewStepProps = {
  matches: GeneratedMatch[];
  firstMatchday: number;
  pending: boolean;
  onBack: () => void;
  onRegenerate: () => void;
  onConfirm: () => void;
};

export default function PreviewStep({
  matches,
  firstMatchday,
  pending,
  onBack,
  onRegenerate,
  onConfirm,
}: PreviewStepProps): ReactElement {
  return (
    <section
      aria-label="Vista previa de partidos"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft data-icon="inline-start" />
          Volver a la asignación
        </Button>
        <Button variant="secondary" onClick={onRegenerate}>
          <RefreshCw data-icon="inline-start" />
          Regenerar
        </Button>
      </div>
      <MatchdaysList matchesByDay={groupMatches(matches, firstMatchday)} />
      <div className="self-center">
        <ConfirmationDialog pending={pending} onConfirm={onConfirm} />
      </div>
    </section>
  );
}
