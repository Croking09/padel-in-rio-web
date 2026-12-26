import PlayerRow from "./player-row";
import { PlayerClassification } from "@/features/league/types/classification";
import { StandingsTable } from "@/features/league/components/standings-table";

type Props = {
  data: PlayerClassification[];
};

export default function GeneralClassificationTable({ data }: Props) {
  return (
    <div className="bg-card rounded-xl overflow-hidden border w-full min-w-0 max-w-3xl">
      <StandingsTable>
        {data.map((player, i) => (
          <PlayerRow
            key={player.player_id}
            player={player}
            index={i}
            zebra={i % 2 === 0}
          />
        ))}
      </StandingsTable>
    </div>
  );
}
