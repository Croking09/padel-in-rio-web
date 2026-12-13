"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import Map from "@/features/home/components/map";
import LocationCard from "@/features/home/components/locationCard";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";

export default function MapSection() {
  const [showCard, setShowCard] = useState(true);

  return (
    <div className="relative w-full max-w-250 mx-auto h-130 md:rounded-lg overflow-hidden">
      <Map />

      <div
        inert={!showCard}
        className={cn(
          "absolute bottom-8 inset-x-4 sm:left-8 sm:right-auto motion-safe:transition-all motion-safe:duration-300",
          showCard
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0 pointer-events-none",
        )}
      >
        <LocationCard onClose={() => setShowCard(false)} />
      </div>

      <Button
        size="icon"
        inert={showCard}
        onClick={() => setShowCard(true)}
        className={cn(
          "absolute bottom-8 left-8 rounded-full motion-safe:transition-all motion-safe:duration-300",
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
