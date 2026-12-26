import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useNavigate, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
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
      const result = await new Promise<Awaited<ReturnType<typeof pi.authenticate>>>((resolve, reject) => {
        const timeout = window.setTimeout(() => reject(new Error("Pi sign-in timed out. Open ProofWork in Pi Browser.")), 15000);
        pi.authenticate(["username"], () => {}).then(
          (value) => { window.clearTimeout(timeout); resolve(value); },
          (error) => { window.clearTimeout(timeout); reject(error); },
        );
      });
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
  const { t, i18n } = useTranslation();
  const isSwahili = i18n.language.toLowerCase().startsWith("sw");

  return <div className="max-w-sm space-y-3">
    <PiButton />
    <p className="text-sm text-muted-foreground">
      {isSwahili
        ? "Kwa kuingia kwa uhakika, fungua ProofWork ndani ya Pi Browser. Kuingia kwa Pi huenda kusifanye kazi kwenye Chrome."
        : "For reliable sign-in, open ProofWork in Pi Browser. Pi authentication may not work in Chrome."}
    </p>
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
