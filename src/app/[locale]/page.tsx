import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AboutSection } from "@/components/sections/AboutSection";
import { ClientProjectsSection } from "@/components/sections/ClientProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SmoothScroll>
      <IntroLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <JourneySection />
        <AboutSection />
        <SkillsSection />
        <ClientProjectsSection />
        <ProjectsSection />
        <CoursesSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
