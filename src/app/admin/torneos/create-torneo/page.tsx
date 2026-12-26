import CreateTorneoForm from "@/features/tournaments/components/admin/create-torneo-form";

export default function Page() {
  return (
    <div className="page-gutters">
      <div className="flex flex-col text-center my-8 gap-2">
        <h1 className="type-page-title">Crear torneo</h1>
        <p className="text-muted-foreground">Introduce los datos del torneo</p>
      </div>
      <CreateTorneoForm />
    </div>
  );
}
