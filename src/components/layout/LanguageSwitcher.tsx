import { Check, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGES } from "@/i18n/languages";
import { usePreferredLanguage } from "@/i18n/use-preferred-language";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useTranslation();
  const { language, setLanguage } = usePreferredLanguage();
  const current = LANGUAGES.find((l) => l.code === language);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={tone === "dark" ? "on-navy" : "ghost"}
          size="sm"
          aria-label={t("common.language")}
          className={cn("gap-1.5", tone === "dark" && "border-0")}
        >
          <Languages aria-hidden />
          <span className="font-mono text-xs uppercase">{current?.code ?? "en"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs text-muted-foreground">{t("lingua.chooseLanguage")}</DropdownMenuLabel>
        {LANGUAGES.filter((l) => l.status === "available").map((l) => (
          <DropdownMenuItem key={l.code} onSelect={() => setLanguage(l.code)} className="justify-between">
            <span>{l.nativeName}</span>
            {l.code === language ? <Check className="size-4 text-teal-strong" aria-hidden /> : null}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">{t("lingua.planned")}</DropdownMenuLabel>
        {LANGUAGES.filter((l) => l.status === "planned").map((l) => (
          <DropdownMenuItem key={l.code} disabled className="justify-between">
            <span dir={l.dir}>{l.nativeName}</span>
            {l.dir === "rtl" ? <span className="text-[0.65rem] text-muted-foreground">RTL</span> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
