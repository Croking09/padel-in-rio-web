import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col items-center page-gutters py-8 md:grid md:grid-cols-[1fr_2fr_1fr]">
        <div className="hidden md:block" />
        <Skeleton className="mx-auto mb-4 h-10 w-full max-w-64 md:mb-0" />
        <div className="hidden md:block" />
      </div>

      <div className="mx-auto w-full page-gutters pb-8">
        <div className="flex gap-4 pb-4">
          {[1, 2, 3].map((tab) => (
            <Skeleton
              key={tab}
              className="h-compact pointer-coarse:h-comfortable w-24"
            />
          ))}
        </div>
        <div className="competition-grid gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="h-full gap-0">
              <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </CardHeader>

              <CardContent className="@container min-w-0 space-y-4 pt-4">
                {[1, 2].map((team) => (
                  <div
                    key={team}
                    className="flex flex-col gap-2 @xs:flex-row @xs:justify-between"
                  >
                    <Skeleton className="h-6 w-3/4" />
                    <div className="flex shrink-0 gap-1">
                      <Skeleton className="h-6 w-7" />
                      <Skeleton className="h-6 w-7" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
