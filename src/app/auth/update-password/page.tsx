import { Suspense, type ReactElement } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { appRoutes } from "@/lib/app-routes";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getRecoverySession } from "@/features/auth/service/password-recovery";
import { UpdatePasswordForm } from "@/features/auth/components/update-password-form";
import { Skeleton } from "@/shared/components/ui/skeleton";

async function RecoveryForm(): Promise<ReactElement> {
  await io();
  const sessionId: string | null = await getRecoverySession(
    await createSupabaseServerClient(),
  );
  if (!sessionId) redirect(appRoutes.AUTH_FORGOT_PASSWORD + "?expired=1");

  return <UpdatePasswordForm sessionId={sessionId} />;
}

export default function Page(): ReactElement {
  return (
    <div className="page-gutters flex w-full min-h-[80dvh] items-center justify-center py-8">
      <div className="w-full max-w-sm">
        <Suspense fallback={<Skeleton className="h-80 w-full" />}>
          <RecoveryForm />
        </Suspense>
      </div>
    </div>
  );
}
