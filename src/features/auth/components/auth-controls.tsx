import { AvatarMenu } from "./avatar-menu";
import AuthLinks from "./auth-links";
import { authServerService } from "@/features/auth/service/auth-server-service";

export async function AuthControls({ compact = false }: { compact?: boolean }) {
  const user = await authServerService.getCurrentUser();

  return user ? <AvatarMenu user={user} /> : <AuthLinks compact={compact} />;
}
