import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { TEXT_PAGES } from "@/lib/texts";
import { SaveButton } from "../saved";
import { savePageTexts } from "./actions";

export const metadata = { title: "Pages & text · All Nations admin" };

export default async function PagesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; saved?: string; error?: string }>;
}) {
  const params = await searchParams;
  const page = TEXT_PAGES.find((p) => p.id === params.page) ?? TEXT_PAGES[0];
  const { supabase, salon } = await requireAdmin();

  const { data: texts } = await supabase
    .from("page_texts")
    .select("key, text_nl, text_en")
    .eq("salon_id", salon.id)
    .in("key", page.blocks.map((b) => b.key));
  const byKey = new Map((texts ?? []).map((t) => [t.key, t]));

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Pages &amp; text</h1>
          <p>The text on each page of the website, in Dutch and English.</p>
          <p className="hint">Text in [square brackets] is a draft. Check it, change it, and remove the brackets.</p>
        </div>
      </div>

      {params.error && <p className="notice notice-error">Something went wrong while saving. Please try again.</p>}
      {params.saved && <p className="notice notice-ok">Saved. The website is updated.</p>}

      <nav className="tabs" aria-label="Pages">
        {TEXT_PAGES.map((p) => (
          <Link key={p.id} href={`/admin/pages?page=${p.id}`} aria-current={p.id === page.id ? "page" : undefined}>
            {p.title}
          </Link>
        ))}
      </nav>

      <form action={savePageTexts} className="card stack">
        <input type="hidden" name="page" value={page.id} />
        {page.blocks.map((block) => {
          const saved = byKey.get(block.key);
          const nl = saved?.text_nl || block.default.nl;
          const en = saved?.text_en || block.default.en;
          const rows = block.multiline ? Math.min(12, Math.max(3, Math.ceil(Math.max(nl.length, en.length) / 60) + nl.split("\n").length)) : undefined;
          return (
            <fieldset key={block.key} style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 4 }}>{block.label}</legend>
              {block.hint && <p className="hint" style={{ margin: "0 0 8px" }}>{block.hint}</p>}
              <div className="row" style={{ alignItems: "stretch" }}>
                <label className="field grow">
                  <small>Dutch</small>
                  {block.multiline ? (
                    <textarea className="textarea" name={`${block.key}:nl`} defaultValue={nl} rows={rows} />
                  ) : (
                    <input className="input" name={`${block.key}:nl`} defaultValue={nl} />
                  )}
                </label>
                <label className="field grow">
                  <small>English</small>
                  {block.multiline ? (
                    <textarea className="textarea" name={`${block.key}:en`} defaultValue={en} rows={rows} />
                  ) : (
                    <input className="input" name={`${block.key}:en`} defaultValue={en} />
                  )}
                </label>
              </div>
            </fieldset>
          );
        })}
        <div>
          <SaveButton />
        </div>
      </form>

      <p className="hint" style={{ marginTop: 16 }}>
        Service card text and braid style descriptions are under <Link href="/admin/services">Services &amp; prices</Link>.
        The privacy statement will be finished before the site goes live.
      </p>
    </>
  );
}
