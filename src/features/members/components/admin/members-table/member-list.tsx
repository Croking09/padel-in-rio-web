import { getMembers } from "@/app/actions/member-actions";
import MembersTable from "./members-table";

export default async function MemberList() {
  const members = await getMembers("all");

  return <MembersTable className="px-4" members={members} />;
}
