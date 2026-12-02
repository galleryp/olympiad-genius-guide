import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { needsOnboarding } from "@/lib/profile";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

type Gate = "checking" | "signed-out" | "onboarding" | "ready";

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const [gate, setGate] = useState<Gate>("checking");

  useEffect(() => {
    let active = true;

    const evaluate = async (user: User | null) => {
      if (!user) {
        if (active) setGate("signed-out");
        return;
      }
      const pending = await needsOnboarding(user.id);
      if (active) setGate(pending ? "onboarding" : "ready");
    };

    supabase.auth.getSession().then(({ data: { session } }) => evaluate(session?.user ?? null));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") setGate("signed-out");
      // Deferred: the auth client must not be called again from inside its own callback.
      else if (event === "SIGNED_IN") window.setTimeout(() => evaluate(session?.user ?? null), 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (gate === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }
  if (gate === "signed-out") return <Navigate to="/auth" replace />;
  if (gate === "onboarding") return <Navigate to="/welcome" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;
