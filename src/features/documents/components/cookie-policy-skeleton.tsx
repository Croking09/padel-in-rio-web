import { Skeleton } from "@/shared/components/ui/skeleton";

export default function CookiePolicySkeleton() {
  return (
    <div className="content-section mx-auto my-8 max-w-4xl space-y-12">
      {Array.from({ length: 5 }).map((_, i) => (
        <section key={i} className="space-y-4">
          <Skeleton className="h-8 w-full max-w-64" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[96%]" />
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[75%]" />
          </div>
        </section>
      ))}
    </div>
  );
}
