import "server-only";

import { Avatar, Style } from "@dicebear/core";
import gaze from "@dicebear/styles/gaze.json";
import type { User } from "@supabase/supabase-js";

const gazeStyle = new Style(gaze);

export function getAccountAvatar(user: User): {
  photoUrl?: string;
  fallbackUrl: string;
} {
  const photoUrl: unknown = user.user_metadata.avatar_url;
  const seed = user.email?.trim().toLowerCase() || user.id;

  return {
    photoUrl: typeof photoUrl === "string" ? photoUrl : undefined,
    fallbackUrl: new Avatar(gazeStyle, { seed }).toDataUri(),
  };
}
