"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { refreshWebsite } from "@/lib/revalidate";
import { TEXT_PAGES } from "@/lib/texts";

export async function savePageTexts(form: FormData) {
  const { supabase, salon } = await requireAdmin();
  const page = TEXT_PAGES.find((p) => p.id === form.get("page"));
  if (!page) redirect("/admin/pages");

  const value = (name: string) => {
    const v = form.get(name);
    return typeof v === "string" ? v.replace(/\r\n/g, "\n").trim() : "";
  };

  // Text equal to the default is stored as empty, so later improvements to the default still come through.
  const rows = page.blocks.map((b) => {
    const nl = value(`${b.key}:nl`);
    const en = value(`${b.key}:en`);
    return {
      salon_id: salon.id,
      key: b.key,
      text_nl: nl === b.default.nl ? "" : nl,
      text_en: en === b.default.en ? "" : en,
    };
  });

  const { error } = await supabase.from("page_texts").upsert(rows, { onConflict: "salon_id,key" });
  if (error) redirect(`/admin/pages?page=${page.id}&error=save`);

  refreshWebsite();
  redirect(`/admin/pages?page=${page.id}&saved=1`);
}
