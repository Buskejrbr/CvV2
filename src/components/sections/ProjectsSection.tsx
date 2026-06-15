"use client";

import {
  BarChart3,
  CloudDownload,
  Database,
  FileSpreadsheet,
  PawPrint,
  ShieldCheck,
  TerminalSquare,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import type { MouseEvent } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { studyProjects } from "@/data/projects";

const projectIcons = {
  paw: PawPrint,
  database: Database,
  shield: ShieldCheck,
  file: FileSpreadsheet,
  terminal: TerminalSquare,
  cloud: CloudDownload,
  chart: BarChart3,
  workflow: Workflow,
};

function ProjectCard({ project, index }: { project: (typeof studyProjects)[number]; index: number }) {
  const Icon = projectIcons[project.icon];
  const t = useTranslations("StudyProjects");
  const tags = t.raw(`projects.${project.id}.tags`) as string[];

  function handleSpotlight(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.55 }}
      className="h-full [perspective:900px]"
    >
      <GlassCard
        onMouseMove={handleSpotlight}
        data-cursor
        className="project-card group flex h-full flex-col p-6"
      >
        <div className="flex items-start justify-between">
          <div className="grid size-12 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-2">
            <Icon size={22} />
          </div>
          <div className="text-right">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-blue-300/70">
              {t(`projects.${project.id}.category`)}
            </span>
            <span className="mt-1 block font-mono text-xs text-slate-700">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-slate-100">{t(`projects.${project.id}.title`)}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{t(`projects.${project.id}.description`)}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <TechBadge key={tag} className="px-2.5 py-1 text-[10px]">
              {tag}
            </TechBadge>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  const t = useTranslations("StudyProjects");

  return (
    <section id="projetos-estudo" className="section-atmosphere section-atmosphere-cyan py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.11 } },
          }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {studyProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
