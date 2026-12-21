import { getRedirectPath } from "@/lib/auth/redirect-path";
import { appRoutes } from "@/lib/app-routes";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = getRedirectPath(searchParams.get("redirectTo"));

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  return NextResponse.redirect(
    `${origin}${appRoutes.AUTH_LOGIN}?error=oauth&redirectTo=${encodeURIComponent(redirectTo)}`,
  );
}
