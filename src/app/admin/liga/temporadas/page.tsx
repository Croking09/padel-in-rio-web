import { getAllSeasonsWithMonths } from "@/app/actions/season-actions";
import CreateSeasonButton from "@/features/league/components/admin/temporadas/create-season-button";
import SeasonList from "@/features/league/components/admin/temporadas/season-list";

export default async function Page() {
  const seasons = await getAllSeasonsWithMonths();

  return (
    <>
      <div className="flex flex-col gap-4 md:grid md:grid-cols-[1fr_auto_1fr] items-center py-8 page-gutters">
        <h1 className="type-page-title text-center md:col-start-2">
          Temporadas
        </h1>

        <div className="justify-self-end">
          <CreateSeasonButton />
        </div>
      </div>

      <div className="page-gutters pb-8">
        <SeasonList seasons={seasons} />
      </div>
    </>
  );
}
