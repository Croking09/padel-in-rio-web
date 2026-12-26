"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/shared/components/ui/carousel";

const steps = [
  {
    src: "/tutorial-instalacion/1.png",
    title: "1. Pulsa los tres puntos",
    description: "En la esquina inferior derecha del navegador.",
  },
  {
    src: "/tutorial-instalacion/2.png",
    title: "2. Toca “Compartir”",
  },
  {
    src: "/tutorial-instalacion/3.png",
    title: "3. Selecciona “Añadir a la pantalla de inicio”",
  },
  {
    src: "/tutorial-instalacion/4.png",
    title: "4. Pulsa “Añadir” para confirmar",
    description: "Puedes cambiar el nombre antes de añadirla si quieres.",
  },
];

export default function InstallTutorialCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <Carousel
      aria-label="Cómo instalar Pádel in Río"
      setApi={setApi}
      className="@container/tutorial mx-auto w-full min-w-0 max-w-xs"
    >
      <CarouselContent>
        {steps.map((step, index) => (
          <CarouselItem key={step.src}>
            <div className="grid grid-cols-1 items-center @xs/tutorial:short-viewport:grid-cols-[2fr_1fr]">
              <div className="flex min-h-13 flex-col justify-center px-2 py-1 text-center">
                <h3 className="font-semibold text-base leading-snug">
                  {step.title}
                </h3>
                {step.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                )}
              </div>

              <div className="flex h-[34dvh] max-h-70 min-h-27.5 min-w-0 items-center justify-center">
                <Image
                  src={step.src}
                  alt={step.title}
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-2xl"
                  priority={index === 0}
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="flex items-center justify-between w-full max-w-45 mx-auto mt-4">
        <CarouselPrevious size="icon" className="static" />

        <div className="flex items-center gap-2">
          {steps.map((step, index) => (
            <span
              key={step.src}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-normal ease-state",
                index === current
                  ? "w-5 bg-primary"
                  : "w-1.5 bg-muted-foreground/30",
              )}
            />
          ))}
        </div>

        <CarouselNext size="icon" className="static" />
      </div>
    </Carousel>
  );
}
