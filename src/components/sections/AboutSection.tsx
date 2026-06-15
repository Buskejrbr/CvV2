import { CheckCircle2, GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutHighlightIds } from "@/data/content";

export function AboutSection() {
  const t = useTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section id="sobre" className="section-atmosphere section-atmosphere-purple py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
        />
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <GlassCard className="h-full p-6 sm:p-9">
              <div className="mb-7 grid size-12 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                <GraduationCap size={23} />
              </div>
              <div className="space-y-5 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-3">
            {aboutHighlightIds.map((highlight, index) => (
              <GlassCard
                key={highlight}
                className="flex items-center gap-4 rounded-2xl px-5 py-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  <CheckCircle2 size={17} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-200">{t(`highlights.${highlight}`)}</p>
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
