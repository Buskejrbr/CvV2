"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { links, navigation } from "@/data/links";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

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
      <nav className="section-shell flex h-16 items-center justify-between sm:h-20" aria-label="Navegação principal">
        <a href="#inicio" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl border border-blue-400/20 bg-blue-500/10 font-mono text-xs font-bold text-blue-200 transition-colors group-hover:bg-blue-500/20">
            JB
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-slate-100 sm:block">
            João Buske
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={links.resume}
            download
            className="hidden items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 transition-colors hover:bg-blue-500/20 sm:flex"
          >
            <Download size={15} />
            Currículo
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-200 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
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
                  {item.label}
                </a>
              ))}
              <a
                href={links.resume}
                download
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white sm:hidden"
              >
                <Download size={16} />
                Baixar currículo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
