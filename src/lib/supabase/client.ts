import { createBrowserClient } from "@supabase/ssr";

/**
 * Used in Client Components ('use client').
 * Creates a singleton Supabase client that persists for the browser session.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
