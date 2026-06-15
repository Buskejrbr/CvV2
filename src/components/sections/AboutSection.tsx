import { CheckCircle2, GraduationCap } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutHighlights } from "@/data/content";

export function AboutSection() {
  return (
    <section id="sobre" className="section-atmosphere section-atmosphere-purple py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Sobre mim"
          title="Curiosidade, prática e uma carreira sendo construída."
        />
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <GlassCard className="h-full p-6 sm:p-9">
              <div className="mb-7 grid size-12 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                <GraduationCap size={23} />
              </div>
              <div className="space-y-5 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
                <p>
                  Sou estudante de Análise e Desenvolvimento de Sistemas, com as matérias
                  concluídas e pendência apenas dos projetos de extensão. Tenho interesse em
                  software, back-end, cloud, dados e automações.
                </p>
                <p>
                  Minhas principais preferências hoje são C# e Python, mas estou aberto a uma
                  oportunidade de estágio ou júnior que me ajude a evoluir e entender com mais
                  clareza qual caminho seguir.
                </p>
                <p>
                  Também tenho prática com projetos web usando HTML, CSS e, de forma
                  complementar, React, Next.js, TypeScript e Tailwind CSS. Já usei essa
                  base para entregar sites institucionais a negócios locais, sempre com
                  foco em clareza, responsividade e evolução contínua.
                </p>
              </div>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-3">
            {aboutHighlights.map((highlight, index) => (
              <GlassCard
                key={highlight}
                className="flex items-center gap-4 rounded-2xl px-5 py-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  <CheckCircle2 size={17} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-200">{highlight}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
              </GlassCard>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
