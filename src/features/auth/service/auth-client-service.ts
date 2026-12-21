import { appRoutes } from "@/lib/app-routes";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export const authClientService = {
  async logout(): Promise<void> {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) throw error;
  },

  async loginWithEmail(email: string, password: string): Promise<void> {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  },

  async loginWithGoogle(redirectTo: string): Promise<void> {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}${appRoutes.AUTH_CALLBACK}?redirectTo=${encodeURIComponent(
          redirectTo,
        )}`,
      },
    });
    if (error) throw error;
  },

  async signUpWithEmail(email: string, password: string): Promise<boolean> {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}${appRoutes.HOME}`,
      },
    });
    if (error) throw error;

    return !!data.session;
  },

  async resendSignup(email: string): Promise<void> {
    const { error } = await createSupabaseBrowserClient().auth.resend({
      type: "signup",
      email,
    });
    if (error) throw error;
  },

  async verifySignup(email: string, token: string): Promise<void> {
    const { data, error } = await createSupabaseBrowserClient().auth.verifyOtp({
      type: "email",
      email,
      token,
    });
    if (error) throw error;
    if (!data.session) throw new Error("Missing session");
  },

  async resetPassword(email: string): Promise<void> {
    const { error } =
      await createSupabaseBrowserClient().auth.resetPasswordForEmail(email);
    if (error && error.code !== "user_not_found") throw error;
  },
};
