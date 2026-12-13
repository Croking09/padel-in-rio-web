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
import type { ReactElement } from "react";
import { toast } from "sonner";

type AvatarMenuProps = {
  email?: string;
  photoUrl?: string;
  fallbackUrl: string;
};

export function AvatarMenu({
  email,
  photoUrl,
  fallbackUrl,
}: AvatarMenuProps): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Account menu"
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
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          <DropdownMenuItem>{email}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => {
              try {
                authClientService.logout();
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
