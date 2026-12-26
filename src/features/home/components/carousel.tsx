"use client";

import { useEffect, useState, type ReactElement } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Carousel as ShadcnCarousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/shared/components/ui/carousel";

const images = [
  "/carousel/1.jpg",
  "/carousel/2.jpg",
  "/carousel/3.jpg",
] as const;
const slideDelayMs = 5000;

export default function Carousel(): ReactElement {
  const [autoplay] = useState(() =>
    Autoplay({ delay: slideDelayMs, playOnInit: false, stopOnFocusIn: false }),
  );
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(true);
  const autoAdvance: boolean = playing && !reducedMotion;

  useEffect(() => {
    const preference: MediaQueryList = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = (): void => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);

    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!api) return;

    const updateSlide = (): void => setCurrent(api.selectedScrollSnap());
    const pause = (): void => setPlaying(false);
    api.on("select", updateSlide).on("pointerDown", pause);

    return () => {
      api.off("select", updateSlide).off("pointerDown", pause);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !autoAdvance) return;

    const start = (): void => autoplay.play();
    start();
    api.on("reInit", start);

    return () => {
      api.off("reInit", start);
      autoplay.stop();
    };
  }, [api, autoAdvance, autoplay]);

  return (
    <ShadcnCarousel
      aria-label="Pádel in Río"
      setApi={setApi}
      plugins={[autoplay]}
      opts={{ loop: true }}
      className="relative w-full"
      onKeyDown={(event): void => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight")
          setPlaying(false);
      }}
    >
      <CarouselContent className="ml-0 h-(--hero-height)">
        {images.map((src, index) => (
          <CarouselItem key={src} className="relative h-full pl-0">
            <Image
              src={src}
              alt=""
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              fill
              className="object-cover"
              style={{ objectPosition: "50% 15%" }}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-linear-to-t from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {!reducedMotion && (
          <Button
            size="icon"
            variant="secondary"
            aria-label={playing ? "Pausar carrusel" : "Reanudar carrusel"}
            onClick={() =>
              setPlaying((previous: boolean): boolean => !previous)
            }
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        )}
        <CarouselPrevious
          variant="secondary"
          size="icon"
          className="static"
          onFocus={() => setPlaying(false)}
          onPointerDown={() => setPlaying(false)}
        />
        <span
          aria-live={autoAdvance ? "off" : "polite"}
          className="rounded-full bg-secondary px-3 py-1 text-sm tabular-nums text-secondary-foreground"
        >
          {current + 1} de {images.length}
        </span>
        <CarouselNext
          variant="secondary"
          size="icon"
          className="static"
          onFocus={() => setPlaying(false)}
          onPointerDown={() => setPlaying(false)}
        />
      </div>
    </ShadcnCarousel>
  );
}
