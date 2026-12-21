import "server-only";

import { cache } from "react";
import { io } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const authServerService = {
  getCurrentUser: cache(async () => {
    // Supabase Auth reads the clock when checking session expiry.
    await io();
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;

    return user;
  }),
};
