"use client";

import { Badge } from "@/shared/components/ui/badge";
import { appRoutes } from "@/lib/app-routes";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  Upload,
  Calendar,
  CalendarCheck,
  Tags,
  Clock,
  Plus,
  X,
} from "lucide-react";

import { PendingButton } from "@/shared/components/pending-button";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import DatePicker from "@/shared/components/ui/date-picker";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/shared/components/ui/field";
import { createTournament } from "@/app/actions/tournament-actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function CreateTournamentForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [inscriptionEndDate, setInscriptionEndDate] = useState<Date>();

  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      setCategories([...categories, newCategory.trim()]);
      setNewCategory("");
    }
  };

  const handleRemoveCategory = (index: number) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setName("");
    setDescription("");

    setStartDate(undefined);
    setEndDate(undefined);
    setInscriptionEndDate(undefined);

    setCategories([]);
    setNewCategory("");

    setImageFile(null);
  };

  // 1MB body size limit for Server Actions. Upload image directly to storage from client.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Quick validation, server side action revalidates.
    if (inscriptionEndDate && startDate && inscriptionEndDate >= startDate) {
      toast.error(
        "El cierre de inscripciones debe ser anterior al inicio del torneo.",
      );

      return;
    }

    if (startDate && endDate && startDate >= endDate) {
      toast.error("La fecha de inicio debe ser anterior a la fecha de fin.");

      return;
    }

    setIsSubmitting(true);

    try {
      let imgPath: string | null = null;

      if (imageFile && imageFile.size > 0) {
        const supabase = createSupabaseBrowserClient();
        const fileExt = imageFile.name.split(".").pop();
        const uploadFileName = `${crypto.randomUUID()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("torneos")
          .upload(uploadFileName, imageFile, { upsert: true });

        if (uploadError) {
          toast.error("No se pudo subir la imagen. Intenta de nuevo.");

          return;
        }

        imgPath = uploadFileName;
      }

      const response = await createTournament({
        name,
        description: description || null,
        start_date: startDate ? format(startDate, "yyyy-MM-dd") : "",
        end_date: endDate ? format(endDate, "yyyy-MM-dd") : "",
        inscription_end_date: inscriptionEndDate
          ? format(inscriptionEndDate, "yyyy-MM-dd")
          : "",
        categories: categories.length > 0 ? categories : null,
        img_path: imgPath,
      });

      if (!response.success) {
        toast.error(response.error);

        return;
      }

      toast.success("Torneo creado correctamente");
      resetForm();
      router.push(appRoutes.TOURNAMENTS);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 mb-8 items-center content-section max-w-2xl mx-auto w-full"
    >
      <FieldGroup className="w-full">
        <div className="grid grid-cols-1 gap-4 @lg/field-group:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name">
              Nombre <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ej: Torneo de Primavera"
              required
              disabled={isSubmitting}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="image" className="flex items-center gap-1">
              <Upload className="w-4 h-4" />
              Cartel
            </FieldLabel>

            <Input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              disabled={isSubmitting}
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setImageFile(file);
              }}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="description">Descripción</FieldLabel>
          <Textarea
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detalles sobre el torneo..."
            disabled={isSubmitting}
          />
        </Field>

        <Field>
          <FieldLabel
            htmlFor="new-category"
            className="flex items-center gap-2"
          >
            <Tags className="w-4 h-4" />
            Categorías
          </FieldLabel>

          <div className="flex gap-2">
            <Input
              id="new-category"
              name="new-category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Nueva categoría (ej: 1ª Masculina)"
              disabled={isSubmitting}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddCategory();
                }
              }}
            />

            <Button
              type="button"
              variant="secondary"
              onClick={handleAddCategory}
              disabled={isSubmitting}
            >
              <Plus aria-hidden="true" data-icon="inline-start" />
              Añadir
            </Button>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="h-auto max-w-full gap-1 pr-1"
                >
                  <span className="truncate">{cat}</span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={"Eliminar categoría " + cat}
                    data-testid={`remove-category-${index}`}
                    type="button"
                    onClick={() => handleRemoveCategory(index)}
                    disabled={isSubmitting}
                  >
                    <X />
                  </Button>
                </Badge>
              ))}
            </div>
          )}
        </Field>

        <div className="grid grid-cols-1 gap-4 @lg/field-group:grid-cols-2">
          <Field>
            <DatePicker
              label="Fecha de inicio"
              value={startDate}
              onChange={setStartDate}
              required
              icon={<Calendar className="w-4 h-4" />}
            />
          </Field>

          <Field>
            <DatePicker
              label="Fecha de fin"
              value={endDate}
              onChange={setEndDate}
              required
              icon={<CalendarCheck className="w-4 h-4" />}
            />
          </Field>
        </div>

        <Field>
          <DatePicker
            label="Cierre de inscripciones"
            value={inscriptionEndDate}
            onChange={setInscriptionEndDate}
            required
            icon={<Clock className="w-4 h-4" />}
          />
          {inscriptionEndDate &&
            startDate &&
            inscriptionEndDate >= startDate && (
              <FieldError>
                El cierre de inscripciones debe ser anterior al inicio del
                torneo.
              </FieldError>
            )}
        </Field>

        <PendingButton
          type="submit"
          className="w-full"
          pending={isSubmitting}
          pendingLabel="Creando…"
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          Crear torneo
        </PendingButton>
      </FieldGroup>
    </form>
  );
}
