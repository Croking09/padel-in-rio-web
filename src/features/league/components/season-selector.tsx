"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { SeasonRow } from "@/features/league/types/season";
import { setActiveSeasonId } from "@/app/actions/season-actions";
import { toast } from "sonner";

export default function SeasonSelector({
  seasons,
  currentSeasonId,
}: {
  seasons: SeasonRow[];
  currentSeasonId: number;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const seasonIdFromUrl = searchParams.get("seasonId");
  const activeSeasonId =
    seasons.find((season) => season.id === Number(seasonIdFromUrl))?.id ??
    currentSeasonId;
  const [selectedSeasonId, setSelectedSeasonId] = useOptimistic(activeSeasonId);
  const [isPending, startTransition] = useTransition();

  if (seasons.length === 0) return null;

  const handleChange = (seasonId: number | null) => {
    if (seasonId === null || seasonId === selectedSeasonId) return;

    const params = new URLSearchParams(searchParams);
    params.set("seasonId", String(seasonId));
    params.delete("monthId");

    startTransition(async () => {
      setSelectedSeasonId(seasonId);
      router.push(`?${params.toString()}`, { scroll: false });

      try {
        await setActiveSeasonId(seasonId);
      } catch {
        toast.error("No se pudo guardar tu temporada preferida.");
      }
    });
  };

  return (
    <Select
      items={seasons.map((t) => ({
        label: `Temporada ${t.name}`,
        value: t.id,
      }))}
      value={selectedSeasonId}
      onValueChange={handleChange}
    >
      <SelectTrigger
        className="w-full sm:w-auto sm:max-w-64"
        aria-label="Temporada"
        aria-busy={isPending}
        disabled={isPending}
      >
        <SelectValue placeholder="Selecciona una temporada" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {seasons.map((t) => (
            <SelectItem key={t.id} value={t.id}>
              Temporada {t.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
