import {
  ArrowUpRight,
  Camera,
  Download,
  GitBranch,
  Mail,
  MessageCircle,
  Network,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/data/links";

export function ContactSection() {
  return (
    <section id="contato" className="pb-24 pt-20 sm:pb-32 sm:pt-24">
      <div className="section-shell">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.12] via-slate-950/80 to-cyan-500/[0.06] px-6 py-14 text-center shadow-[0_30px_100px_rgba(30,64,175,0.13)] sm:px-10 sm:py-20">
            <div className="absolute left-1/2 top-0 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[90px]" />
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-blue-300">
              Contato
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.045em] text-white sm:text-6xl">
              Vamos conversar?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-slate-400 sm:text-lg">
              Estou aberto a oportunidades de estágio, júnior, projetos práticos e conexões
              na área de tecnologia. Meu foco é aprender, contribuir e evoluir com responsabilidade.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <MagneticButton href={links.email} className="bg-blue-500 text-white hover:bg-blue-400">
                <Mail size={16} /> E-mail
              </MagneticButton>
              <MagneticButton
                href={links.linkedin}
                external
                className="border border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10"
              >
                <Network size={16} /> LinkedIn
              </MagneticButton>
              <MagneticButton
                href={links.github}
                external
                className="border border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10"
              >
                <GitBranch size={16} /> GitHub
              </MagneticButton>
              {links.whatsapp && (
                <MagneticButton
                  href={links.whatsapp}
                  external
                  className="border border-emerald-300/15 bg-emerald-400/[0.07] text-emerald-100 hover:bg-emerald-400/[0.12]"
                >
                  <MessageCircle size={16} /> WhatsApp
                </MagneticButton>
              )}
              {links.instagram && (
                <MagneticButton
                  href={links.instagram}
                  external
                  className="border border-fuchsia-300/15 bg-fuchsia-400/[0.07] text-fuchsia-100 hover:bg-fuchsia-400/[0.12]"
                >
                  <Camera size={16} /> Instagram
                </MagneticButton>
              )}
              <MagneticButton
                href={links.resume}
                download
                className="border border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10"
              >
                <Download size={16} /> Currículo
              </MagneticButton>
              <MagneticButton
                href={links.site}
                external
                className="border border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10"
              >
                devbuske.com <ArrowUpRight size={16} />
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
