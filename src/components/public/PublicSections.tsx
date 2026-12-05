import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Info, Mail, type LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { publicPages, type PublicPage } from "./page-data";
import { earlyAccessHref } from "./contact";

export const contentWidth = "mx-auto max-w-6xl px-4 sm:px-6";
export function PageHero({ page, primary, children }: { page: PublicPage; primary?: ReactNode; children?: ReactNode }) {
  const { t } = useTranslation();
  return <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
    <img src={publicPages[page].image} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
    <div className="absolute inset-0 -z-10 bg-navy/80 sm:bg-navy/65 lg:bg-navy/45" aria-hidden />
    <div className={cn(contentWidth, "py-12 sm:py-16 lg:py-20")}>
      <p className="text-sm font-mono text-teal">ProofWork / {t(`pages.${page}.eyebrow`)}</p>
      <h1 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{t(`pages.${page}.title`)}</h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-foreground sm:text-lg">{t(`pages.${page}.body`)}</p>
      <div className="mt-7 flex max-w-2xl flex-wrap gap-3">
        {primary}
        {page !== "how" && <Button asChild variant="on-navy" size="lg" className="h-auto min-h-10 whitespace-normal text-start"><Link to="/how-it-works">{t(`pages.${page}.ctaSecondary`)}<ArrowRight aria-hidden /></Link></Button>}
      </div>
      {children}
    </div>
  </section>;
}
export function Band({ title, children, tone = "plain", className }: { title?: string; children: ReactNode; tone?: "plain" | "surface" | "navy"; className?: string }) {
  return <section className={cn(tone === "surface" && "border-y bg-surface", tone === "navy" && "bg-navy text-navy-foreground", className)}>
    <div className={cn(contentWidth, "py-12 sm:py-16")}>
      {title && <h2 className="mb-8 max-w-3xl text-2xl font-semibold leading-tight sm:text-3xl">{title}</h2>}
      {children}
    </div>
  </section>;
}
export function Note({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <div role="note" className={cn("flex items-start gap-3 rounded-lg border p-4 text-sm leading-relaxed", dark ? "border-navy-border bg-navy/80 text-navy-foreground" : "border-warning/25 bg-warning-soft")}><Info className="mt-0.5 size-4 shrink-0" aria-hidden /><div>{children}</div></div>;
}
export function Feature({ title, body, icon: Icon, status }: { title: string; body: string; icon: LucideIcon; status?: string }) {
  return <article className="min-w-0 rounded-lg border bg-card p-5 shadow-card">
    <div className="flex items-center justify-between gap-3"><Icon className="size-6 text-teal-strong" aria-hidden />{status && <span className="rounded border bg-surface px-2 py-1 text-xs text-muted-foreground">{status}</span>}</div>
    <h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
  </article>;
}
export function Checklist({ items }: { items: string[] }) {
  return <ul className="grid gap-4 sm:grid-cols-2">{items.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-1 size-4 shrink-0 text-teal-strong" aria-hidden /><span>{item}</span></li>)}</ul>;
}
export function Flow({ items }: { items: string[] }) {
  const { t } = useTranslation();
  return <ol aria-label={t("pages.common.flowLabel")} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{items.map((item, i) => <li key={item} className="relative flex min-w-0 items-center gap-3 border-b border-teal/30 py-4"><span className="font-mono text-sm text-teal-strong">{String(i + 1).padStart(2, "0")}</span><span className="flex-1 text-sm font-medium">{item}</span>{i < items.length - 1 && <><ArrowRight aria-hidden className="hidden size-4 shrink-0 text-teal-strong sm:block" /><ArrowDown aria-hidden className="size-4 shrink-0 text-teal-strong sm:hidden" /></>}</li>)}</ol>;
}
export function ParticipantLinks() {
  const { t } = useTranslation();
  return <div className="grid gap-4 md:grid-cols-3">{([
    { key: "businesses", to: "/businesses" }, { key: "pioneers", to: "/pioneers" }, { key: "agents", to: "/ai-agents" },
  ] as const).map(({ key, to }) => <Link key={key} to={to} className="group rounded-lg border bg-card p-5 text-card-foreground transition-colors hover:border-teal-strong"><h3 className="flex items-center justify-between gap-2 font-semibold">{t(`pages.how.participants.${key}.title`)}<ArrowRight className="size-4 text-teal-strong" aria-hidden /></h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`pages.how.participants.${key}.body`)}</p></Link>)}</div>;
}
export function EarlyAccessButton({ page, dark }: { page: "businesses" | "pioneers"; dark?: boolean }) {
  const { t } = useTranslation();
  return <Button asChild variant={dark ? "accent" : "default"} size="lg" className="h-auto min-h-11 max-w-full whitespace-normal py-3 text-start"><a href={earlyAccessHref(t(`pages.${page}.emailSubject`), t(`pages.${page}.emailBody`))}><Mail aria-hidden />{t(`pages.${page}.ctaPrimary`)}</a></Button>;
}
