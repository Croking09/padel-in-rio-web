"use client";

import * as React from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Calendar } from "@/shared/components/ui/calendar";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";

type Props = {
  label: string;
  value?: Date;
  onChange: (value?: Date) => void;
  required?: boolean;
  icon?: React.ReactNode;
  withTime?: boolean;
};

export default function DatePicker({
  label,
  value,
  onChange,
  required = false,
  icon,
  withTime = false,
}: Props) {
  const dateText: string = value
    ? format(value, "dd/MM/yyyy", { locale: es })
    : "Selecciona una fecha";

  const handleDateSelect = (selected: Date | undefined) => {
    if (!selected) {
      onChange(undefined);
      return;
    }

    const newDate = new Date(selected);

    if (value) {
      newDate.setHours(
        value.getHours(),
        value.getMinutes(),
        value.getSeconds(),
        0,
      );
    } else {
      newDate.setHours(0, 0, 0, 0);
    }

    onChange(newDate);
  };

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const time = event.target.value;

    if (!time) {
      onChange(undefined);
      return;
    }

    const [hours, minutes] = time.split(":");

    const newDate = value ? new Date(value) : new Date();

    newDate.setHours(Number(hours), Number(minutes), 0, 0);

    if (isNaN(newDate.getTime())) {
      return;
    }

    onChange(newDate);
  };

  return (
    <div className="@container/date-picker grid min-w-0 grid-cols-1 gap-2">
      <Label className="flex items-center gap-2 font-bold">
        {icon}
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>

      <div className="flex min-w-0 flex-col gap-2 @xs/date-picker:flex-row">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="outline"
                aria-label={`${label}, ${dateText}`}
                data-empty={!value}
                className="min-w-0 justify-start text-left font-normal data-[empty=true]:text-muted-foreground @xs/date-picker:flex-1"
              />
            }
          >
            <CalendarIcon className="size-4" />

            <span className="truncate">{dateText}</span>
          </PopoverTrigger>

          <PopoverContent
            className="w-auto max-w-(--available-width) max-h-(--available-height) overflow-auto overscroll-contain p-0"
            align="start"
          >
            <Calendar
              mode="single"
              selected={value}
              onSelect={handleDateSelect}
              locale={es}
            />
          </PopoverContent>
        </Popover>

        {withTime && (
          <Input
            type="time"
            aria-label={`Hora de ${label}`}
            step="60"
            className="appearance-none bg-background @xs/date-picker:w-fit @xs/date-picker:shrink-0 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            value={value ? format(value, "HH:mm") : ""}
            onChange={handleTimeChange}
          />
        )}
      </div>
    </div>
  );
}
