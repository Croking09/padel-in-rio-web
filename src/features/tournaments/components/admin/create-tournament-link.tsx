import Link from "next/link";
import { PlusIcon } from "lucide-react";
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
      <PlusIcon className="h-4 w-4" />
      Crear torneo
    </Link>
  );
}
