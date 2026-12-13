"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { text } from "@/lib/admin-format";
import { refreshWebsite } from "@/lib/revalidate";

function instagramUrl(raw: string): string | null {
  const v = raw.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  return `https://www.instagram.com/${v.replace(/^@/, "")}/`;
}

export async function saveSalon(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const name = text(form, "name");
  const phone = text(form, "phone");
  if (!name || !phone) redirect("/admin/salon?error=required");

  const { error } = await supabase
    .from("salons")
    .update({
      name,
      phone,
      whatsapp: text(form, "whatsapp") || phone,
      email: text(form, "email"),
      street: text(form, "street"),
      postcode: text(form, "postcode"),
      city: text(form, "city"),
      instagram: instagramUrl(text(form, "instagram")),
    })
    .eq("id", salon.id);
  if (error) redirect("/admin/salon?error=save");

  refreshWebsite();
  redirect("/admin/salon?saved=1");
}
