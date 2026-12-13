import { Skeleton } from "@/shared/components/ui/skeleton";

export default function TournamentListSkeleton() {
  return (
    <>
      <ul className="grid grid-cols-1 gap-16 p-8 md:grid-cols-2 md:gap-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <li
            key={index}
            className="bg-card flex min-w-0 flex-col overflow-hidden rounded-xl border xl:flex-row"
          >
            <Skeleton className="w-full aspect-[3/4] xl:w-2/5 xl:self-start" />

            <div className="flex min-w-0 flex-1 flex-col p-5 wrap-anywhere">
              <Skeleton className="mb-3 h-8 w-3/5" />
              <Skeleton className="mb-2 h-4 w-2/5" />

              <div className="space-y-2 py-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-4/5" />
              </div>

              <div className="mt-4 flex w-full max-w-50 flex-col gap-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
