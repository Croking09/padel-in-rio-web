import { appRoutes } from "@/lib/app-routes";
import { PasswordsDontMatchError } from "@/lib/auth/auth-flows-error";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export const authClientService = {
  async logout() {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async loginWithEmail(email: string, password: string) {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  },

  async loginWithGoogle(redirectTo: string) {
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

  async signUpWithEmail(
    email: string,
    password: string,
    repeatPassword: string,
  ) {
    if (password !== repeatPassword) {
      throw new PasswordsDontMatchError();
    }

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}${appRoutes.HOME}`,
      },
    });
    if (error) throw error;
  },

  async signUpWithGoogle() {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}${appRoutes.AUTH_CALLBACK}`,
      },
    });
    if (error) throw error;
  },

  async resetPassword(email: string) {
    const supabase = createSupabaseBrowserClient();
    // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${appRoutes.AUTH_UPDATE_PASSWORD}`,
    });
    if (error) throw error;
  },

  async updatePassword(newPassword: string) {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  },
};
