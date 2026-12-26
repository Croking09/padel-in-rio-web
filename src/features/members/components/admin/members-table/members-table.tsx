"use client";

import { EmptyState } from "@/shared/components/empty-state";
import { Users } from "lucide-react";
import DataTable from "@/shared/components/ui/data-table";
import CreateMember from "@/features/members/components/admin/create-member";
import type { MemberRow } from "@/features/members/types/member";
import { columns } from "@/features/members/components/admin/members-table/columns";

export default function MembersTable({
  className,
  members,
}: {
  className: string;
  members: MemberRow[];
}) {
  return (
    <DataTable
      className={className}
      columns={columns}
      data={members}
      emptyState={
        <EmptyState
          variant="compact"
          icon={Users}
          title="Todavía no hay socios"
        />
      }
      searchPlaceholder="Buscar socio..."
      globalFilterFn={(member: MemberRow, search) => {
        const fullName = member.full_name?.toLowerCase() ?? "";
        const nickname = member.nickname?.toLowerCase() ?? "";

        return fullName.includes(search) || nickname.includes(search);
      }}
      toolbarActions={<CreateMember />}
    />
  );
}
