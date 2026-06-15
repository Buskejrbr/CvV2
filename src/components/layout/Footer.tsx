import { ArrowUpRight } from "lucide-react";
import { links } from "@/data/links";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-slate-300">João Vitor Buske</p>
          <p className="mt-1 text-xs">Aprendendo, construindo e evoluindo.</p>
        </div>
        <a
          href={links.site}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-blue-300"
        >
          devbuske.com <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
