import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isPgError } from "@/lib/errors";
import type {
  CreateMemberInput,
  MemberUpdate,
} from "@/features/members/types/member";

export const memberService = {
  async getCount(onlyActive?: boolean) {
    const supabase = createSupabaseAdminClient();

    let query = supabase
      .from("members")
      .select("*", { count: "exact", head: true });

    if (onlyActive !== undefined) {
      query = query.eq("is_active", onlyActive);
    }

    const { count, error } = await query;
    if (error) throw error;
    return count;
  },

  async getAll(onlyActive?: boolean) {
    const supabase = createSupabaseAdminClient();
    let query = supabase
      .from("members")
      .select("*")
      .order("full_name", { ascending: true });

    if (onlyActive !== undefined) {
      query = query.eq("is_active", onlyActive);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async toggleActive(id: number, active: boolean) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("members")
        .update({ is_active: active })
        .eq("id", id);

      if (error) throw error;
      return { success: true as const };
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a cambiar el estado del socio.",
        };
      }
      return {
        success: false as const,
        error: "Hubo un error al cambiar el estado del socio.",
      };
    }
  },

  async update(id: number, data: MemberUpdate) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("members")
        .update(data)
        .eq("id", id);
      if (error) throw error;
      return { success: true as const };
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a cambiar el socio.",
        };
      }
      return {
        success: false as const,
        error: "Hubo un error al cambiar el socio.",
      };
    }
  },

  async create(data: CreateMemberInput) {
    try {
      if (!data.full_name) {
        return { success: false as const, error: "El nombre es obligatorio." };
      }

      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.from("members").insert({
        full_name: data.full_name,
        nickname: data.nickname,
        is_active: true,
      });
      if (error) throw error;
      return { success: true as const };
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a crear un socio.",
        };
      }
      return {
        success: false as const,
        error: "Hubo un error al crear el socio.",
      };
    }
  },
};
