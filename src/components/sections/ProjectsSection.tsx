"use client";

import {
  BarChart3,
  CloudDownload,
  Database,
  ExternalLink,
  FileSpreadsheet,
  GitBranch,
  PawPrint,
  ShieldCheck,
  TerminalSquare,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import type { MouseEvent } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { studyProjects, type StudyProject } from "@/data/projects";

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

function ProjectCard({ project, index }: { project: StudyProject; index: number }) {
  const Icon = projectIcons[project.icon];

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
              {project.category}
            </span>
            <span className="mt-1 block font-mono text-xs text-slate-700">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-slate-100">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechBadge key={tag} className="px-2.5 py-1 text-[10px]">
              {tag}
            </TechBadge>
          ))}
        </div>
        {(project.github || project.demo) && (
          <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-300/20 hover:text-blue-200"
              >
                <GitBranch size={15} /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-300/20 hover:text-blue-200"
              >
                <ExternalLink size={15} /> Demo
              </a>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projetos-estudo" className="section-atmosphere section-atmosphere-cyan py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Estudo aplicado"
          title="Projetos de estudo e prática"
          description="Projetos acadêmicos e pessoais usados para consolidar lógica, desenvolvimento, bancos de dados, automação e tratamento de dados."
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
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
