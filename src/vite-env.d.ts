/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional. Force "lovable" or "supabase" sign-in instead of detecting the host. */
  readonly VITE_OAUTH_MODE?: "lovable" | "supabase";
}
