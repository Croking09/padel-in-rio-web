import { Loader2 } from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { Button } from "@/shared/components/ui/button";

type PendingButtonProps = Omit<
  ComponentProps<typeof Button>,
  "render" | "nativeButton" | "aria-busy" | "size"
> & {
  size?: "xs" | "sm" | "default" | "lg";
  pending: boolean;
  pendingLabel: string;
};

export function PendingButton({
  pending,
  pendingLabel,
  disabled,
  children,
  ...props
}: PendingButtonProps): ReactElement {
  return (
    <Button {...props} disabled={disabled || pending} aria-busy={pending}>
      {pending ? (
        <>
          <Loader2
            aria-hidden="true"
            data-icon="inline-start"
            className="motion-safe:animate-spin"
          />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
