"use client";

import { motion } from "motion/react";
import { Braces, CloudCog, Code2, Database, Wrench } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/skills";

const groupIcons = [Code2, Database, Braces, Wrench];

const badgeColor = {
  Foco: "border-blue-400/15 bg-blue-400/[0.08] text-blue-200",
  Estudando: "border-amber-400/15 bg-amber-400/[0.07] text-amber-200",
  Complementar: "border-purple-400/15 bg-purple-400/[0.07] text-purple-200",
  Prática: "border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-200",
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-atmosphere section-atmosphere-slate relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/3 -z-10 h-80 bg-blue-600/[0.035] blur-3xl" />
      <div className="section-shell">
        <SectionHeader
          eyebrow="Conhecimentos"
          title="Tecnologias que fazem parte da minha jornada."
          description="Níveis honestos, baseados no contato prático e no momento atual de estudo. O objetivo aqui é mostrar direção, não prometer domínio absoluto."
        />

        <div className="space-y-12">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = groupIcons[groupIndex] ?? CloudCog;
            return (
              <div key={group.title}>
                <motion.div
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="mb-5 flex items-center gap-3"
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                    <GroupIcon size={19} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                      {group.eyebrow}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-100">{group.title}</h3>
                  </div>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.055 } },
                  }}
                  className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 },
                      }}
                    >
                      <GlassCard className="h-full rounded-2xl p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="grid size-9 place-items-center rounded-xl bg-white/[0.04] text-blue-300">
                            <Code2 size={16} />
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${badgeColor[skill.badge]}`}
                          >
                            {skill.badge}
                          </span>
                        </div>
                        <h4 className="mt-5 font-semibold text-slate-100">{skill.name}</h4>
                        <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                          {skill.description}
                        </p>
                        <div className="mt-5 flex items-center gap-1.5" aria-label={`Nível ${skill.level} de 5`}>
                          {[1, 2, 3, 4, 5].map((level) => (
                            <span
                              key={level}
                              className={`h-1.5 flex-1 rounded-full ${
                                level <= skill.level ? "bg-blue-400/80" : "bg-white/[0.06]"
                              }`}
                            />
                          ))}
                          <span className="ml-2 font-mono text-[10px] text-slate-600">
                            {skill.level}/5
                          </span>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
