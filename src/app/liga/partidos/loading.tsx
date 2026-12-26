import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="page-gutters flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" />

        <h1 className="type-page-title text-center">Partidos de Liga</h1>

        <div className="min-w-0 max-w-full justify-self-end">
          <Skeleton className="h-compact pointer-coarse:h-comfortable w-36" />
        </div>
      </div>

      <div className="space-y-8 page-gutters pb-8">
        {Array.from({ length: 2 }).map((_, section) => (
          <div key={section} className="space-y-8">
            <div className="flex items-center gap-4">
              <Skeleton className="h-8 w-32 shrink-0" />
              <div className="w-full">
                <Separator />
              </div>
            </div>

            <div className="competition-grid gap-6">
              {Array.from({ length: 3 }).map((_, card) => (
                <Card
                  key={card}
                  className="flex flex-col overflow-hidden py-0 gap-0"
                >
                  <CardHeader className="px-4 py-2 border-b gap-0 [.border-b]:pb-2">
                    <Skeleton className="h-7 w-32" />
                  </CardHeader>

                  <CardContent className="p-4 space-y-4 last:pb-4">
                    {[1, 2].map((match) => (
                      <Card key={match} surface="inset" className="p-4 gap-4">
                        <div className="grid grid-cols-2 gap-4">
                          {[1, 2, 3, 4].map((player) => (
                            <Skeleton
                              key={player}
                              className="my-0.5 h-4 w-4/5 bg-background"
                            />
                          ))}
                        </div>
                        <Separator />
                        <Skeleton className="h-compact pointer-coarse:h-comfortable w-32 max-w-full bg-background" />
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
