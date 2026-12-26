"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import Map from "@/features/home/components/map";
import LocationCard from "@/features/home/components/locationCard";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";

export default function MapSection() {
  const [showCard, setShowCard] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<boolean>(false);

  function toggleCard(): void {
    restoreFocus.current = true;
    setShowCard((visible: boolean): boolean => !visible);
  }

  useLayoutEffect(() => {
    if (!restoreFocus.current) return;

    restoreFocus.current = false;
    const target = showCard ? closeRef.current : toggleRef.current;
    target?.focus({ preventScroll: true });
  }, [showCard]);

  return (
    <div className="@container relative grid w-full max-w-250 min-h-[clamp(20rem,65svh,32.5rem)] items-end rounded-lg overflow-hidden">
      <div className="absolute inset-0">
        <Map />
      </div>

      <div
        inert={!showCard}
        className={cn(
          "relative mx-3 mt-20 mb-8 min-w-0 max-w-80 @lg:mx-8 motion-safe:transition-[translate,opacity,scale] duration-slow ease-state",
          showCard
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0 pointer-events-none",
        )}
      >
        <LocationCard closeRef={closeRef} onClose={toggleCard} />
      </div>

      <Button
        size="icon"
        inert={showCard}
        ref={toggleRef}
        onClick={toggleCard}
        className={cn(
          "absolute bottom-8 left-3 @lg:left-8 rounded-full motion-safe:transition-[translate,opacity,scale] duration-slow ease-state",
          showCard
            ? "opacity-0 scale-75 pointer-events-none"
            : "opacity-100 scale-100",
        )}
        aria-label="Mostrar información del lugar"
      >
        <MapPin />
      </Button>
    </div>
  );
}
