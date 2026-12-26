import Link from "next/link";
import { Plus } from "lucide-react";
import { appRoutes } from "@/lib/app-routes";
import type { TournamentViewer } from "@/features/tournaments/types/tournament";
import { buttonVariants } from "@/shared/components/ui/button";

export default async function CreateTournamentLink({
  viewer,
}: {
  viewer: Promise<TournamentViewer>;
}) {
  const { showAdminControls } = await viewer;
  if (!showAdminControls) return null;

  return (
    <Link
      href={appRoutes.ADMIN_CREATE_TOURNAMENT}
      className={buttonVariants({
        variant: "default",
        size: "default",
        className: "md:justify-self-end",
      })}
    >
      <Plus aria-hidden="true" data-icon="inline-start" />
      Crear torneo
    </Link>
  );
}
