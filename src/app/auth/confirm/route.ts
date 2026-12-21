import { appRoutes } from "@/lib/app-routes";
import { getRedirectPath } from "@/lib/auth/redirect-path";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest): Promise<never> {
  const params: URLSearchParams = request.nextUrl.searchParams;
  const token: string | null = params.get("token_hash");
  const type: string | null = params.get("type");
  if (type === "recovery")
    redirect(appRoutes.AUTH_FORGOT_PASSWORD + "?expired=1");
  if (
    token &&
    (type === "email" ||
      type === "signup" ||
      type === "magiclink" ||
      type === "invite" ||
      type === "email_change")
  ) {
    const client = await createSupabaseServerClient();
    const { error } = await client.auth.verifyOtp({ type, token_hash: token });
    if (!error) redirect(getRedirectPath(params.get("next")));
  }

  redirect(appRoutes.AUTH_ERROR);
}
