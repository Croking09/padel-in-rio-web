import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
async function downloadDocument(path: string): Promise<string> {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase.storage
    .from("documents")
    .download(path);
  if (error) throw error;
  return data.text();
}

export const documentService = {
  async getLeagueRules(seasonId: number) {
    try {
      return {
        success: true as const,
        content: await downloadDocument(
          `league_rules_${seasonId}.md`,
        ),
      };
    } catch {
      return { success: false as const };
    }
  },

  async getCookiePolicy() {
    return downloadDocument("cookie_policy.md");
  },
};
