"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { text } from "@/lib/admin-format";
import { PHOTO_BUCKET, PHOTO_SLOTS } from "@/lib/photo-slots";
import { refreshWebsite } from "@/lib/revalidate";

/** Called by the uploader after the file is in storage: records it in the photos table. */
export async function registerPhoto(input: { path: string; slot?: string; width?: number; height?: number }) {
  const { supabase, salon } = await requireAdmin();
  if (!input.path.startsWith(`${salon.id}/`) || input.path.includes("..")) {
    return { error: "Invalid file path." };
  }
  const slot = PHOTO_SLOTS.find((s) => s.id === input.slot);

  const { data: last } = await supabase
    .from("photos")
    .select("sort_order")
    .eq("salon_id", salon.id)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  // A slot that holds one photo: the new photo replaces the old one there.
  if (slot && !slot.multiple) {
    await supabase.from("photos").update({ slot: null }).eq("salon_id", salon.id).eq("slot", slot.id);
  }

  const { error } = await supabase.from("photos").insert({
    salon_id: salon.id,
    storage_path: input.path,
    slot: slot?.id ?? null,
    width: input.width ?? null,
    height: input.height ?? null,
    sort_order: (last?.sort_order ?? -1) + 1,
  });
  if (error) {
    await supabase.storage.from(PHOTO_BUCKET).remove([input.path]);
    return { error: "The photo was uploaded but couldn't be saved. Please try again." };
  }

  refreshWebsite();
  return { ok: true };
}

export async function savePhoto(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const id = text(form, "id");
  const slot = PHOTO_SLOTS.find((s) => s.id === text(form, "slot"));

  if (slot && !slot.multiple) {
    await supabase.from("photos").update({ slot: null }).eq("salon_id", salon.id).eq("slot", slot.id).neq("id", id);
  }

  const { error } = await supabase
    .from("photos")
    .update({ alt_nl: text(form, "alt_nl"), alt_en: text(form, "alt_en"), slot: slot?.id ?? null })
    .eq("id", id)
    .eq("salon_id", salon.id);
  if (error) redirect("/admin/photos?error=save");

  refreshWebsite();
  redirect("/admin/photos?saved=1");
}

export async function deletePhoto(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const { data: photo } = await supabase
    .from("photos")
    .select("id, storage_path")
    .eq("id", text(form, "id"))
    .eq("salon_id", salon.id)
    .maybeSingle();
  if (!photo) redirect("/admin/photos");

  const { error } = await supabase.from("photos").delete().eq("id", photo.id).eq("salon_id", salon.id);
  if (error) redirect("/admin/photos?error=save");
  await supabase.storage.from(PHOTO_BUCKET).remove([photo.storage_path]);

  refreshWebsite();
  redirect("/admin/photos?saved=1");
}
