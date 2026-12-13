import { Check } from "lucide-react";
import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

type StepperProps<StepId extends string> = {
  steps: readonly { id: StepId; label: string }[];
  currentStep: NoInfer<StepId>;
  "aria-label": string;
  className?: string;
};

export default function Stepper<StepId extends string>({
  steps,
  currentStep,
  "aria-label": ariaLabel,
  className,
}: StepperProps<StepId>): ReactElement {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <ol
      aria-label={ariaLabel}
      className={cn(
        "flex w-full items-center justify-center gap-4 text-sm font-medium",
        className,
      )}
    >
      {steps.map(({ id, label }, index) => {
        const isCurrent = id === currentStep;
        const isComplete = index < currentIndex;

        return (
          <li
            key={id}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex items-center gap-2",
              index < steps.length - 1 &&
                "flex-1 after:ml-2 after:h-px after:flex-1 after:bg-border",
              !isCurrent && !isComplete && "text-muted-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full",
                isCurrent || isComplete
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              {isComplete ? <Check className="size-4" /> : index + 1}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
