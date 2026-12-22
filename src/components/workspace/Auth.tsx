import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useNavigate, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { loadPiSdk } from "@/lib/pi-sdk";
import { signInWithPi, linkPiIdentity } from "@/lib/pi-auth.functions";
import { Button } from "@/components/ui/button";

const AuthContext = createContext<{ user: User | null; ready: boolean }>({ user: null, ready: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ user: User | null; ready: boolean }>({ user: null, ready: false });
  const query = useQueryClient();
  const router = useRouter();

  useEffect(() => {
    let live = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (live) setState({ user: data.user, ready: true });
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      setState({ user: session?.user ?? null, ready: true });
      if (event === "SIGNED_OUT") query.clear();
      else void query.invalidateQueries();
      void router.invalidate();
    });
    return () => { live = false; subscription.unsubscribe(); };
  }, [query, router]);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export const useWorkspaceAuth = () => useContext(AuthContext);

export function SignOutButton({ className }: { className?: string }) {
  const { user } = useWorkspaceAuth();
  const { t } = useTranslation();
  const query = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await query.cancelQueries();
    query.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/sign-in", replace: true });
    setBusy(false);
  }

  if (!user) return null;
  return <Button className={className} variant="outline" disabled={busy} onClick={() => void signOut()}>{t("operational.signOut")}</Button>;
}

function PiButton({ onSuccess }: { onSuccess?: () => void }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function authenticate() {
    setBusy(true);
    setFailed(false);
    try {
      const pi = await loadPiSdk();
      const result = await pi.authenticate(["username"], () => {});
      if (!result.accessToken) throw new Error("Pi did not return an access token.");
      const { tokenHash } = await signInWithPi({ data: { accessToken: result.accessToken } });
      const { data, error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "magiclink" });
      if (error || !data.session) throw new Error("ProofWork could not establish a session.");
      onSuccess?.();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return <div className="space-y-2">
    <Button disabled={busy} className="w-full" onClick={() => void authenticate()}>{busy ? t("operational.loading") : t("signIn.piButton")}</Button>
    {failed ? <p role="alert" className="text-sm text-danger">{t("operational.error")}</p> : null}
  </div>;
}

export function LinkPiButton() {
  const { t } = useTranslation();
  const query = useQueryClient();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function linkPi() {
    setBusy(true);
    setMessage("");
    try {
      const pi = await loadPiSdk();
      const result = await pi.authenticate(["username"], () => {});
      if (!result.accessToken) throw new Error("Pi did not return an access token.");
      await linkPiIdentity({ data: { accessToken: result.accessToken } });
      setMessage(t("signIn.piLinked"));
      await query.invalidateQueries();
      await router.invalidate();
    } catch {
      setMessage(t("operational.error"));
    } finally {
      setBusy(false);
    }
  }

  return <div className="space-y-2">
    <Button variant="outline" disabled={busy} onClick={() => void linkPi()}>{busy ? t("operational.loading") : t("signIn.linkPi")}</Button>
    {message ? <p role="status" className="text-sm text-muted-foreground">{message}</p> : null}
  </div>;
}

export function SignInControls() {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn(provider: "google" | "lovable") {
    setBusy(true);
    setFailed(false);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/sign-in` });
      if (result.error) setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return <div className="max-w-sm space-y-3">
    <PiButton />
    <p className="text-sm text-muted-foreground">{t("signIn.existingAccountNote")}</p>
    <Button disabled={busy} variant="outline" className="google-sign-in w-full" onClick={() => void signIn("google")}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>{t("operational.google")}
    </Button>
    <Button disabled={busy} variant="outline" className="w-full" onClick={() => void signIn("lovable")}><LovableMark />{t("operational.lovable")}</Button>
    {failed ? <p role="alert" className="text-danger">{t("operational.error")}</p> : null}
  </div>;
}

export function WorkspaceGate({ children }: { children: ReactNode }) {
  const { user, ready } = useWorkspaceAuth();
  const { t } = useTranslation();
  if (!ready) return <p>{t("operational.loading")}</p>;
  if (!user) return <div className="space-y-5">
    <h1 className="text-2xl font-semibold">{t("operational.signIn")}</h1>
    <p className="max-w-xl text-muted-foreground">{t("operational.termsNote")}</p>
    <SignInControls />
    <Button variant="link" asChild><Link to="/">{t("common.goHome")}</Link></Button>
  </div>;
  return children;
}
