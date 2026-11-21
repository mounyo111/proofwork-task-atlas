import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "./LanguageSwitcher";

const PUBLIC_LINKS = [
  { to: "/product", key: "product" },
  { to: "/how-it-works", key: "howItWorks" },
  { to: "/businesses", key: "businesses" },
  { to: "/pioneers", key: "pioneers" },
] as const;

export function PublicHeader() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-navy-border bg-navy/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link to="/" aria-label="ProofWork">
          <Logo tone="light" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {PUBLIC_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm text-navy-muted transition-colors hover:text-navy-foreground data-[status=active]:text-navy-foreground"
            >
              {t(`nav.${l.key}`)}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <LanguageSwitcher tone="dark" />
          <Button asChild variant="on-navy" size="sm" className="hidden sm:inline-flex">
            <Link to="/sign-in">{t("nav.signIn")}</Link>
          </Button>
          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link to="/requester">{t("nav.openApp")}</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="on-navy" size="icon" className="border-0 md:hidden" aria-label={t("common.menu")}>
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
                <Link to="/sign-in" onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-sm hover:bg-muted">
                  {t("nav.signIn")}
                </Link>
                <Button asChild variant="default" className="mt-2">
                  <Link to="/requester" onClick={() => setOpen(false)}>{t("nav.openApp")}</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-navy-border bg-navy text-navy-muted">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t("brand.principle")}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {PUBLIC_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-navy-foreground">{t(`nav.${l.key}`)}</Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          <li><Link to="/sign-in" className="hover:text-navy-foreground">{t("nav.signIn")}</Link></li>
          <li><Link to="/privacy" className="hover:text-navy-foreground">{t("nav.privacy")}</Link></li>
          <li><Link to="/terms" className="hover:text-navy-foreground">{t("nav.terms")}</Link></li>
        </ul>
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
