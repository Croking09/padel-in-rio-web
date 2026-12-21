import "server-only";

import { renderToBuffer } from "@react-pdf/renderer";
import { MatchesPdf } from "./matches-pdf";
import { getCachedMatchesByMonth } from "../service/match-service";
import type { Match } from "../types/match";

export async function generateMatchesPdf(monthId: number): Promise<Buffer> {
  const matches: Match[] = await getCachedMatchesByMonth(monthId);

  return renderToBuffer(<MatchesPdf matches={matches} />);
}
