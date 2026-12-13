"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { AuthChangeEvent } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

const refreshEvents: readonly AuthChangeEvent[] = [
  "SIGNED_IN",
  "SIGNED_OUT",
  "USER_UPDATED",
];

export default function AuthListener() {
  const router = useRouter();
  const lastUserId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUserId = session?.user?.id ?? null;
      const previousUserId = lastUserId.current;
      lastUserId.current = currentUserId;

      // Refreshing on mount turns a 404 response into a full reload loop.
      if (previousUserId === undefined || previousUserId === currentUserId)
        return;

      if (refreshEvents.includes(event)) {
        router.refresh();
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return null;
}
