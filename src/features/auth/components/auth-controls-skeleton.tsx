import { Skeleton } from "@/shared/components/ui/skeleton";

export default function AuthControlsSkeleton({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="flex max-w-full gap-2">
      <Skeleton className="h-9 w-32 max-w-full rounded-md" />
      {!compact && <Skeleton className="h-9 w-24 rounded-md" />}
    </div>
  );
}
