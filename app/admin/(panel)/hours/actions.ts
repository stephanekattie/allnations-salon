"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { refreshWebsite } from "@/lib/revalidate";
import { text } from "@/lib/admin-format";

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export async function saveHours(form: FormData) {
  const { supabase, salon } = await requireAdmin();

  const rows = [];
  for (let weekday = 1; weekday <= 7; weekday++) {
    const status = text(form, `status_${weekday}`);
    if (!["open", "closed", "on_request"].includes(status)) redirect("/admin/hours?error=save");

    const opens = text(form, `opens_${weekday}`);
    const closes = text(form, `closes_${weekday}`);
    if (status === "open" && (!TIME.test(opens) || !TIME.test(closes) || closes <= opens)) {
      redirect(`/admin/hours?error=times&day=${weekday}`);
    }

    rows.push({
      salon_id: salon.id,
      weekday,
      status,
      opens_at: status === "open" ? opens : null,
      closes_at: status === "open" ? closes : null,
    });
  }

  const { error } = await supabase.from("opening_hours").upsert(rows, { onConflict: "salon_id,weekday" });
  if (error) redirect("/admin/hours?error=save");

  refreshWebsite();
  redirect("/admin/hours?saved=1");
}

export async function addClosure(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const starts = text(form, "starts_on");
  const ends = text(form, "ends_on") || starts;
  if (!starts || ends < starts) redirect("/admin/hours?error=dates");

  const { error } = await supabase.from("closures").insert({
    salon_id: salon.id,
    starts_on: starts,
    ends_on: ends,
    note_nl: text(form, "note_nl"),
    note_en: text(form, "note_en") || text(form, "note_nl"),
  });
  if (error) redirect("/admin/hours?error=save");

  refreshWebsite();
  redirect("/admin/hours?saved=1");
}

export async function deleteClosure(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const { error } = await supabase.from("closures").delete().eq("id", text(form, "id")).eq("salon_id", salon.id);
  if (error) redirect("/admin/hours?error=save");

  refreshWebsite();
  redirect("/admin/hours?saved=1");
}
