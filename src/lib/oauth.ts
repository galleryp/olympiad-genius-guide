import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export type OAuthProvider = "google" | "apple";

/** Where every sign-in method sends the browser once the provider is done. */
export const authCallbackUrl = () => `${window.location.origin}/auth/callback`;

type Mode = "lovable" | "supabase";

const LOVABLE_HOSTS = [".lovable.app", ".lovableproject.com", ".lovable.dev"];
const BROKER_PATH = "/~oauth/initiate";

let detectedMode: Promise<Mode> | null = null;

/**
 * Lovable's managed sign-in runs through a broker at /~oauth/initiate that only
 * exists on Lovable hosting. On any other host (Vercel, Netlify, local dev) that
 * path falls through to this app's own 404 page, which is why Google sign-in
 * used to dead-end there. So: use the broker where it exists, and talk to the
 * auth backend directly everywhere else.
 *
 * Set VITE_OAUTH_MODE to "lovable" or "supabase" to skip detection.
 */
const detectMode = (): Promise<Mode> => {
  const forced = import.meta.env.VITE_OAUTH_MODE;
  if (forced === "lovable" || forced === "supabase") return Promise.resolve(forced);

  const host = window.location.hostname;
  if (LOVABLE_HOSTS.some((suffix) => host.endsWith(suffix))) return Promise.resolve("lovable");
  if (host === "localhost" || host === "127.0.0.1") return Promise.resolve("supabase");

  if (!detectedMode) {
    // A custom domain may or may not be served by Lovable. Ask the broker path:
    // if what comes back is this app's own HTML shell, there is no broker here.
    detectedMode = fetch(BROKER_PATH, { redirect: "manual", credentials: "omit" })
      .then(async (res): Promise<Mode> => {
        if (res.type === "opaqueredirect") return "lovable";
        if (res.status === 404) return "supabase";
        const type = res.headers.get("content-type") ?? "";
        if (type.includes("text/html")) {
          const body = await res.text();
          if (body.includes('id="root"')) return "supabase";
        }
        return "lovable";
      })
      .catch((): Mode => "supabase");
  }
  return detectedMode;
};

const friendlyError = (provider: OAuthProvider, message: string) => {
  const name = provider === "google" ? "Google" : "Apple";
  if (/provider is not enabled|unsupported provider/i.test(message)) {
    return `${name} sign-in isn't switched on for this site yet. Use email for now.`;
  }
  if (/popup was blocked/i.test(message)) {
    return "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.";
  }
  if (/cancelled/i.test(message)) return `${name} sign-in was closed before it finished.`;
  return message || `Couldn't start ${name} sign-in. Try again.`;
};

/**
 * Starts an OAuth sign-in. Resolves with an error message, or null when the
 * browser is leaving for the provider (or a session was set in place).
 */
export const signInWithProvider = async (provider: OAuthProvider): Promise<string | null> => {
  try {
    const mode = await detectMode();

    if (mode === "lovable") {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: authCallbackUrl() });
      if (result.error) return friendlyError(provider, result.error.message);
      return null;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: authCallbackUrl(),
        queryParams: provider === "google" ? { prompt: "select_account" } : undefined,
      },
    });
    return error ? friendlyError(provider, error.message) : null;
  } catch (e) {
    return friendlyError(provider, e instanceof Error ? e.message : "");
  }
};
