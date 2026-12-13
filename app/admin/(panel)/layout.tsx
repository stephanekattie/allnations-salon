import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { logout } from "../login/actions";
import { AdminNav } from "./nav";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const { salon, user } = await requireAdmin();

  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="admin-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="admin-logo" src="/logo.png" alt="" />
          <span>
            {salon.name}
            <small>Admin</small>
          </span>
        </div>
        <AdminNav />
        <div className="admin-foot">
          <span>Logged in as {user.email}</span>
          <Link href="/nl" target="_blank">View website →</Link>
          <form action={logout}>
            <button type="submit">Log out</button>
          </form>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
