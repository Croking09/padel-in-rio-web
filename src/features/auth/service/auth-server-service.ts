import "server-only";

import { io } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const authServerService = {
  async getCurrentUser() {
    // Supabase Auth reads the clock when checking session expiry.
    await io();
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;
    return user;
  },
};
