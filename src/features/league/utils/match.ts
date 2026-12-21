import type { CategoryRow } from "@/features/league/types/category";
import type { GeneratedMatch } from "@/features/league/types/match";
import type { Player } from "@/features/members/types/member";

export function getMatchSetCombos(players: Player[]) {
  if (players.length !== 4) return [];

  const [player1, player2, player3, player4] = players;

  return [
    [player1, player2, player3, player4],
    [player1, player3, player2, player4],
    [player1, player4, player2, player3],
  ];
}

export function generateCategoryMatches(
  category: CategoryRow,
  players: Player[],
): GeneratedMatch[] {
  const matchSize = 4;
  if (players.length % matchSize !== 0) {
    throw new Error("El número de jugadores debe ser múltiplo de cuatro.");
  }

  const shuffled = [...players];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const matchCount = shuffled.length / matchSize;
  const firstDay = Array.from({ length: matchCount }, (_, index) => ({
    category,
    matchday: 1,
    players: shuffled.slice(index * matchSize, (index + 1) * matchSize),
  }));

  // Spread each group across as many different matches as possible.
  const secondDay = firstDay.map((match, index) => ({
    category,
    matchday: 2,
    players: match.players.map((_, slot) => {
      const source = (index + slot) % matchCount;

      return firstDay[source].players[slot];
    }),
  }));

  return [...firstDay, ...secondDay];
}
