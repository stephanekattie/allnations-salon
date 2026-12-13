import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { AUDIENCES, centsToInput, type Audience } from "@/lib/admin-format";
import { photoUrl } from "@/lib/photo-slots";
import { DeleteButton, SaveButton } from "../saved";
import { addGroup, addItem, deleteGroup, deleteItem, moveItem, saveGroup, saveItem, saveService } from "./actions";

export const metadata = { title: "Services & prices · All Nations admin" };

const ERRORS: Record<string, string> = {
  name: "Please fill in a name.",
  price: "That price isn't valid. Use a number like 42,50.",
  save: "Something went wrong while saving. Please try again.",
};

type Item = {
  id: string;
  name_nl: string;
  name_en: string;
  description_nl: string;
  description_en: string;
  service_id: string | null;
  price_cents: number;
  is_from_price: boolean;
  duration_minutes: number | null;
  is_bookable: boolean;
  is_active: boolean;
};
type Service = { id: string; name_en: string };

const euro = (cents: number) => "€" + centsToInput(cents);

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ for?: string; saved?: string; error?: string }>;
}) {
  const params = await searchParams;
  const tab: Audience | "cards" = params.for === "cards" ? "cards" : (AUDIENCES.find((a) => a.id === params.for)?.id ?? "women");
  const { supabase, salon } = await requireAdmin();

  const { data: services } = await supabase
    .from("services")
    .select("id, key, name_nl, name_en, text_nl, text_en, photo_id, is_published")
    .eq("salon_id", salon.id)
    .order("sort_order");

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Services &amp; prices</h1>
          <p>Change a price here and it updates everywhere on the website.</p>
        </div>
      </div>

      {params.error && ERRORS[params.error] && <p className="notice notice-error">{ERRORS[params.error]}</p>}
      {params.saved && <p className="notice notice-ok">Saved.</p>}

      <nav className="tabs" aria-label="Price list">
        {AUDIENCES.map((a) => (
          <Link key={a.id} href={`/admin/services?for=${a.id}`} aria-current={a.id === tab ? "page" : undefined}>
            {a.en}
          </Link>
        ))}
        <Link href="/admin/services?for=cards" aria-current={tab === "cards" ? "page" : undefined}>
          Service cards
        </Link>
      </nav>

      {tab === "cards" ? (
        <ServiceCards salonId={salon.id} services={services ?? []} />
      ) : (
        <PriceList audience={tab} services={services ?? []} />
      )}
    </>
  );
}

async function PriceList({ audience, services }: { audience: Audience; services: Service[] }) {
  const { supabase, salon } = await requireAdmin();
  const { data: groups } = await supabase
    .from("price_groups")
    .select(
      "id, name_nl, name_en, service_id, price_items(id, name_nl, name_en, description_nl, description_en, service_id, price_cents, is_from_price, duration_minutes, is_bookable, is_active, sort_order)",
    )
    .eq("salon_id", salon.id)
    .eq("audience", audience)
    .order("sort_order")
    .order("sort_order", { referencedTable: "price_items" });

  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0, fontSize: 14 }}>Tap a price to change it.</p>

      {(groups ?? []).map((group) => {
        const items = group.price_items as Item[];
        return (
          <section key={group.id} className="card stack">
            <h2 className="section-title">{group.name_en}</h2>

            <div className="items">
              {items.map((item, index) => (
                <ItemRow key={item.id} item={item} audience={audience} services={services} isFirst={index === 0} isLast={index === items.length - 1} />
              ))}
              {items.length === 0 && <p className="muted">No prices in this group yet.</p>}
            </div>

            <details>
              <summary className="btn" style={{ display: "inline-flex" }}>+ Add a price</summary>
              <form action={addItem} className="stack" style={{ marginTop: 14 }}>
                <input type="hidden" name="group_id" value={group.id} />
                <input type="hidden" name="audience" value={audience} />
                <ItemFields services={services} defaultService={group.service_id} />
                <div>
                  <SaveButton>Add price</SaveButton>
                </div>
              </form>
            </details>

            <details>
              <summary className="hint" style={{ cursor: "pointer" }}>Group settings ▾</summary>
              <form action={saveGroup} className="row" style={{ marginTop: 12 }}>
                <input type="hidden" name="id" value={group.id} />
                <input type="hidden" name="audience" value={audience} />
                <label className="field grow">
                  <span>Group name (Dutch)</span>
                  <input className="input" name="name_nl" defaultValue={group.name_nl} required />
                </label>
                <label className="field grow">
                  <span>Group name (English)</span>
                  <input className="input" name="name_en" defaultValue={group.name_en} />
                </label>
                <label className="field grow">
                  <span>&ldquo;Details →&rdquo; link</span>
                  <select className="select" name="service_id" defaultValue={group.service_id ?? ""}>
                    <option value="">No link</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>{s.name_en}</option>
                    ))}
                  </select>
                  <small>Only Braids has its own page so far.</small>
                </label>
                <SaveButton />
              </form>
              <form action={deleteGroup} style={{ marginTop: 10 }}>
                <input type="hidden" name="id" value={group.id} />
                <input type="hidden" name="audience" value={audience} />
                <DeleteButton label="Delete group" confirmText={`Delete "${group.name_en}" and all ${items.length} prices in it?`} />
              </form>
            </details>
          </section>
        );
      })}

      <details className="card">
        <summary className="section-title" style={{ cursor: "pointer" }}>+ New group</summary>
        <form action={addGroup} className="row" style={{ marginTop: 12 }}>
          <input type="hidden" name="audience" value={audience} />
          <label className="field grow">
            <span>Name (Dutch)</span>
            <input className="input" name="name_nl" required placeholder="bijv. Vlechten & locs" />
          </label>
          <label className="field grow">
            <span>Name (English)</span>
            <input className="input" name="name_en" placeholder="e.g. Braids & locs" />
          </label>
          <SaveButton>Add group</SaveButton>
        </form>
      </details>
    </div>
  );
}

function ItemFields({ item, services, defaultService }: { item?: Item; services: Service[]; defaultService?: string | null }) {
  return (
    <>
      <div className="item">
        <label className="field">
          <span>Name (Dutch)</span>
          <input className="input" name="name_nl" defaultValue={item?.name_nl} required />
        </label>
        <label className="field">
          <span>Name (English)</span>
          <input className="input" name="name_en" defaultValue={item?.name_en} />
        </label>
        <label className="field">
          <span>Price (€)</span>
          <input className="input" name="price" inputMode="decimal" defaultValue={item ? centsToInput(item.price_cents) : ""} placeholder="42,50" required />
        </label>
        <label className="field">
          <span>Minutes</span>
          <input className="input" name="duration" type="number" inputMode="numeric" min={5} step={5} defaultValue={item?.duration_minutes ?? ""} placeholder="60" />
        </label>
      </div>
      <label className="field">
        <span>Service card</span>
        <select className="select" name="service_id" defaultValue={item ? (item.service_id ?? "") : (defaultService ?? "")}>
          <option value="">None</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>{s.name_en}</option>
          ))}
        </select>
        <small>The card shows the lowest price of everything linked to it (&ldquo;from €…&rdquo;).</small>
      </label>
      <details>
        <summary className="hint" style={{ cursor: "pointer" }}>Description (optional) ▾</summary>
        <div className="row" style={{ marginTop: 10, alignItems: "stretch" }}>
          <label className="field grow">
            <small>Dutch</small>
            <textarea className="textarea" name="description_nl" defaultValue={item?.description_nl} rows={3} />
          </label>
          <label className="field grow">
            <small>English</small>
            <textarea className="textarea" name="description_en" defaultValue={item?.description_en} rows={3} />
          </label>
        </div>
        <small className="hint">Shown on the Braids page for braid styles.</small>
      </details>
      <div className="item-flags">
        <label className="check">
          <input type="checkbox" name="is_from_price" defaultChecked={item?.is_from_price ?? true} />
          &ldquo;From&rdquo; price
        </label>
        <label className="check">
          <input type="checkbox" name="is_bookable" defaultChecked={item?.is_bookable ?? true} />
          Bookable online
        </label>
        {item && (
          <label className="check">
            <input type="checkbox" name="is_active" defaultChecked={item.is_active} />
            Show on website
          </label>
        )}
      </div>
    </>
  );
}

function Hidden({ id, audience }: { id: string; audience: string }) {
  return (
    <>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="audience" value={audience} />
    </>
  );
}

function ItemRow({ item, audience, services, isFirst, isLast }: { item: Item; audience: string; services: Service[]; isFirst: boolean; isLast: boolean }) {
  return (
    <details className={`price-row${item.is_active ? "" : " inactive"}`}>
      <summary className="price-summary">
        <span className="price-name">
          {item.name_en}
          {item.name_nl !== item.name_en && <span className="hint"> · {item.name_nl}</span>}
          {!item.is_active && <span className="hint"> · hidden</span>}
        </span>
        <span className="price-meta">
          {item.duration_minutes ? <span className="hint">{item.duration_minutes} min</span> : <span className="hint missing">no time</span>}
          <strong>{euro(item.price_cents)}</strong>
        </span>
      </summary>
      <form action={saveItem} className="stack" style={{ padding: "12px 0 4px" }}>
        <Hidden id={item.id} audience={audience} />
        <ItemFields item={item} services={services} />
        <div className="item-actions">
          <SaveButton />
        </div>
      </form>
      <div className="item-actions" style={{ paddingBottom: 8 }}>
        <form action={moveItem}>
          <Hidden id={item.id} audience={audience} />
          <input type="hidden" name="direction" value="up" />
          <button className="btn" type="submit" disabled={isFirst} aria-label={`Move ${item.name_en} up`}>↑ Up</button>
        </form>
        <form action={moveItem}>
          <Hidden id={item.id} audience={audience} />
          <input type="hidden" name="direction" value="down" />
          <button className="btn" type="submit" disabled={isLast} aria-label={`Move ${item.name_en} down`}>↓ Down</button>
        </form>
        <form action={deleteItem}>
          <Hidden id={item.id} audience={audience} />
          <DeleteButton confirmText={`Delete "${item.name_en}"?`} />
        </form>
      </div>
    </details>
  );
}

async function ServiceCards({ salonId, services }: { salonId: string; services: { id: string; key: string; name_nl: string; name_en: string; text_nl: string; text_en: string; photo_id: string | null; is_published: boolean }[] }) {
  const { supabase } = await requireAdmin();
  const { data: photos } = await supabase
    .from("photos")
    .select("id, storage_path, alt_en")
    .eq("salon_id", salonId)
    .order("sort_order")
    .order("created_at");

  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0, fontSize: 14 }}>
        The cards on the Home and Services pages. The &ldquo;from&rdquo; price comes from the price list.
      </p>
      {services.map((s) => {
        const photo = photos?.find((p) => p.id === s.photo_id);
        return (
          <details key={s.id} className="card">
            <summary className="price-summary">
              <span className="price-name">
                {s.name_en}
                {!s.is_published && <span className="hint"> · hidden</span>}
              </span>
              <span className="hint">Edit ▾</span>
            </summary>
            <form action={saveService} className="stack" style={{ marginTop: 14 }}>
              <input type="hidden" name="id" value={s.id} />
              <input type="hidden" name="audience" value="cards" />
              <div className="row">
                <label className="field grow">
                  <span>Name (Dutch)</span>
                  <input className="input" name="name_nl" defaultValue={s.name_nl} required />
                </label>
                <label className="field grow">
                  <span>Name (English)</span>
                  <input className="input" name="name_en" defaultValue={s.name_en} />
                </label>
              </div>
              <div className="row" style={{ alignItems: "stretch" }}>
                <label className="field grow">
                  <span>Text (Dutch)</span>
                  <textarea className="textarea" name="text_nl" defaultValue={s.text_nl} rows={3} />
                </label>
                <label className="field grow">
                  <span>Text (English)</span>
                  <textarea className="textarea" name="text_en" defaultValue={s.text_en} rows={3} />
                </label>
              </div>
              <div className="row" style={{ alignItems: "center" }}>
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photoUrl(photo.storage_path)} alt="" style={{ width: 96, height: 72, objectFit: "cover", borderRadius: 10 }} />
                )}
                <label className="field grow">
                  <span>Photo (Services page)</span>
                  <select className="select" name="photo_id" defaultValue={s.photo_id ?? ""}>
                    <option value="">No photo</option>
                    {(photos ?? []).map((p, i) => (
                      <option key={p.id} value={p.id}>{p.alt_en || `Photo ${i + 1}`}</option>
                    ))}
                  </select>
                  <small>
                    Upload photos under <Link href="/admin/photos">Photos</Link> first.
                  </small>
                </label>
              </div>
              <label className="check">
                <input type="checkbox" name="is_published" defaultChecked={s.is_published} />
                Show on website
              </label>
              <div>
                <SaveButton />
              </div>
            </form>
          </details>
        );
      })}
    </div>
  );
}
