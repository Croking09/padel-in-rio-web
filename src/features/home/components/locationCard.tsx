import Link from "next/link";
import { MapPin, Navigation, X } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { CLUB_ADDRESS, directionsUrl } from "./location";
import { buttonVariants } from "@/shared/components/ui/button";

interface LocationCardProps {
  onClose?: () => void;
}

export default function LocationCard({ onClose }: LocationCardProps) {
  return (
    <Card
      surface="overlay"
      className="relative w-full [--glass-opacity:74%] sm:w-80"
    >
      {onClose && (
        <Button
          size="icon-sm"
          aria-label="Close location details"
          variant="ghost"
          onClick={onClose}
          className="absolute top-2 right-2 rounded-full"
        >
          <X />
        </Button>
      )}

      <CardContent className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-bold">La Central</h2>
          <p className="flex items-start gap-2 mt-2 text-sm">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{CLUB_ADDRESS}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "secondary",
              size: "default",
            })}
          >
            <Navigation className="w-4 h-4" />
            Cómo llegar
          </Link>

          <Link
            href="https://riotorto.pistas-online.com/"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "default", size: "default" })}
          >
            Reserva
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
