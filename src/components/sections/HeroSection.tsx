"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  GitBranch,
  MapPin,
  Network,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TechBadge } from "@/components/ui/TechBadge";
import { heroBadges, profile } from "@/data/content";
import { links } from "@/data/links";

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [photoError, setPhotoError] = useState(false);

  useLayoutEffect(() => {
    if (reduceMotion || !root.current || !orbit.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.to(orbit.current, {
        yPercent: 18,
        rotate: 2,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, root);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={root}
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-36"
    >
      <div className="grid-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute left-[15%] top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-600/[0.13] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute right-[-8rem] top-1/3 -z-10 h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] xl:gap-20">
        <div className="max-w-3xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-400/[0.07] px-3 py-1.5 text-xs font-medium text-emerald-200/90"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Aberto a oportunidades de estágio e júnior
          </motion.div>

          <p className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-blue-300">
            Olá, eu sou
          </p>
          <h1 className="text-gradient text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[5.4rem]">
            <AnimatedText text="João Vitor Buske" />
          </h1>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="mt-7 max-w-2xl text-balance text-xl font-medium leading-8 text-slate-200 sm:text-2xl"
          >
            Desenvolvedor em formação, apaixonado por{" "}
            <span className="text-blue-300">C#, Python, Cloud e Dados.</span>
          </motion.h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg"
          >
            Construindo uma base em software, SQL, Cloud e Engenharia de Dados.
            Também desenvolvo interfaces quando necessário, sempre aprendendo,
            praticando e evoluindo.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06, delayChildren: 0.75 } },
            }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {heroBadges.map((badge) => (
              <motion.div
                key={badge}
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 8 },
                  visible: { opacity: 1, scale: 1, y: 0 },
                }}
              >
                <TechBadge>{badge}</TechBadge>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap"
          >
            <MagneticButton href="#projetos" className="w-full bg-blue-500 text-white hover:bg-blue-400 sm:w-auto">
              Ver projetos <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              href={links.resume}
              download
              className="w-full border border-white/10 bg-white/[0.045] text-slate-200 hover:bg-white/[0.09] sm:w-auto"
            >
              <Download size={16} /> Currículo
            </MagneticButton>
            <MagneticButton
              href={links.github}
              external
              className="w-full border border-white/10 bg-white/[0.045] px-4 text-slate-300 hover:text-white sm:w-auto"
            >
              <GitBranch size={17} /> GitHub
            </MagneticButton>
            <MagneticButton
              href={links.linkedin}
              external
              className="w-full border border-white/10 bg-white/[0.045] px-4 text-slate-300 hover:text-white sm:w-auto"
            >
              <Network size={17} /> LinkedIn
            </MagneticButton>
          </motion.div>
        </div>

        <div ref={orbit} className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-8 rounded-full border border-dashed border-blue-300/[0.08]" />
          <div className="absolute -right-4 top-10 h-56 w-56 rounded-full bg-blue-500/15 blur-[70px]" />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="relative grid gap-4 sm:grid-cols-[1.08fr_0.92fr]"
          >
            <GlassCard className="group min-h-[27rem] p-3 sm:row-span-2">
              <div className="relative h-full min-h-[25.5rem] overflow-hidden rounded-[1.25rem] border border-white/[0.06] bg-gradient-to-b from-blue-500/15 via-slate-900 to-[#070a12]">
                {profile.photo && !photoError ? (
                  <Image
                    src={profile.photo}
                    alt="João Vitor Buske"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-center grayscale-[15%] transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center" aria-label="João Vitor Buske">
                    <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_25%,rgba(96,165,250,0.09)_50%,transparent_75%)]" />
                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200/50">
                        Profile / 01
                      </span>
                      <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]" />
                    </div>
                    <span className="text-gradient select-none text-8xl font-semibold tracking-[-0.1em]">
                      JB
                    </span>
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="text-lg font-semibold text-white">João Buske</p>
                      <p className="mt-1 text-sm text-slate-400">Desenvolvedor em formação</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.04]" />
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-xl bg-blue-500/10 text-blue-300">
                  <Code2 size={17} />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
                  devbuske.profile
                </span>
              </div>
              <div className="mt-5 space-y-2 font-mono text-[11px] leading-5">
                <p><span className="text-purple-300">const</span> <span className="text-blue-300">focus</span> = [</p>
                <p className="pl-3 text-amber-200">&quot;C#&quot;, &quot;Python&quot;,</p>
                <p className="pl-3 text-amber-200">&quot;Cloud&quot;, &quot;Dados&quot;</p>
                <p>];</p>
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 shrink-0 text-cyan-300" size={17} />
                <div>
                  <p className="text-sm font-medium text-slate-100">{profile.status}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">Aprendendo fazendo, um projeto por vez.</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-xs text-slate-500">
                <MapPin size={13} className="text-blue-300" />
                {profile.location}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.55 }}
            className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-emerald-300/15 bg-[#09130f]/90 px-3 py-2 text-[10px] font-medium text-emerald-200 shadow-xl backdrop-blur-md xl:flex xl:items-center xl:gap-2"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Aberto a oportunidades
          </motion.div>
        </div>
      </div>

      <a
        href="#jornada"
        aria-label="Ir para a próxima seção"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-600 sm:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
