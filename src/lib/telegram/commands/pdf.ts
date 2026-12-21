import { getMonthsBySeason } from "@/app/actions/month-actions";
import { getAllSeasons } from "@/app/actions/season-actions";
import { resolveActiveMonth } from "@/features/league/utils/month";
import { resolveSeasonId } from "@/features/league/utils/season";
import { generateMatchesPdf } from "@/features/league/pdf/generate-pdf";
import { requireAdmin, sendDocument, sendMessage } from "@/lib/telegram/utils";

export async function pdfCommand(chatId: number) {
  if (!(await requireAdmin(chatId))) {
    return;
  }

  const seasons = await getAllSeasons();
  const seasonId = resolveSeasonId([], seasons);
  const months = await getMonthsBySeason(seasonId);

  const { currentMonthId } = resolveActiveMonth(months, {});

  if (!currentMonthId) {
    await sendMessage(chatId, "Todavía no se han confirmado los partidos.");

    return;
  }

  const pdfBuffer = await generateMatchesPdf(currentMonthId);

  await sendDocument(
    chatId,
    pdfBuffer,
    `partidos_${String(currentMonthId)}.pdf`,
  );
}
