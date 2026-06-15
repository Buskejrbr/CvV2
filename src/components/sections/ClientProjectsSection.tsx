"use client";

import {
  ArrowUpRight,
  Check,
  HeartPulse,
  Landmark,
  MonitorSmartphone,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { clientProjects } from "@/data/projects";

const visualStyles = {
  health: {
    icon: HeartPulse,
    accent: "text-emerald-200",
    iconBackground: "border-emerald-300/15 bg-emerald-400/10",
    glow: "bg-emerald-400/15",
    browser: "from-[#173629] via-[#12281f] to-[#07110d]",
    line: "bg-emerald-200/70",
    surface: "bg-[#dce7cf]",
  },
  legal: {
    icon: Landmark,
    accent: "text-amber-200",
    iconBackground: "border-amber-300/15 bg-amber-400/10",
    glow: "bg-amber-400/10",
    browser: "from-[#163245] via-[#102735] to-[#07131b]",
    line: "bg-amber-200/70",
    surface: "bg-[#d9c49a]",
  },
};

function ProjectPreview({ project }: { project: (typeof clientProjects)[number] }) {
  const style = visualStyles[project.visual];
  const PreviewIcon = style.icon;

  return (
    <div className={`relative min-h-64 overflow-hidden bg-gradient-to-br ${style.browser} sm:min-h-72`}>
      <div className={`absolute -right-12 -top-12 size-56 rounded-full ${style.glow} blur-[70px]`} />
      <div className="absolute inset-x-5 top-5 flex h-9 items-center gap-2 rounded-t-xl border border-white/10 bg-black/20 px-3 backdrop-blur">
        <span className="size-1.5 rounded-full bg-red-300/60" />
        <span className="size-1.5 rounded-full bg-amber-300/60" />
        <span className="size-1.5 rounded-full bg-emerald-300/60" />
        <span className="ml-2 truncate font-mono text-[9px] text-white/35">{project.url}</span>
      </div>
      <div className="absolute inset-x-5 bottom-5 top-14 overflow-hidden rounded-b-xl border-x border-b border-white/10 bg-white/[0.035] p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`size-7 rounded-lg ${style.surface} opacity-90`} />
            <span className="h-1.5 w-20 rounded-full bg-white/60" />
          </div>
          <div className="flex gap-2">
            <span className="h-1 w-8 rounded-full bg-white/20" />
            <span className="h-1 w-8 rounded-full bg-white/20" />
            <span className="h-1 w-8 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="mt-12 max-w-[75%]">
          <span className={`block h-1.5 w-20 rounded-full ${style.line}`} />
          <span className="mt-4 block h-4 w-full rounded-full bg-white/85" />
          <span className="mt-2 block h-4 w-4/5 rounded-full bg-white/85" />
          <span className="mt-4 block h-1.5 w-full rounded-full bg-white/20" />
          <span className="mt-2 block h-1.5 w-5/6 rounded-full bg-white/15" />
          <span className={`mt-6 block h-8 w-28 rounded-full ${style.surface}`} />
        </div>
        <div className="absolute bottom-[-2rem] right-[-1rem] size-36 rounded-full border border-white/10 bg-white/[0.04]" />
        <div className="absolute bottom-4 right-5 grid size-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.06]">
          <PreviewIcon size={26} className={style.accent} />
        </div>
      </div>
    </div>
  );
}

function ClientProjectCard({ project, index }: { project: (typeof clientProjects)[number]; index: number }) {
  const reduceMotion = useReducedMotion();
  const t = useTranslations("ClientProjects");
  const style = visualStyles[project.visual];
  const Icon = style.icon;
  const highlights = t.raw(`projects.${project.id}.highlights`) as string[];
  const tags = t.raw(`projects.${project.id}.tags`) as string[];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 36, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay: index * 0.1 }}
      className="client-project-card group relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#080d18]/90 shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
      data-cursor
    >
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <ProjectPreview project={project} />
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`grid size-11 place-items-center rounded-2xl border ${style.iconBackground} ${style.accent}`}>
                <Icon size={20} />
              </span>
              <div>
                <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${style.accent}`}>
                  {t(`projects.${project.id}.category`)}
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">
                  {project.title}
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-blue-300/15 bg-blue-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-100">
              {t("real")}
            </span>
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-400 sm:text-base">
            {t(`projects.${project.id}.description`)}
          </p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <span key={highlight} className="flex items-center gap-2 text-xs text-slate-300">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-blue-500/10 text-blue-300">
                  <Check size={12} />
                </span>
                {highlight}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <TechBadge key={tag} className="px-2.5 py-1 text-[10px]">
                {tag}
              </TechBadge>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-5">
            <span className="hidden items-center gap-2 text-xs text-slate-600 sm:flex">
              <MonitorSmartphone size={14} />
              {t("delivery")}
            </span>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-100"
            >
              {t("view")} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ClientProjectsSection() {
  const t = useTranslations("ClientProjects");

  return (
    <section id="projetos" className="section-atmosphere section-atmosphere-purple py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />
        <div className="space-y-6">
          {clientProjects.map((project, index) => (
            <ClientProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
