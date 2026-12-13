import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AdminSalon = { id: string; slug: string; name: string };

/**
 * For admin pages and actions: the signed-in user and the salon they manage.
 * Sends signed-out users to the login page, and users without a salon to a notice.
 */
export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: membership } = await supabase
    .from("salon_members")
    .select("role, salons(id, slug, name)")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  const salon = membership?.salons as unknown as AdminSalon | null;
  if (!salon) redirect("/admin/login?error=no-salon");

  return { supabase, user, salon, role: membership!.role as "owner" | "staff" };
}
