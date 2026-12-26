import type { ReactElement } from "react";
import Stepper from "@/shared/components/ui/stepper";

const steps = [
  { id: "assign", label: "Asignar jugadores" },
  { id: "generate", label: "Generar partidos" },
] as const;

export function GeneratorSteps({
  preview = false,
}: {
  preview?: boolean;
}): ReactElement {
  return (
    <Stepper
      aria-label="Pasos para generar partidos"
      steps={steps}
      currentStep={preview ? "generate" : "assign"}
      className="mx-auto max-w-lg flex-wrap gap-2 sm:gap-4"
    />
  );
}
