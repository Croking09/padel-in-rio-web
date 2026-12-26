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
    <div className="page-gutters">
      <h1 className="type-page-title text-center py-8">Normativa de la Liga</h1>
      <div className="max-w-4xl mx-auto pb-8">
        {!result.success || !result.content.trim() ? (
          <EmptyState icon={Scale} title="Sin reglamento" />
        ) : (
          <section className="content-section typeset typeset-docs wrap-anywhere">
            <ReactMarkdown>{result.content}</ReactMarkdown>
          </section>
        )}
      </div>
    </div>
  );
}
