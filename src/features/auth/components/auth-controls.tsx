import { AvatarMenu } from "./avatar-menu";
import { isAdmin } from "@/lib/auth/permissions";
import AuthLinks from "./auth-links";
import { authServerService } from "@/features/auth/service/auth-server-service";
import { getAccountAvatar } from "@/features/auth/service/account-avatar";
import type { ReactElement } from "react";

export async function AuthControls({
  compact = false,
}: {
  compact?: boolean;
}): Promise<ReactElement> {
  const user = await authServerService.getCurrentUser();

  if (!user) return <AuthLinks compact={compact} />;

  return (
    <AvatarMenu
      admin={isAdmin(user)}
      email={user.email}
      {...getAccountAvatar(user)}
    />
  );
}
