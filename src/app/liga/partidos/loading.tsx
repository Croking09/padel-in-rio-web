import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-3 items-center py-8 md:px-8 lg:px-24">
        <div />

        <h1 className="text-4xl font-bold text-center pb-4 md:pb-0">
          Partidos de Liga
        </h1>

        <div className="justify-self-end">
          <Skeleton className="h-9 w-36" />
        </div>
      </div>

      <div className="space-y-8 px-4 md:px-8 lg:px-24 pb-8">
        {Array.from({ length: 2 }).map((_, section) => (
          <div key={section} className="space-y-8">
            <div className="flex items-center gap-4">
              <Skeleton className="h-8 w-32 shrink-0" />
              <div className="w-full">
                <Separator />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                        <Skeleton className="h-9 w-32 max-w-full bg-background" />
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
