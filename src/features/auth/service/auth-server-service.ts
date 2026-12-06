import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export const authServerService = {
  async getCurrentUser() {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;
    return user;
  },
};
