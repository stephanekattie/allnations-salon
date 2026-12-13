import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { login, logout } from "./actions";

export const metadata = { title: "Log in · All Nations admin" };

const MESSAGES: Record<string, string> = {
  invalid: "That email and password don't match. Try again.",
  "no-salon": "You're logged in, but this account isn't linked to a salon yet.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <main className="login-wrap">
        <div className="login-card">
          <h1>All Nations</h1>
          <p className="notice notice-error">
            The admin isn&rsquo;t connected to the database yet. Add the Supabase settings to the environment variables
            (see README.md).
          </p>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="login-wrap">
      <div className="login-card">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={56} height={56} style={{ borderRadius: "50%" }} />
          <div>
            <h1>All Nations</h1>
            <p className="muted" style={{ margin: "2px 0 0" }}>Admin</p>
          </div>
        </div>

        {error && MESSAGES[error] && <p className="notice notice-error">{MESSAGES[error]}</p>}

        {user && error === "no-salon" ? (
          <form action={logout}>
            <button className="btn" type="submit">Log out</button>
          </form>
        ) : (
          <form action={login} className="stack">
            <label className="field">
              <span>Email</span>
              <input className="input" name="email" type="email" autoComplete="email" required />
            </label>
            <label className="field">
              <span>Password</span>
              <input className="input" name="password" type="password" autoComplete="current-password" required />
            </label>
            <button className="btn btn-dark" type="submit" style={{ padding: "14px" }}>Log in</button>
          </form>
        )}
      </div>
    </main>
  );
}
