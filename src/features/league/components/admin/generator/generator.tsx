"use client";

import { useState, useTransition, type ReactElement } from "react";
import { toast } from "sonner";
import type {
  GeneratedMatch,
  GeneratorData,
} from "@/features/league/types/match";
import Stepper from "@/shared/components/stepper";
import { confirmMonth } from "@/app/actions/match-generator-actions";
import { generateCategoryMatches } from "@/lib/liga/match";
import { usePlayerAssignment } from "./use-player-assignment";
import AssignmentStep from "./assignment-step";
import PreviewStep from "./preview-step";

const steps = [
  { id: "assign", label: "Asignar jugadores" },
  { id: "generate", label: "Generar partidos" },
] as const;

type GeneratorProps = {
  monthId: number;
  firstMatchday: number;
  initialData: GeneratorData;
};

export default function Generator({
  monthId,
  firstMatchday,
  initialData,
}: GeneratorProps): ReactElement {
  const assignment = usePlayerAssignment(initialData);
  const [matches, setMatches] = useState<GeneratedMatch[] | null>(null);
  const [pending, startTransition] = useTransition();

  function preview(): void {
    if (!assignment.canConfirm) return;
    setMatches(
      assignment.categories.flatMap((category, index) =>
        generateCategoryMatches(category, assignment.groups[index]),
      ),
    );
    window.scrollTo({ top: 0 });
  }

  function confirm(): void {
    if (!matches || pending) return;
    startTransition(async () => {
      try {
        const payload = matches.map(({ category, matchday, players }) => ({
          category_id: category.id,
          matchday,
          players: players.map((player) => player.id),
        }));
        const result = await confirmMonth(
          monthId,
          payload,
          !assignment.hideFifth,
        );
        if (!result.success) toast.error(result.error);
        else toast.success("Partidos confirmados correctamente.");
      } catch {
        toast.error(
          "No se pudo completar la operación. Revisa el estado del mes.",
        );
      }
    });
  }

  return (
    <div inert={pending} aria-busy={pending} className="flex flex-col gap-6">
      <Stepper
        aria-label="Pasos para generar partidos"
        steps={steps}
        currentStep={matches ? "generate" : "assign"}
        className="mx-auto max-w-lg"
      />
      {matches ? (
        <PreviewStep
          matches={matches}
          firstMatchday={firstMatchday}
          pending={pending}
          onRegenerate={preview}
          onConfirm={confirm}
          onBack={() => setMatches(null)}
        />
      ) : (
        <AssignmentStep assignment={assignment} onPreview={preview} />
      )}
    </div>
  );
}
