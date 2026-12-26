import type { CategoryMatches } from "@/features/league/types/match";
import CategoryCard from "./category-card";

export default function MatchdayCategories({
  day,
  categories,
}: {
  day: number;
  categories: CategoryMatches[];
}) {
  return (
    <section className="@container/preview space-y-4">
      <h2 className="type-section-title">Jornada {day}</h2>

      <div className="grid grid-cols-1 gap-4 @min-[41rem]/preview:grid-cols-2 @min-[62rem]/preview:grid-cols-3">
        {categories.map(({ category, matches }) => (
          <CategoryCard
            key={category.id}
            category={category}
            matches={matches}
          />
        ))}
      </div>
    </section>
  );
}
