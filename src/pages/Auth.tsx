import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { authCallbackUrl, signInWithProvider, type OAuthProvider } from "@/lib/oauth";
import Logo from "@/components/Logo";
import AnswerSheet from "@/components/AnswerSheet";
import { ThemeToggle } from "@/components/ThemeToggle";

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const AppleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const describeAuthError = (message: string) => {
  if (/invalid login credentials/i.test(message)) return "That email and password don't match an account.";
  if (/already registered|already been registered/i.test(message)) {
    return "An account with that email already exists. Sign in instead.";
  }
  if (/email not confirmed/i.test(message)) return "Confirm your email first. Check your inbox for the link.";
  if (/rate limit|too many/i.test(message)) return "Too many attempts. Wait a minute and try again.";
  return message;
};

const Auth = () => {
  const [params, setParams] = useSearchParams();
  const isSignup = params.get("mode") === "signup";
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<"email" | OAuthProvider | null>(null);
  const [error, setError] = useState<string | null>(params.get("error"));
  const [confirmSentTo, setConfirmSentTo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate("/dashboard", { replace: true });
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/dashboard", { replace: true });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const switchMode = () => {
    setError(null);
    setParams(isSignup ? {} : { mode: "signup" }, { replace: true });
  };

  const handleProvider = async (provider: OAuthProvider) => {
    setError(null);
    setPending(provider);
    const message = await signInWithProvider(provider);
    if (message) {
      setError(message);
      setPending(null);
    }
    // On success the browser is on its way to the provider; keep the button busy.
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPending("email");

    if (isSignup) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: authCallbackUrl(), data: { full_name: fullName.trim() } },
      });
      if (signUpError) setError(describeAuthError(signUpError.message));
      else if (!data.session) setConfirmSentTo(email);
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) setError(describeAuthError(signInError.message));
    }
    setPending(null);
  };

  const busy = pending !== null;

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
      <main className="flex flex-col px-6 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="OlympiadOS home">
            <Logo className="text-lg" />
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          {confirmSentTo ? (
            <div>
              <MailCheck className="h-8 w-8 text-primary" aria-hidden="true" />
              <h1 className="mt-4 text-3xl">Confirm your email</h1>
              <p className="mt-3 text-muted-foreground">
                We sent a link to <span className="font-medium text-foreground">{confirmSentTo}</span>. Open it on this
                device to finish creating your account.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setConfirmSentTo(null)}>
                Use a different email
              </Button>
            </div>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl">{isSignup ? "Create your account" : "Sign in"}</h1>
              <p className="mt-2 text-muted-foreground">
                {isSignup ? "Free for every student. No card, no trial." : "Pick up where you left off."}
              </p>

              <div className="mt-8 grid gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 justify-center gap-3 bg-card text-base font-medium"
                  onClick={() => handleProvider("google")}
                  disabled={busy}
                >
                  {pending === "google" ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon />}
                  Continue with Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 justify-center gap-3 bg-card text-base font-medium"
                  onClick={() => handleProvider("apple")}
                  disabled={busy}
                >
                  {pending === "apple" ? <Loader2 className="h-5 w-5 animate-spin" /> : <AppleIcon />}
                  Continue with Apple
                </Button>
              </div>

              <div className="my-6 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                or use email
                <span className="h-px flex-1 bg-border" />
              </div>

              <form onSubmit={handleSubmit} className="grid gap-4" noValidate={false}>
                {isSignup && (
                  <div className="grid gap-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="h-11 bg-card"
                    />
                  </div>
                )}
                <div className="grid gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 bg-card"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isSignup ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      aria-describedby={isSignup ? "password-hint" : undefined}
                      className="h-11 bg-card pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {isSignup && (
                    <p id="password-hint" className="text-sm text-muted-foreground">
                      At least 6 characters.
                    </p>
                  )}
                </div>

                {error && (
                  <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <Button type="submit" className="h-12 text-base font-semibold" disabled={busy}>
                  {pending === "email" && <Loader2 className="h-5 w-5 animate-spin" />}
                  {isSignup ? "Create account" : "Sign in"}
                </Button>
              </form>

              <p className="mt-6 text-sm text-muted-foreground">
                {isSignup ? "Already have an account?" : "New to OlympiadOS?"}{" "}
                <button type="button" onClick={switchMode} className="font-semibold text-primary underline-offset-4 hover:underline">
                  {isSignup ? "Sign in" : "Create an account"}
                </button>
              </p>
            </>
          )}
        </div>
      </main>

      <aside className="relative hidden overflow-hidden bg-[hsl(222_54%_14%)] text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="max-w-sm">
          <p className="text-3xl font-bold leading-tight tracking-tight">
            Every contest starts as one problem you haven't solved yet.
          </p>
          <p className="mt-4 text-white/70">
            Practice AMC, AIME, USAPhO, USABO, USNCO and AP problems with hints that show the next step, not the answer.
          </p>
        </div>
        <div className="mt-10 flex gap-12">
          <AnswerSheet startAt={1} />
          <div className="hidden xl:block">
            <AnswerSheet startAt={15} />
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Auth;
