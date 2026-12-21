import { appRoutes } from "@/lib/app-routes";
import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
import {
  isAdminPath,
  isBypassPath,
  isProtectedPath,
} from "./lib/auth/route-rules";
import { isAdmin } from "./lib/auth/permissions";
import { findMaintenanceRoute } from "@/features/maintenance/routes";

export async function proxy(request: NextRequest) {
  let pathname: string;

  try {
    pathname = decodeURIComponent(request.nextUrl.pathname);
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const { supabaseResponse, user, supabase } = await updateSession(request);

  if (
    (isBypassPath(pathname) && !pathname.endsWith(".pdf")) ||
    pathname === appRoutes.MAINTENANCE ||
    [
      appRoutes.AUTH_LOGIN,
      appRoutes.AUTH_CALLBACK,
      appRoutes.AUTH_ERROR,
      "/auth/confirm",
    ].includes(pathname)
  ) {
    return supabaseResponse;
  }

  if (isAdminPath(pathname)) {
    if (!isAdmin(user)) {
      const url = request.nextUrl.clone();
      url.pathname = appRoutes.HOME;

      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  }

  if (!isAdmin(user)) {
    const { data, error } = await supabase
      .from("maintenance_routes")
      .select("*")
      .eq("enabled", true);
    if (error) console.error("Maintenance lookup failed", error.code);

    const rule = findMaintenanceRoute(data ?? [], pathname);
    if (rule || error) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new NextResponse(
          "Servicio temporalmente no disponible por mantenimiento.",
          {
            status: 503,
            headers: { "Cache-Control": "private, no-store" },
          },
        );
      }

      const target = new URL(appRoutes.MAINTENANCE, request.url);
      const headers = new Headers(request.headers);
      headers.set(
        "x-maintenance-message",
        encodeURIComponent(rule?.message ?? ""),
      );
      headers.set(
        "x-maintenance-home",
        data && !findMaintenanceRoute(data, "/") ? "yes" : "no",
      );
      const response = NextResponse.rewrite(target, {
        request: { headers },
      });
      response.headers.set("Cache-Control", "private, no-store");
      response.headers.set("X-Robots-Tag", "noindex");

      for (const cookie of supabaseResponse.cookies.getAll())
        response.cookies.set(cookie);

      return response;
    }
  }

  if (isProtectedPath(pathname) && !user) {
    const url = request.nextUrl.clone();
    url.pathname = appRoutes.AUTH_LOGIN;
    url.searchParams.set("redirectTo", pathname);

    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|telegram|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
