import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { WEEKDAYS_EN } from "@/lib/admin-format";
import { DeleteButton, SaveButton } from "../saved";
import { addClosure, deleteClosure, saveHours } from "./actions";

export const metadata = { title: "Opening hours · All Nations admin" };

const ERRORS: Record<string, string> = {
  times: "Check the times: the closing time must be after the opening time.",
  dates: "Check the dates: the last day can't be before the first day.",
  save: "Something went wrong while saving. Please try again.",
};

const STATUS_LABELS = { open: "Open", on_request: "By appointment only", closed: "Closed" };

function hhmm(t: string | null) {
  return t ? t.slice(0, 5) : "";
}

function formatDate(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export default async function HoursPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; day?: string }>;
}) {
  const params = await searchParams;
  const { supabase, salon } = await requireAdmin();
  const today = new Date().toISOString().slice(0, 10);

  const [{ data: hours }, { data: closures }] = await Promise.all([
    supabase.from("opening_hours").select("weekday, status, opens_at, closes_at").eq("salon_id", salon.id),
    supabase
      .from("closures")
      .select("id, starts_on, ends_on, note_nl, note_en")
      .eq("salon_id", salon.id)
      .gte("ends_on", today)
      .order("starts_on"),
  ]);

  const byDay = new Map((hours ?? []).map((h) => [h.weekday, h]));

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Opening hours</h1>
          <p>Shown on the website, and used for online booking.</p>
          <p className="hint">
            The short summary in the yellow bar on the home page is under{" "}
            <Link href="/admin/pages?page=home">Pages &amp; text</Link>.
          </p>
        </div>
      </div>

      {params.error && ERRORS[params.error] && (
        <p className="notice notice-error">
          {ERRORS[params.error]}
          {params.day && ` (${WEEKDAYS_EN[Number(params.day) - 1]})`}
        </p>
      )}
      {params.saved && <p className="notice notice-ok">Saved.</p>}

      <div className="stack">
        <form action={saveHours} className="card stack">
          <h2 className="section-title">Every week</h2>
          <div className="hours">
            {WEEKDAYS_EN.map((name, i) => {
              const weekday = i + 1;
              const h = byDay.get(weekday);
              return (
                <Day key={weekday} weekday={weekday} name={name} status={h?.status ?? "closed"} opens={hhmm(h?.opens_at ?? null)} closes={hhmm(h?.closes_at ?? null)} />
              );
            })}
          </div>
          <div>
            <SaveButton>Save opening hours</SaveButton>
          </div>
        </form>

        <section className="card stack">
          <h2 className="section-title">Closed on specific days</h2>
          <p className="muted" style={{ margin: 0 }}>Holidays, days off, training days. Customers can&rsquo;t book on these days.</p>

          {(closures ?? []).length > 0 && (
            <div className="stack" style={{ gap: 8 }}>
              {(closures ?? []).map((c) => (
                <form key={c.id} action={deleteClosure} className="row" style={{ alignItems: "center", justifyContent: "space-between" }}>
                  <input type="hidden" name="id" value={c.id} />
                  <span>
                    <strong>
                      {formatDate(c.starts_on)}
                      {c.ends_on !== c.starts_on && ` – ${formatDate(c.ends_on)}`}
                    </strong>
                    {c.note_en && <span className="muted"> · {c.note_en}</span>}
                  </span>
                  <DeleteButton label="Remove" confirmText="Remove this closed period?" />
                </form>
              ))}
            </div>
          )}

          <form action={addClosure} className="row">
            <label className="field">
              <span>First day</span>
              <input className="input" type="date" name="starts_on" min={today} required />
            </label>
            <label className="field">
              <span>Last day</span>
              <input className="input" type="date" name="ends_on" min={today} />
            </label>
            <label className="field grow">
              <span>Note (Dutch)</span>
              <input className="input" name="note_nl" placeholder="bijv. Vakantie" />
            </label>
            <label className="field grow">
              <span>Note (English)</span>
              <input className="input" name="note_en" placeholder="e.g. Holiday" />
            </label>
            <SaveButton>Add</SaveButton>
          </form>
        </section>
      </div>
    </>
  );
}

function Day({ weekday, name, status, opens, closes }: { weekday: number; name: string; status: string; opens: string; closes: string }) {
  return (
    <>
      <span className="day">{name}</span>
      <select className="select" name={`status_${weekday}`} defaultValue={status} aria-label={`${name} status`}>
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <div className="times">
        <input className="input" type="time" name={`opens_${weekday}`} defaultValue={opens} step={900} aria-label={`${name} opens`} />
        <span>–</span>
        <input className="input" type="time" name={`closes_${weekday}`} defaultValue={closes} step={900} aria-label={`${name} closes`} />
        <span className="muted" style={{ fontSize: 13 }}>only used when open</span>
      </div>
    </>
  );
}
