"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin/services", label: "Services & prices" },
  { href: "/admin/hours", label: "Opening hours" },
  { href: "/admin/pages", label: "Pages & text" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/salon", label: "Salon details" },
];

// Built in steps 2 and 3.
const LATER = ["Bookings", "Products"];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="admin-nav" aria-label="Admin">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
      {LATER.map((label) => (
        <a key={label} aria-disabled="true" style={{ opacity: 0.45, cursor: "default" }}>
          {label}
          <span className="soon">soon</span>
        </a>
      ))}
    </nav>
  );
}
