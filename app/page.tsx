import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { PrinciplesSection } from "@/components/principles-section";
import { ProjectsSection } from "@/components/projects-section";
import { RecognitionSection } from "@/components/recognition-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <>
      <Header />
      <ScrollProgress />
      <div className="floating-panel one" aria-hidden="true" />
      <div className="floating-panel two" aria-hidden="true" />
      <div className="floating-panel three" aria-hidden="true" />
      <div className="floating-panel four" aria-hidden="true" />
      <main>
        <HeroSection />
        <PrinciplesSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <RecognitionSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <span>Manish Meghashyam Naik</span>
        <span>Software Developer</span>
      </footer>
    </>
  );
}
