"use client";

import { motion } from "motion/react";
import { Gamepad2, Server, TerminalSquare, Waypoints } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { journey } from "@/data/content";

const icons = [Gamepad2, Server, TerminalSquare, Waypoints];

export function JourneySection() {
  return (
    <section id="jornada" className="section-atmosphere section-atmosphere-blue relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow="De onde veio a curiosidade"
          title="Minha história com tecnologia começou nos jogos."
          description="Antes de entender o que era programação, eu já explorava sistemas, configurações e scripts por curiosidade."
        />

        <div className="relative">
          <div className="absolute bottom-8 left-[1.45rem] top-8 w-px bg-gradient-to-b from-blue-400/0 via-blue-400/30 to-cyan-400/0 md:left-1/2" />
          <div className="space-y-5 md:space-y-0">
            {journey.map((item, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, delay: index * 0.06 }}
                  className={`relative grid md:grid-cols-2 md:py-6 ${
                    index % 2 ? "md:[&>div:first-child]:col-start-2" : ""
                  }`}
                >
                  <div
                    className={`pl-16 md:pl-0 ${
                      index % 2 ? "md:pl-12" : "md:pr-12"
                    }`}
                  >
                    <GlassCard className="p-5 sm:p-6">
                      <div className="mb-5 flex items-center justify-between">
                        <div className="grid size-11 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-xs text-slate-600">{item.step}</span>
                      </div>
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300/80">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-100">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
                    </GlassCard>
                  </div>
                  <span className="absolute left-[1.08rem] top-1/2 grid size-3 -translate-y-1/2 place-items-center rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.7)] md:left-1/2 md:-translate-x-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-3xl text-center text-base leading-7 text-slate-400 sm:text-lg"
        >
          Não sei tudo, e nem quero passar essa imagem. Estou construindo uma base sólida e
          usando projetos práticos para aprender de verdade e descobrir o caminho profissional
          que faz mais sentido para mim.
        </motion.p>
      </div>
    </section>
  );
}
