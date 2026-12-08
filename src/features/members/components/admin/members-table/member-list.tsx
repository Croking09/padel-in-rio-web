import { getAllMembers } from "@/app/actions/member-actions";
import MembersTable from "./members-table";

export default async function MemberList() {
  const members = await getAllMembers();

  return (
    <div className="px-4">
      <MembersTable className="container mx-auto px-4 my-8" members={members} />
    </div>
  );
}
