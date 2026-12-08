import { Suspense } from "react";
import MemberList from "@/features/members/components/admin/members-table/member-list";
import MemberTableSkeleton from "@/features/members/components/admin/members-table/member-table-skeleton";

export default function Page() {
  return (
    <>
      <h1 className="text-4xl font-bold text-center pt-8">Socios</h1>
      <Suspense fallback={<MemberTableSkeleton />}>
        <MemberList />
      </Suspense>
    </>
  );
}
