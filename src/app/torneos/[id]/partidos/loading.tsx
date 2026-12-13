import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col items-center px-4 py-8 md:grid md:grid-cols-3 md:px-8 lg:px-24">
        <div />
        <Skeleton className="mx-auto mb-4 h-10 w-full max-w-64 md:mb-0" />
        <div />
      </div>

      <div className="mx-auto w-full px-4 pb-8 md:px-8 lg:px-24">
        <div className="flex gap-4 pb-4">
          {[1, 2, 3].map((tab) => (
            <Skeleton key={tab} className="h-9 w-24" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="h-full gap-0">
              <CardHeader className="flex items-center justify-between gap-4 border-b">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </CardHeader>

              <CardContent className="flex justify-between pt-4">
                <div className="min-w-0 flex-1 pr-4 space-y-4">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-4/5" />
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Skeleton className="h-5 w-4" />
                    <Skeleton className="h-5 w-4" />
                  </div>
                  <div className="flex gap-4">
                    <Skeleton className="h-5 w-4" />
                    <Skeleton className="h-5 w-4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
