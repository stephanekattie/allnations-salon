import { requireAdmin } from "@/lib/admin";
import { SaveButton } from "../saved";
import { saveSalon } from "./actions";

export const metadata = { title: "Salon details · All Nations admin" };

const ERRORS: Record<string, string> = {
  required: "Name and phone number are required.",
  save: "Something went wrong while saving. Please try again.",
};

export default async function SalonPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const params = await searchParams;
  const { supabase, salon } = await requireAdmin();
  const { data: s } = await supabase
    .from("salons")
    .select("name, phone, whatsapp, email, street, postcode, city, instagram")
    .eq("id", salon.id)
    .single();

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Salon details</h1>
          <p>Address and contact details shown across the website.</p>
        </div>
      </div>

      {params.error && ERRORS[params.error] && <p className="notice notice-error">{ERRORS[params.error]}</p>}
      {params.saved && <p className="notice notice-ok">Saved. The website is updated.</p>}

      <form action={saveSalon} className="card stack">
        <label className="field">
          <span>Salon name</span>
          <input className="input" name="name" defaultValue={s?.name ?? ""} required />
        </label>
        <div className="row">
          <label className="field grow">
            <span>Phone</span>
            <input className="input" name="phone" type="tel" defaultValue={s?.phone ?? ""} required />
          </label>
          <label className="field grow">
            <span>WhatsApp number</span>
            <input className="input" name="whatsapp" type="tel" defaultValue={s?.whatsapp ?? ""} />
            <small>Leave empty to use the phone number.</small>
          </label>
        </div>
        <label className="field">
          <span>Email</span>
          <input className="input" name="email" type="email" defaultValue={s?.email ?? ""} />
        </label>
        <div className="row">
          <label className="field grow">
            <span>Street and number</span>
            <input className="input" name="street" defaultValue={s?.street ?? ""} />
          </label>
          <label className="field" style={{ flex: "0 1 140px" }}>
            <span>Postcode</span>
            <input className="input" name="postcode" defaultValue={s?.postcode ?? ""} />
          </label>
          <label className="field grow">
            <span>City</span>
            <input className="input" name="city" defaultValue={s?.city ?? ""} />
          </label>
        </div>
        <label className="field">
          <span>Instagram</span>
          <input className="input" name="instagram" defaultValue={s?.instagram ?? ""} placeholder="@allnationskapsalon" />
          <small>Your username or the full link.</small>
        </label>
        <div>
          <SaveButton />
        </div>
      </form>
    </>
  );
}
