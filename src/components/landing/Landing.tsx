import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Building2, Check, Compass, FileCheck2, Globe2, MapPin, Scale, ShieldCheck, Users, Workflow } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { EarlyAccessButton } from "@/components/public/PublicSections";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return <p className={`eyebrow ${dark ? "text-teal" : "text-teal-strong"}`}>{children}</p>;
}

export function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className={`${wrap} relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center`}>
        <div className="min-w-0">
          <Eyebrow dark>{t("landing.hero.eyebrow")}</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {t("landing.hero.titleA")}
            <br />
            <span className="text-teal">{t("landing.hero.titleB")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-muted sm:text-lg">{t("landing.hero.body")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg" className="h-auto min-h-11 whitespace-normal py-3"><Link to="/businesses">{t("landing.hero.ctaRequest")}<ArrowRight aria-hidden /></Link></Button>
            <Button asChild variant="on-navy" size="lg" className="h-auto min-h-11 whitespace-normal py-3"><Link to="/pioneers">{t("landing.hero.ctaPioneer")}</Link></Button>
          </div>
          <p className="mt-5 font-mono text-xs text-navy-muted">{t("landing.hero.previewNote")}</p>
        </div>
        <FlowVisual />
      </div>
    </section>
  );
}

function FlowVisual() {
  const { t } = useTranslation();
  const v = (k: string) => t(`landing.visual.${k}` as never);
  const stage = "rounded-lg border border-navy-border bg-navy/60 p-4";
  return (
    <figure aria-label={v("label")} className="min-w-0 rounded-xl border border-navy-border bg-navy-border/20 p-4 sm:p-5">
      <figcaption className="mb-3 font-mono text-[11px] uppercase tracking-wider text-navy-muted">{v("sample")}</figcaption>
      <ol className="space-y-3 text-sm">
        <li className={stage}>
          <p className="eyebrow text-teal">01 · {v("stageTask")}</p>
          <p className="mt-2 font-medium">{v("task")}</p>
          <p className="mt-1 text-xs text-navy-muted">{v("agent")} · {v("mode")}</p>
        </li>
        <li className={stage}>
          <p className="eyebrow text-teal">02 · {v("stageHuman")}</p>
          <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2"><p className="flex min-w-0 items-start gap-2"><MapPin className="size-4 shrink-0 text-teal" aria-hidden />{v("pioneer")}</p><span className="max-w-24 rounded bg-teal/15 px-2 py-0.5 text-xs text-teal">{v("onSite")}</span></div>
        </li>
        <li className={stage}>
          <p className="eyebrow text-teal">03 · {v("stageEvidence")}</p>
          <ul className="mt-2 grid gap-1 text-xs text-navy-muted sm:grid-cols-2">
            {["checkPhoto", "checkLocation", "checkTime", "checkReview"].map((k) => (
              <li key={k} className="flex items-center gap-1.5"><Check className="size-3.5 text-teal" aria-hidden />{v(k)}</li>
            ))}
          </ul>
        </li>
        <li className={stage}>
          <p className="eyebrow text-teal">04 · {v("stageResult")}</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs">
            <dt className="text-navy-muted">{v("resultOpen")}</dt><dd className="text-teal">{v("yes")}</dd>
            <dt className="text-navy-muted">{v("resultStock")}</dt><dd className="text-teal">{v("yes")}</dd>
            <dt className="col-span-2 text-navy-muted">{v("resultEvidence")}</dt>
          </dl>
        </li>
      </ol>
    </figure>
  );
}

export function Problem() {
  const { t } = useTranslation();
  const ex = ["business", "availability", "location", "observations", "digital"] as const;
  return (
    <section className={`${wrap} grid gap-10 py-20 lg:grid-cols-2`}>
      <div>
        <Eyebrow>{t("landing.problem.eyebrow")}</Eyebrow>
        <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.problem.title")}</h2>
        <p className="mt-5 leading-relaxed text-muted-foreground">{t("landing.problem.body")}</p>
      </div>
      <div className="rounded-xl border bg-card p-6 shadow-card">
        <h3 className="text-sm font-semibold">{t("landing.problem.examplesTitle")}</h3>
        <ul className="mt-4 divide-y">
          {ex.map((k) => (
            <li key={k} className="flex items-center gap-3 py-3 text-sm"><span className="size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />{t(`landing.problem.examples.${k}`)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowSteps() {
  const { t } = useTranslation();
  const steps = ["request", "match", "execute", "verify"] as const;
  return (
    <section className="border-y bg-surface">
      <div className={`${wrap} py-20`}>
        <Eyebrow>{t("landing.how.eyebrow")}</Eyebrow>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.how.title")}</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((k, i) => (
            <li key={k} className="rounded-xl border bg-card p-5 shadow-card">
              <span className="font-mono text-xs text-teal-strong">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{t(`landing.how.steps.${k}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`landing.how.steps.${k}.body`)}</p>
            </li>
          ))}
        </ol>
        <Link to="/how-it-works" className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-teal-strong hover:underline">
          {t("landing.how.more")}<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

export function Network() {
  const { t } = useTranslation();
  const cards = [
    { k: "businesses", to: "/businesses", icon: Building2, items: ["create", "reach", "define", "monitor", "receive"] },
    { k: "pioneers", to: "/pioneers", icon: Compass, items: ["discover", "see", "complete", "build", "track"] },
  ] as const;
  return (
    <section className={`${wrap} py-20`}>
      <Eyebrow>{t("landing.network.eyebrow")}</Eyebrow>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.network.title")}</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {cards.map(({ k, to, icon: Icon, items }) => (
          <article key={k} className="flex flex-col rounded-xl border bg-card p-6 shadow-card">
            <Icon className="size-6 text-teal-strong" aria-hidden />
            <h3 className="mt-4 text-xl font-semibold">{t(`landing.network.${k}.title`)}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t(`landing.network.${k}.body`)}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {items.map((i) => (
                <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden />{t(`landing.network.${k}.items.${i}` as never)}</li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-6 self-start"><Link to={to}>{t(`landing.network.${k}.cta`)}</Link></Button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Agents() {
  const { t } = useTranslation();
  const pts = ["structured", "geo", "evidence", "results"] as const;
  return (
    <section className="bg-navy text-navy-foreground">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-2 lg:items-center`}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow dark>{t("landing.agents.eyebrow")}</Eyebrow>
            <span className="rounded-full border border-navy-border px-2 py-0.5 font-mono text-[11px] text-navy-muted">{t("landing.agents.status")}</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.agents.title")}</h2>
          <p className="mt-5 leading-relaxed text-navy-muted">{t("landing.agents.body")}</p>
          <ul className="mt-6 space-y-2 text-sm">
            {pts.map((k) => <li key={k} className="flex gap-2"><Bot className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />{t(`landing.agents.points.${k}`)}</li>)}
          </ul>
          <Button asChild variant="on-navy" className="mt-8"><Link to="/ai-agents">{t("landing.agents.cta")}</Link></Button>
        </div>
        <AgentCode />
      </div>
    </section>
  );
}

export function AgentCode() {
  const { t } = useTranslation();
  const code = `{
  "type": "physical",
  "location": { "lat": -1.2841, "lng": 36.8233, "radius_km": 2 },
  "instructions": "Confirm the pharmacy is open",
  "evidence": ["photo:storefront", "note"],
  "deadline": "2026-12-01T17:00:00Z"
}`;
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-navy-border bg-navy-border/20">
      <figcaption className="border-b border-navy-border px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-navy-muted">{t("landing.agents.codeLabel")}</figcaption>
      <pre dir="ltr" className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-navy-foreground"><code>{code}</code></pre>
      <p className="border-t border-navy-border px-4 py-3 text-xs text-navy-muted">{t("landing.agents.notice")}</p>
    </figure>
  );
}

export function Trust() {
  const { t } = useTranslation();
  const items = [
    { k: "location", icon: MapPin }, { k: "evidence", icon: FileCheck2 }, { k: "ai", icon: Workflow },
    { k: "human", icon: Users }, { k: "reliability", icon: Scale }, { k: "states", icon: ShieldCheck },
  ] as const;
  return (
    <section className={`${wrap} py-20`}>
      <Eyebrow>{t("landing.trust.eyebrow")}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.trust.title")}</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ k, icon: Icon }) => (
          <div key={k} className="rounded-xl border bg-card p-5">
            <Icon className="size-5 text-teal-strong" aria-hidden />
            <h3 className="mt-3 font-semibold">{t(`landing.trust.principles.${k}.title`)}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`landing.trust.principles.${k}.body`)}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded-lg border border-warning/30 bg-warning-soft px-4 py-3 text-sm">{t("landing.trust.disclaimer")}</p>
    </section>
  );
}

export function Geo() {
  const { t } = useTranslation();
  const modes = ["physical", "regional", "countrywide", "remote", "multi_location"] as const;
  return (
    <section className="border-y bg-surface">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-[1fr_1.2fr]`}>
        <div>
          <Eyebrow>{t("landing.geo.eyebrow")}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.geo.title")}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{t("landing.geo.body")}</p>
          <p className="mt-5 flex gap-2 text-sm text-muted-foreground"><Globe2 className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden />{t("landing.geo.notice")}</p>
        </div>
        <ul className="grid gap-3">
          {modes.map((m, i) => (
            <li key={m} className="flex items-start gap-4 rounded-xl border bg-card p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-soft font-mono text-xs text-teal-strong">{i + 1}</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{t(`executionMode.${m}` as never)}</p>
                <p className="text-sm text-muted-foreground">{t(`landing.geo.reach.${m}`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t } = useTranslation();
  return (
    <section className={`${wrap} py-20 text-center`}>
      <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{t("landing.final.title")}</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t("landing.final.body")}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <EarlyAccessButton page="businesses" />
        <EarlyAccessButton page="pioneers" />
      </div>
      <p className="mx-auto mt-5 max-w-xl text-sm text-muted-foreground">{t("pages.businesses.earlyNote")}</p>
    </section>
  );
}
