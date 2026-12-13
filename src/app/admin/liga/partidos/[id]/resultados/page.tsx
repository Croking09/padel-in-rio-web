import { notFound } from "next/navigation";
import { getMatchParticipants } from "@/app/actions/match-actions";
import { getMembers } from "@/app/actions/member-actions";
import ResultsForm from "@/features/league/components/admin/resultados/results-form";
import type { Player } from "@/features/members/types/member";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id < 1) notFound();

  const [playersParticipation, members] = await Promise.all([
    getMatchParticipants(id),
    getMembers(),
  ]);
  const players: Player[] = playersParticipation.map((playerParticipation) => ({
    id: playerParticipation.player.id,
    full_name: playerParticipation.player.full_name,
    nickname: playerParticipation.player.nickname,
  }));

  return (
    <>
      <h1 className="text-4xl font-bold text-center py-8 px-8 lg:px-0">
        Registrar resultados
      </h1>
      <ResultsForm matchId={id} players={players} members={members} />
    </>
  );
}
