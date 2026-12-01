import { Link } from "@tanstack/react-router";
import { Bot, Camera, ClipboardCheck, FileCheck2, FileText, Fingerprint, Globe2, MapPin, Network, PackageCheck, Search, ShieldCheck, Store, Truck, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Band, Checklist, EarlyAccessButton, Feature, Flow, Note, PageHero, ParticipantLinks } from "./PublicSections";
import { businessCases, innovations, productSystems, stages } from "./page-data";

export function ProductPage() {
  const { t } = useTranslation();
  const systemIcons = [Bot, Network, FileCheck2, ShieldCheck];
  const innovationIcons = [FileText, Fingerprint, Users, ClipboardCheck, Bot];
  return <PublicLayout>
    <PageHero page="product" primary={<Button asChild variant="accent" size="lg"><Link to="/requester">{t("pages.product.ctaPrimary")}<ArrowIcon /></Link></Button>}>
      <p className="mt-5 max-w-xl text-sm text-navy-foreground">{t("landing.hero.previewNote")}</p>
    </PageHero>
    <Band title={t("pages.product.whatTitle")}><div className="grid gap-6 md:grid-cols-2"><p className="text-lg leading-relaxed">{t("pages.product.whatBody")}</p><p className="leading-relaxed text-muted-foreground">{t("pages.product.whatBody2")}</p></div></Band>
    <Band tone="surface" title={t("pages.product.systemsTitle")}><div className="grid gap-4 sm:grid-cols-2">{productSystems.map((key, i) => <Feature key={key} icon={systemIcons[i] ?? Bot} title={t(`pages.product.systems.${key}.name`)} body={t(`pages.product.systems.${key}.body`)} status={t("pages.common.inDesign")} />)}</div></Band>
    <Band title={t("pages.product.flowTitle")}><Flow items={(["request", "agent", "network", "human", "verify", "trust", "result"] as const).map(k => t(`pages.product.flow.${k}`))} /></Band>
    <Band tone="surface" title={t("pages.product.innovationsTitle")}>
      <p className="mb-6 max-w-2xl leading-relaxed text-muted-foreground">{t("pages.product.innovationsBody")}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{innovations.map((key, i) => <Feature key={key} icon={innovationIcons[i] ?? Bot} title={t(`pages.product.innovations.${key}.name`)} body={t(`pages.product.innovations.${key}.body`)} status={t(key === "api" ? "pages.common.planned" : "pages.common.inDesign")} />)}</div>
      <div className="mt-6"><Note><strong>{t("pages.common.available")}:</strong> {t("landing.hero.previewNote")} {t("landing.agents.notice")}</Note></div>
    </Band>
    <Band title={t("pages.product.benefitsTitle")}><Checklist items={(["ai", "intl", "ecommerce", "logistics", "research", "small", "pioneers"] as const).map(k => t(`pages.product.benefits.${k}`))} /></Band>
    <Band tone="surface" title={t("pages.product.finalTitle")}><p className="mb-6 text-muted-foreground">{t("pages.product.finalBody")}</p><ParticipantLinks /></Band>
  </PublicLayout>;
}
function ArrowIcon() { return <Globe2 className="size-4" aria-hidden />; }

export function HowPage() {
  const { t } = useTranslation();
  return <PublicLayout>
    <PageHero page="how"><div className="mt-5 max-w-2xl"><Note dark>{t("pages.how.notice")}</Note></div></PageHero>
    <Band title={t("pages.how.stagesTitle")}>
      <ol className="grid gap-8 md:grid-cols-2">{stages.map((key, i) => <li key={key} className="flex gap-4 border-t pt-5"><span className="font-mono text-2xl text-teal-strong">0{i+1}</span><div className="min-w-0"><h3 className="text-xl font-semibold">{t(`pages.how.stages.${key}.title`)}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{t(`pages.how.stages.${key}.body`)}</p>{key === "structure" && <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{(["description", "location", "skills", "deadline", "evidence", "acceptance"] as const).map(k => <li key={k} className="border-s-2 border-teal ps-3">{t(`pages.how.specFields.${k}`)}</li>)}</ul>}</div></li>)}</ol>
    </Band>
    <Band tone="surface" title={t("pages.how.contractTitle")}><p className="max-w-3xl text-lg leading-relaxed">{t("pages.how.contractBody")}</p></Band>
    <Band title={t("pages.how.evidenceTitle")}><p className="mb-8 max-w-3xl leading-relaxed text-muted-foreground">{t("pages.how.evidenceBody")}</p><Checklist items={(["photos", "documents", "observations", "timestamps", "location", "review"] as const).map(k => t(`pages.how.evidenceItems.${k}`))} /><div className="mt-8"><Note>{t("pages.how.signalsNote")}</Note></div></Band>
    <Band tone="navy" title={t("pages.how.trustTitle")}><p className="max-w-3xl leading-relaxed text-navy-muted">{t("pages.how.trustBody")}</p><p className="mt-5 max-w-3xl text-sm text-navy-muted">{t("landing.trust.disclaimer")}</p></Band>
    <Band title={t("pages.how.participantsTitle")}><ParticipantLinks /></Band>
    <Band tone="surface" title={t("pages.how.finalTitle")}><Button asChild><Link to="/product">{t("nav.product")}<ArrowIcon /></Link></Button></Band>
  </PublicLayout>;
}

export function BusinessesPage() {
  const { t } = useTranslation();
  const icons = [Store, Search, Truck, PackageCheck, Globe2, MapPin];
  return <PublicLayout>
    <PageHero page="businesses" primary={<EarlyAccessButton page="businesses" dark />}><p className="mt-5 max-w-xl text-sm">{t("pages.businesses.earlyNote")}</p></PageHero>
    <Band title={t("pages.businesses.problemTitle")}><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{t("pages.businesses.problemBody")}</p></Band>
    <Band tone="surface" title={t("pages.businesses.useCasesTitle")}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{businessCases.map((key, i) => <Feature key={key} icon={icons[i] ?? Store} title={t(`pages.businesses.useCases.${key}.title`)} body={t(`pages.businesses.useCases.${key}.body`)} />)}</div></Band>
    <Band title={t("pages.businesses.flowTitle")}><Flow items={(["request", "requirements", "execution", "verification", "report"] as const).map(k => t(`pages.businesses.flow.${k}`))} /></Band>
    <Band tone="surface" title={t("pages.businesses.advantagesTitle")}><Checklist items={(["distributed", "structured", "reporting", "workflows", "auditable", "agents"] as const).map(k => t(`pages.businesses.advantages.${k}`))} /></Band>
    <Band title={t("pages.businesses.exampleTitle")}>
      <p className="font-mono text-xs text-teal-strong">{t("pages.common.illustrative")}</p>
      <blockquote className="mt-4 max-w-3xl border-s-4 border-teal ps-5 text-2xl font-medium leading-relaxed">“{t("pages.businesses.exampleRequest")}”</blockquote>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div><h3 className="text-lg font-semibold">{t("pages.businesses.example.specTitle")}</h3><dl className="mt-4 divide-y">{(["mode", "sites", "deadline", "language"] as const).map(k => <div key={k} className="grid grid-cols-2 gap-4 py-3 text-sm"><dt className="text-muted-foreground">{t(`pages.businesses.example.${k}`)}</dt><dd>{t(`pages.businesses.example.${k}Value`)}</dd></div>)}</dl></div>
        <div><h3 className="text-lg font-semibold">{t("pages.businesses.example.evidenceTitle")}</h3><ul className="mt-4 space-y-4">{(["ev1", "ev2", "ev3", "ev4"] as const).map(k => <li key={k} className="flex gap-3 text-sm"><Camera className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden />{t(`pages.businesses.example.${k}`)}</li>)}</ul></div>
      </div>
    </Band>
    <Band tone="navy" title={t("pages.businesses.earlyTitle")}><p className="mb-6 max-w-2xl leading-relaxed text-navy-muted">{t("pages.businesses.earlyBody")}</p><EarlyAccessButton page="businesses" dark /><p className="mt-4 text-sm text-navy-muted">{t("pages.businesses.earlyNote")}</p></Band>
    <Band title={t("pages.businesses.finalTitle")}><Button asChild variant="outline"><Link to="/how-it-works">{t("pages.businesses.ctaSecondary")}</Link></Button></Band>
  </PublicLayout>;
}

export function PioneersPage() {
  const { t } = useTranslation();
  return <PublicLayout>
    <PageHero page="pioneers" primary={<EarlyAccessButton page="pioneers" dark />}><p className="mt-5 text-sm">{t("pages.pioneers.finalNote")}</p></PageHero>
    <Band title={t("pages.pioneers.whoTitle")}><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{t("pages.pioneers.whoBody")}</p></Band>
    <Band tone="surface" title={t("pages.pioneers.workTitle")}><Checklist items={(["business", "inspection", "photo", "delivery", "research", "field", "local"] as const).map(k => t(`pages.pioneers.work.${k}`))} /></Band>
    <Band title={t("pages.pioneers.flowTitle")}><Flow items={(["discover", "review", "accept", "execute", "submit", "verify", "record"] as const).map(k => t(`pages.pioneers.flow.${k}`))} /><p className="mt-6 text-sm text-muted-foreground">{t("pages.how.notice")}</p></Band>
    <Band tone="surface" title={t("pages.pioneers.goodTitle")}><Checklist items={(["reliability", "honesty", "detail", "timely", "evidence", "communication"] as const).map(k => t(`pages.pioneers.good.${k}`))} /></Band>
    <Band title={t("pages.pioneers.trustTitle")}><Checklist items={(["history", "evidence", "deadlines", "review", "disputes", "records"] as const).map(k => t(`pages.pioneers.trust.${k}`))} /><p className="mt-8 max-w-3xl leading-relaxed text-muted-foreground">{t("pages.how.trustBody")}</p></Band>
    <Band tone="navy" title={t("pages.pioneers.piTitle")}><p className="max-w-2xl text-lg leading-relaxed text-navy-muted">{t("pages.pioneers.piBody")}</p><div className="mt-8 max-w-3xl"><Note dark><h3 className="font-semibold">{t("pages.pioneers.piStatus")}</h3><ul className="mt-3 list-disc space-y-2 ps-5">{(["registration", "auth", "payments", "payouts"] as const).map(k => <li key={k}>{t(`pages.pioneers.piFacts.${k}`)}</li>)}</ul></Note></div></Band>
    <Band title={t("pages.pioneers.finalTitle")}><EarlyAccessButton page="pioneers" /><p className="mt-4 text-sm text-muted-foreground">{t("pages.pioneers.finalNote")}</p></Band>
  </PublicLayout>;
}
