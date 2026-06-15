import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { links } from "@/data/links";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-slate-400">{t("text")}</p>
        <a
          href={links.site}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-blue-300"
        >
          {t("site")} <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
