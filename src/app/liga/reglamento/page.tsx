import ReactMarkdown from "react-markdown";
import { getLeagueRules } from "@/app/actions/document-actions";
import { getActiveSeason } from "@/features/league/service/season-service";
import { EmptyState } from "@/shared/components/empty-state";
import { Scale } from "lucide-react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ seasonId?: string }>;
}) {
  const { seasonId } = await getActiveSeason(searchParams);
  const result = await getLeagueRules(seasonId);

  return (
    <>
      <h1 className="text-4xl font-bold text-center py-8 px-8">
        Normativa de la Liga
      </h1>
      <div className="max-w-4xl mx-auto pb-8 px-4">
        {!result.success || !result.content.trim() ? (
          <EmptyState icon={Scale} title="Sin reglamento" />
        ) : (
          <section className="content-section typeset typeset-docs">
            <ReactMarkdown>{result.content}</ReactMarkdown>
          </section>
        )}
      </div>
    </>
  );
}
