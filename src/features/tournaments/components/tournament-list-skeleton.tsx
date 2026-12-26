import { Skeleton } from "@/shared/components/ui/skeleton";

export default function TournamentListSkeleton() {
  return (
    <>
      <ul
        aria-busy="true"
        className="page-gutters grid grid-cols-1 gap-6 py-8 md:grid-cols-2 md:gap-8"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <li
            key={index}
            className="bg-card grid min-w-0 grid-cols-1 content-start overflow-hidden rounded-xl border xl:grid-cols-[2fr_3fr]"
          >
            <Skeleton className="w-full aspect-[3/4] self-start" />

            <div className="flex min-w-0 flex-col p-4 sm:p-5 wrap-anywhere">
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-5 w-2/5" />

              <div className="space-y-2 py-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-4/5" />
              </div>

              <div className="flex w-full max-w-50 flex-col gap-2">
                <Skeleton className="h-compact pointer-coarse:h-comfortable w-full" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
