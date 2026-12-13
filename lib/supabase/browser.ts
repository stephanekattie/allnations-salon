import { createBrowserClient } from "@supabase/ssr";

/** Supabase client for Client Components (used for photo uploads straight to storage). */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
