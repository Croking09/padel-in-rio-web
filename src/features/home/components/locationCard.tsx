import Link from "next/link";
import type { Ref } from "react";
import { CalendarCheck, MapPin, Navigation, X } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { CLUB_ADDRESS, directionsUrl } from "./location";
import { buttonVariants } from "@/shared/components/ui/button";

interface LocationCardProps {
  closeRef?: Ref<HTMLButtonElement>;
  onClose?: () => void;
}

export default function LocationCard({ closeRef, onClose }: LocationCardProps) {
  return (
    <Card
      surface="overlay"
      size="sm"
      className="relative w-full [--glass-opacity:var(--glass-opacity-floating)]"
    >
      {onClose && (
        <Button
          ref={closeRef}
          size="icon"
          aria-label="Ocultar información del lugar"
          variant="ghost"
          onClick={onClose}
          className="absolute top-2 right-2 rounded-full"
        >
          <X />
        </Button>
      )}

      <CardContent className="@container flex flex-col gap-3 wrap-anywhere">
        <div>
          <h2 className="type-card-title pr-10">La Central</h2>
          <p className="flex items-start gap-2 mt-2 text-sm">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{CLUB_ADDRESS}</span>
          </p>
        </div>

        <div className="grid gap-2 @min-[17rem]:grid-cols-[3fr_2fr]">
          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "secondary",
              size: "default",
            })}
          >
            <Navigation aria-hidden="true" data-icon="inline-start" />
            Cómo llegar
          </Link>

          <Link
            href="https://riotorto.pistas-online.com/"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "default", size: "default" })}
          >
            <CalendarCheck aria-hidden="true" data-icon="inline-start" />
            Reserva
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
