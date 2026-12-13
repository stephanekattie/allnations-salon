import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Only the admin needs a login session; the public pages stay static.
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
