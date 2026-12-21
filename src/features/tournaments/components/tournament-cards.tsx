import { getTournaments } from "@/app/actions/tournament-actions";
import TournamentList from "@/features/tournaments/components/tournament-list";
import type { TournamentViewer } from "@/features/tournaments/types/tournament";

export default async function TournamentCards({
  viewer,
}: {
  viewer: Promise<TournamentViewer>;
}) {
  const tournaments = await getTournaments();

  return <TournamentList tournaments={tournaments} viewer={viewer} />;
}
