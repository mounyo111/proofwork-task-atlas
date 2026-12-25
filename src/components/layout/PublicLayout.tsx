import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { earlyAccessHref } from "@/components/public/contact";
import { SignOutButton, useWorkspaceAuth } from "@/components/workspace/Auth";

const PUBLIC_LINKS = [
  { to: "/product", key: "product" },
  { to: "/how-it-works", key: "howItWorks" },
  { to: "/businesses", key: "businesses" },
  { to: "/pioneers", key: "pioneers" },
  { to: "/ai-agents", key: "aiAgents" },
] as const;

export function PublicHeader() {
  const { t } = useTranslation();
  const { user } = useWorkspaceAuth();
  const [open, setOpen] = useState(false);
  return (
  <header className="sticky top-0 z-40 border-b border-[#D8D0C3] bg-[#F4F1EA]/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:flex sm:px-6">
        <Link to="/" aria-label="ProofWork" className="min-w-0 shrink-0">
          <Logo tone="light" />
        </Link>
        <nav className="hidden min-w-0 items-center gap-1 xl:flex">
          {PUBLIC_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-2 py-2 text-sm text-[#493A60] transition-colors hover:text-[#351078] data-[status=active]:text-[#351078]"
            >
              {t(`nav.${l.key}`)}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex shrink-0 items-center gap-2">
          <LanguageSwitcher tone="light" />
          <Button
  asChild
  variant="outline"
  size="sm"
  className="hidden sm:inline-flex border-[#D8D0C3] bg-transparent text-[#172B4D] hover:bg-[#EAE4D9] hover:text-[#159E9A]"
>
  <Link to={user ? "/requester/settings" : "/sign-in"}>
    {t(user ? "nav.account" : "nav.signIn")}
  </Link>
</Button>
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex border-[#D8D0C3] text-[#351078] hover:bg-[#EAE4D9]">
            <Link to="/requester">{t("nav.getStarted")}</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-[#D8D0C3] text-[#351078] hover:bg-[#EAE4D9] xl:hidden" aria-label={t("common.menu")}>
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-start">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-4">
                {PUBLIC_LINKS.map((l) => (
                  <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-sm hover:bg-muted">
                    {t(`nav.${l.key}`)}
                  </Link>
                ))}
                <Link to={user ? "/requester/settings" : "/sign-in"} onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-sm hover:bg-muted">
                  {t(user ? "nav.account" : "nav.signIn")}
                </Link>
                <SignOutButton />
                <Button asChild variant="default" className="mt-2">
                  <Link to="/requester" onClick={() => setOpen(false)}>{t("nav.getStarted")}</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Soon({ label, status }: { label: string; status: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {label}
      <span className="rounded border border-navy-border px-1.5 py-0.5 font-mono text-[10px] uppercase">{status}</span>
    </span>
  );
}

export function PublicFooter() {
  const { t } = useTranslation();
  const link = "hover:text-navy-foreground";
  return (
    <footer className="border-t border-navy-border bg-navy text-navy-muted">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src="/proofwork_footer_logo_ivory.png"
            alt="ProofWork — Plan, Collaborate, Get It Done"
            width={1792}
            height={1024}
            loading="eager"
            className="block h-20 w-auto max-w-full object-contain object-left"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t("brand.principle")}</p>
        </div>
        <div>
          <h2 className="eyebrow text-navy-foreground">{t("footer.platform")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/product" className={link}>{t("nav.product")}</Link></li>
            <li><Link to="/how-it-works" className={link}>{t("nav.howItWorks")}</Link></li>
            <li><Link to="/ai-agents" className={link}>{t("nav.developers")}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-navy-foreground">{t("footer.network")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/businesses" className={link}>{t("nav.businesses")}</Link></li>
            <li><Link to="/pioneers" className={link}>{t("nav.pioneers")}</Link></li>
            <li><Link to="/ai-agents" className={link}>{t("nav.aiAgents")}</Link></li>
            <li><Link to="/sign-in" className={link}>{t("nav.signIn")}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-navy-foreground">{t("footer.company")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Soon label={t("nav.about")} status={t("footer.soon")} /></li>
            <li><a className={link} href={earlyAccessHref(t("pages.common.emailSubject"), t("pages.common.emailBody"))}>{t("nav.contact")}</a></li>
            <li><Link to="/privacy" className={link}><Soon label={t("nav.privacy")} status={t("footer.draft")} /></Link></li>
            <li><Link to="/terms" className={link}><Soon label={t("nav.terms")} status={t("footer.draft")} /></Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-border">
        <p className="mx-auto max-w-6xl px-4 py-4 font-mono text-xs sm:px-6">{t("footer.rights", { year: 2026 })}</p>
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}

/** Standard header band for secondary public pages. */
export function PublicPageHero({ eyebrow, title, body }: { eyebrow?: string; title: string; body: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {eyebrow ? <p className="eyebrow text-teal">{eyebrow}</p> : null}
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-muted sm:text-lg">{body}</p>
      </div>
    </section>
  );
}
