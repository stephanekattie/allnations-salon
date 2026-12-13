import { requireAdmin } from "@/lib/admin";
import { PHOTO_SLOTS, photoUrl } from "@/lib/photo-slots";
import { DeleteButton, SaveButton } from "../saved";
import { deletePhoto, savePhoto } from "./actions";
import { PhotoUploader } from "./uploader";

export const metadata = { title: "Photos · All Nations admin" };

type Photo = { id: string; storage_path: string; alt_nl: string; alt_en: string; slot: string | null };

export default async function PhotosPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const params = await searchParams;
  const { supabase, salon } = await requireAdmin();
  const { data } = await supabase
    .from("photos")
    .select("id, storage_path, alt_nl, alt_en, slot")
    .eq("salon_id", salon.id)
    .order("sort_order")
    .order("created_at");
  const photos = (data ?? []) as Photo[];

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Photos</h1>
          <p>Choose a place on the website and add a photo from your phone.</p>
        </div>
      </div>

      {params.error && <p className="notice notice-error">Something went wrong while saving. Please try again.</p>}
      {params.saved && <p className="notice notice-ok">Saved. The website is updated.</p>}

      <div className="stack">
        {PHOTO_SLOTS.map((slot) => {
          const inSlot = photos.filter((p) => p.slot === slot.id);
          return (
            <section key={slot.id} className="card stack" style={{ gap: 12 }}>
              <h2 className="section-title">{slot.label}</h2>
              {inSlot.length > 0 ? (
                <div className="photo-grid">
                  {inSlot.map((p) => (
                    <PhotoCard key={p.id} photo={p} />
                  ))}
                </div>
              ) : (
                <p className="muted" style={{ margin: 0 }}>No photo yet. The website shows a placeholder.</p>
              )}
              <PhotoUploader
                salonId={salon.id}
                slot={slot.id}
                multiple={!!slot.multiple}
                label={slot.multiple ? "+ Add photos" : inSlot.length ? "Replace photo" : "+ Add photo"}
              />
            </section>
          );
        })}

        <section className="card stack" style={{ gap: 12 }}>
          <h2 className="section-title">Other photos</h2>
          <p className="muted" style={{ margin: 0 }}>
            Photos that aren&rsquo;t in a place yet, or are only used on a service card.
          </p>
          {photos.some((p) => !p.slot) && (
            <div className="photo-grid">
              {photos.filter((p) => !p.slot).map((p) => (
                <PhotoCard key={p.id} photo={p} />
              ))}
            </div>
          )}
          <PhotoUploader salonId={salon.id} />
        </section>
      </div>
    </>
  );
}

function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <div className="photo-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photoUrl(photo.storage_path)} alt={photo.alt_en} loading="lazy" />
      <details>
        <summary className="hint" style={{ padding: "10px 12px", cursor: "pointer" }}>Edit ▾</summary>
        <form action={savePhoto}>
          <input type="hidden" name="id" value={photo.id} />
          <label className="field">
            <small>Description (Dutch)</small>
            <input className="input" name="alt_nl" defaultValue={photo.alt_nl} placeholder="bijv. Knotless braids, lang" />
          </label>
          <label className="field">
            <small>Description (English)</small>
            <input className="input" name="alt_en" defaultValue={photo.alt_en} placeholder="e.g. Long knotless braids" />
          </label>
          <label className="field">
            <small>Place on the website</small>
            <select className="select" name="slot" defaultValue={photo.slot ?? ""}>
              <option value="">Not on a page</option>
              {PHOTO_SLOTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>
          <SaveButton />
        </form>
        <form action={deletePhoto} style={{ paddingTop: 0 }}>
          <input type="hidden" name="id" value={photo.id} />
          <DeleteButton confirmText="Delete this photo? It will disappear from the website." />
        </form>
      </details>
    </div>
  );
}
