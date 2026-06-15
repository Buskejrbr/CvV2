import { BookOpen, CloudCog, Clock3, GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { learningGroups } from "@/data/courses";

const statusColor = {
  completed: "bg-emerald-400/10 text-emerald-200 border-emerald-400/15",
  ongoing: "bg-blue-400/10 text-blue-200 border-blue-400/15",
  renew: "bg-amber-400/10 text-amber-200 border-amber-400/15",
  evaluation: "bg-purple-400/10 text-purple-200 border-purple-400/15",
};

export function CoursesSection() {
  const t = useTranslations("Learning");

  return (
    <section id="cursos" className="section-atmosphere section-atmosphere-blue py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />
        <div className="space-y-14">
          {learningGroups.map((group, groupIndex) => {
            const GroupIcon =
              group.id === "academic"
                ? GraduationCap
                : group.id === "practice"
                  ? CloudCog
                  : BookOpen;

            return (
              <div key={group.id}>
                <Reveal className="mb-5 flex items-start gap-4" delay={groupIndex * 0.04}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                    <GroupIcon size={20} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300/70">
                      {t(`groups.${group.id}.eyebrow`)}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-100">{t(`groups.${group.id}.title`)}</h3>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                      {t(`groups.${group.id}.description`)}
                    </p>
                  </div>
                </Reveal>
                <div className={`grid gap-4 ${group.items.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {group.items.map((item, index) => (
                    <Reveal key={item.id} delay={(index % 2) * 0.08}>
                      <GlassCard className="flex min-h-44 flex-col p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="grid size-11 place-items-center rounded-2xl bg-white/[0.04] text-blue-300">
                            {item.status === "ongoing" ? <Clock3 size={20} /> : <BookOpen size={20} />}
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${statusColor[item.status]}`}
                          >
                            {t(`statuses.${item.status}`)}
                          </span>
                        </div>
                        <h4 className="mt-5 text-base font-semibold text-slate-100">{t(`items.${item.id}.title`)}</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{t(`items.${item.id}.description`)}</p>
                      </GlassCard>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
