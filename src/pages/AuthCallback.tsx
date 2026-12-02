import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import Logo from "@/components/Logo";

// Read at load, before the auth client removes these from the address bar.
const initialHash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
const initialQuery = new URLSearchParams(window.location.search);

const providerError = () => {
  const raw = initialQuery.get("error_description") ?? initialHash.get("error_description") ??
    initialQuery.get("error") ?? initialHash.get("error");
  if (!raw) return null;
  const text = raw.replace(/\+/g, " ");
  if (/access_denied|cancel/i.test(text)) return "Sign-in was cancelled before it finished.";
  if (/expired|invalid/i.test(text)) return "That sign-in link has expired or was already used.";
  return text;
};

/** Landing spot after Google, Apple or an email confirmation link. */
const AuthCallback = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(providerError);

  useEffect(() => {
    if (error) return;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      navigate("/dashboard", { replace: true });
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) finish();
    });

    const resolve = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) return finish();

      // Some brokers return tokens the client doesn't pick up on its own.
      const access_token = initialHash.get("access_token");
      const refresh_token = initialHash.get("refresh_token");
      if (access_token && refresh_token) {
        const { error: setError_ } = await supabase.auth.setSession({ access_token, refresh_token });
        if (!setError_) return finish();
      }

      const code = initialQuery.get("code");
      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        if (!exchangeError) return finish();
      }
    };
    resolve();

    const timeout = window.setTimeout(() => {
      if (!finished) setError("We couldn't finish signing you in. Try again.");
    }, 10000);

    return () => {
      subscription.unsubscribe();
      window.clearTimeout(timeout);
    };
  }, [error, navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-background px-6 py-6">
      <Link to="/" aria-label="OlympiadOS home">
        <Logo className="text-lg" />
      </Link>
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center">
        {error ? (
          <div role="alert">
            <h1 className="text-3xl">Sign-in didn't finish</h1>
            <p className="mt-3 text-muted-foreground">{error}</p>
            <Button asChild className="mt-6">
              <Link to="/auth">Back to sign in</Link>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-muted-foreground" role="status">
            <Loader2 className="h-5 w-5 animate-spin" />
            Signing you in
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthCallback;
