"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { AUDIENCES, parseMinutes, parsePriceToCents, text } from "@/lib/admin-format";
import { refreshWebsite } from "@/lib/revalidate";

function back(audience: string, query = ""): never {
  redirect(`/admin/services?for=${encodeURIComponent(audience)}${query}`);
}

function audienceOf(form: FormData) {
  const a = text(form, "audience");
  return AUDIENCES.some((x) => x.id === a) || a === "cards" ? a : "women";
}

function done() {
  // Prices appear on several public pages; refresh them all.
  refreshWebsite();
}

function itemFields(form: FormData) {
  const price = parsePriceToCents(form.get("price"));
  return {
    price,
    values: {
      name_nl: text(form, "name_nl"),
      name_en: text(form, "name_en") || text(form, "name_nl"),
      description_nl: text(form, "description_nl"),
      description_en: text(form, "description_en"),
      service_id: text(form, "service_id") || null,
      price_cents: price ?? 0,
      duration_minutes: parseMinutes(form.get("duration")),
      is_from_price: form.get("is_from_price") === "on",
      is_bookable: form.get("is_bookable") === "on",
      is_active: form.get("is_active") === "on",
    },
  };
}

export async function saveItem(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const { price, values } = itemFields(form);
  if (!values.name_nl) back(audience, "&error=name");
  if (price === null) back(audience, "&error=price");

  const { error } = await supabase
    .from("price_items")
    .update(values)
    .eq("id", text(form, "id"))
    .eq("salon_id", salon.id);
  if (error) back(audience, "&error=save");

  done();
  back(audience, "&saved=1");
}

export async function addItem(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const groupId = text(form, "group_id");
  const { price, values } = itemFields(form);
  if (!values.name_nl) back(audience, "&error=name");
  if (price === null) back(audience, "&error=price");

  const { data: last } = await supabase
    .from("price_items")
    .select("sort_order")
    .eq("group_id", groupId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("price_items").insert({
    ...values,
    is_active: true,
    salon_id: salon.id,
    group_id: groupId,
    sort_order: (last?.sort_order ?? -1) + 1,
  });
  if (error) back(audience, "&error=save");

  done();
  back(audience, "&saved=1");
}

export async function deleteItem(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const { error } = await supabase.from("price_items").delete().eq("id", text(form, "id")).eq("salon_id", salon.id);
  if (error) back(audience, "&error=save");
  done();
  back(audience, "&saved=1");
}

/** Moves an item one place up or down within its group. */
export async function moveItem(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const id = text(form, "id");
  const direction = text(form, "direction") === "up" ? "up" : "down";

  const { data: item } = await supabase
    .from("price_items")
    .select("id, group_id")
    .eq("id", id)
    .eq("salon_id", salon.id)
    .single();
  if (!item) back(audience);

  const { data: siblings } = await supabase
    .from("price_items")
    .select("id")
    .eq("group_id", item.group_id)
    .order("sort_order")
    .order("name_nl");
  const ids = (siblings ?? []).map((s) => s.id);
  const i = ids.indexOf(id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= ids.length) back(audience);

  [ids[i], ids[j]] = [ids[j], ids[i]];
  await Promise.all(
    ids.map((itemId, index) => supabase.from("price_items").update({ sort_order: index }).eq("id", itemId).eq("salon_id", salon.id)),
  );

  done();
  back(audience);
}

export async function addGroup(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const name_nl = text(form, "name_nl");
  if (!name_nl) back(audience, "&error=name");

  const { data: last } = await supabase
    .from("price_groups")
    .select("sort_order")
    .eq("salon_id", salon.id)
    .eq("audience", audience)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("price_groups").insert({
    salon_id: salon.id,
    audience,
    name_nl,
    name_en: text(form, "name_en") || name_nl,
    sort_order: (last?.sort_order ?? -1) + 1,
  });
  if (error) back(audience, "&error=save");

  done();
  back(audience, "&saved=1");
}

export async function saveGroup(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const name_nl = text(form, "name_nl");
  if (!name_nl) back(audience, "&error=name");

  const { error } = await supabase
    .from("price_groups")
    .update({
      name_nl,
      name_en: text(form, "name_en") || name_nl,
      service_id: text(form, "service_id") || null,
    })
    .eq("id", text(form, "id"))
    .eq("salon_id", salon.id);
  if (error) back(audience, "&error=save");

  done();
  back(audience, "&saved=1");
}

export async function deleteGroup(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const audience = audienceOf(form);
  const { error } = await supabase.from("price_groups").delete().eq("id", text(form, "id")).eq("salon_id", salon.id);
  if (error) back(audience, "&error=save");
  done();
  back(audience, "&saved=1");
}

export async function saveService(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const name_nl = text(form, "name_nl");
  if (!name_nl) back("cards", "&error=name");

  const { error } = await supabase
    .from("services")
    .update({
      name_nl,
      name_en: text(form, "name_en") || name_nl,
      text_nl: text(form, "text_nl"),
      text_en: text(form, "text_en"),
      photo_id: text(form, "photo_id") || null,
      is_published: form.get("is_published") === "on",
    })
    .eq("id", text(form, "id"))
    .eq("salon_id", salon.id);
  if (error) back("cards", "&error=save");

  done();
  back("cards", "&saved=1");
}
