import { Skeleton } from "@/shared/components/ui/skeleton";
import Carousel from "@/features/home/components/carousel";
import IconCard from "@/features/home/components/iconCard";
import IconCardFromBD from "@/features/home/components/iconCardFromBD";
import { Suspense } from "react";
import { UserRound, Trophy, Award, Dumbbell } from "lucide-react";
import { Separator } from "@/shared/components/ui/separator";
import MapSection from "@/features/home/components/mapSection";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Suspense
          fallback={
            <Skeleton className="h-(--hero-height) w-full rounded-none" />
          }
        >
          <Carousel />
        </Suspense>
      </section>

      <section
        aria-label="Pádel in Río en cifras"
        className="@container page-gutters py-8"
      >
        <div className="grid justify-center gap-6 grid-cols-[minmax(0,9rem)] @min-[17rem]:grid-cols-[repeat(2,minmax(0,9rem))] @min-[38rem]:grid-cols-[repeat(4,minmax(0,9rem))] @min-[38rem]:gap-8 @min-[45rem]:gap-12">
          <IconCardFromBD type="socios" icon={<UserRound />} />

          <IconCardFromBD type="torneos" icon={<Trophy />} />

          <IconCardFromBD type="ligas" icon={<Award />} />

          <IconCard title=">1000" subtitle="CLASES" icon={<Dumbbell />} />
        </div>
      </section>

      <div className="w-2/3 mx-auto">
        <Separator />
      </div>

      <section className="page-gutters flex flex-col items-center justify-center py-8">
        <div className="flex flex-col gap-4 items-center justify-center pb-8">
          <h1 className="text-center type-display">Nuestra casa</h1>
          <p className="text-center text-muted-foreground text-sm mb-2">
            Bienvenidos a &quot;La Central&quot;, donde jugamos y entrenamos
            casi todos los días.
          </p>
        </div>

        <MapSection />
      </section>
    </>
  );
}
