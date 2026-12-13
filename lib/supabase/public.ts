import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Read-only Supabase client for the public website. It uses no cookies, so pages can stay
 * statically generated. Returns null when Supabase isn't configured (the site then shows the demo content).
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
