"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { links, navigation } from "@/data/links";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const t = useTranslations("Navigation");

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#05070d]/70 shadow-[0_10px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl"
    >
      <nav className="section-shell flex h-16 items-center justify-between sm:h-20" aria-label={t("aria")}>
        <a href="#inicio" className="text-sm font-semibold tracking-[-0.02em] text-slate-100 transition-colors hover:text-blue-200 sm:text-base" onClick={() => setOpen(false)}>
          João Buske
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {t(item.id)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden lg:block" />
          <a
            href={links.resume}
            download
            className="hidden items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 transition-colors hover:bg-blue-500/20 sm:flex"
          >
            <Download size={15} />
            {t("resume")}
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-200 lg:hidden"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#070a12]/95 lg:hidden"
          >
            <div className="section-shell flex flex-col py-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/[0.05] py-3.5 text-sm text-slate-300 last:border-0"
                >
                  {t(item.id)}
                </a>
              ))}
              <LanguageSwitcher className="mt-4 self-start lg:hidden" />
              <a
                href={links.resume}
                download
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white sm:hidden"
              >
                <Download size={16} />
                {t("downloadResume")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
