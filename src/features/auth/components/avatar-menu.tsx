"use client";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { authClientService } from "@/features/auth/service/auth-client-service";
import Image from "next/image";
import Link from "next/link";
import { Settings } from "lucide-react";
import { appRoutes } from "@/lib/app-routes";
import type { ReactElement } from "react";
import { toast } from "sonner";

type AvatarMenuProps = {
  admin: boolean;
  email?: string;
  photoUrl?: string;
  fallbackUrl: string;
};

export function AvatarMenu({
  admin,
  email,
  photoUrl,
  fallbackUrl,
}: AvatarMenuProps): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Menú de usuario"
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <Avatar>
              {photoUrl && (
                <AvatarImage
                  src={photoUrl}
                  referrerPolicy="no-referrer"
                  alt=""
                />
              )}
              <AvatarFallback className="overflow-hidden">
                <Image
                  src={fallbackUrl}
                  width={32}
                  height={32}
                  alt=""
                  unoptimized
                />
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent className="w-fit max-w-(--available-width)">
        <DropdownMenuGroup>
          <DropdownMenuItem className="min-w-0 wrap-anywhere whitespace-normal">
            {email}
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {admin && (
          <>
            <DropdownMenuItem render={<Link href={appRoutes.ADMIN_CONFIG} />}>
              <Settings /> Configuración
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={async (): Promise<void> => {
              try {
                await authClientService.logout();
              } catch {
                toast.error("Ha ocurrido un error al cerrar sesión.");
              }
            }}
          >
            Cerrar Sesión
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
