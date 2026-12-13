"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useOptimistic, useTransition } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import type { MonthRow } from "@/features/league/types/month";
import { capitalize } from "@/lib/utils";

export default function MonthSelector({
  months,
  currentMonthId,
}: {
  months: MonthRow[];
  currentMonthId?: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedMonth, setSelectedMonth] = useOptimistic(
    currentMonthId ? String(currentMonthId) : null,
  );
  const [isPending, startTransition] = useTransition();

  const items = months.map((m) => ({
    value: String(m.id),
    label: `${capitalize(format(new Date(2000, m.month - 1), "LLLL", { locale: es }))} - ${m.year}`,
  }));

  const handleChange = (value: string | null) => {
    if (!value || value === selectedMonth) return;

    const params = new URLSearchParams(searchParams);
    params.set("monthId", value);

    startTransition(() => {
      setSelectedMonth(value);
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <Select items={items} value={selectedMonth} onValueChange={handleChange}>
      <SelectTrigger
        aria-label="Month"
        aria-busy={isPending}
        disabled={isPending}
      >
        <SelectValue placeholder="Selecciona un mes" />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
