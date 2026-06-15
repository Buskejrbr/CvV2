"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const localeMeta: Record<Locale, { short: string; flag: string }> = {
  pt: { short: "BR", flag: "fi-br" },
  en: { short: "EN", flag: "fi-us" },
  es: { short: "ES", flag: "fi-es" },
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Language");
  const pathname = usePathname();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  function changeLocale(nextLocale: Locale) {
    const hash = window.location.hash;
    router.replace(`${pathname}${hash}`, { locale: nextLocale });
    setOpen(false);
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={t("label")}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-blue-300/20 hover:bg-blue-400/[0.08]"
      >
        <span className={cn("fi rounded-sm", localeMeta[locale].flag)} aria-hidden="true" />
        {localeMeta[locale].short}
        <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            className="absolute right-0 top-12 z-50 min-w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#080d18]/95 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            {routing.locales.map((item) => (
              <button
                key={item}
                type="button"
                role="menuitemradio"
                aria-checked={item === locale}
                onClick={() => changeLocale(item)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span className={cn("fi rounded-sm", localeMeta[item].flag)} aria-hidden="true" />
                <span className="flex-1">{t(item)}</span>
                {item === locale && <Check size={14} className="text-blue-300" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
