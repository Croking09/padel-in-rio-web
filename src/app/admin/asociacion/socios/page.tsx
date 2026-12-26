import { Suspense } from "react";
import MemberList from "@/features/members/components/admin/members-table/member-list";
import MemberTableSkeleton from "@/features/members/components/admin/members-table/member-table-skeleton";

export default function Page() {
  return (
    <div className="page-gutters flex min-w-0 flex-col gap-6 py-8">
      <h1 className="type-page-title text-center">Socios</h1>
      <Suspense fallback={<MemberTableSkeleton />}>
        <MemberList />
      </Suspense>
    </div>
  );
}
