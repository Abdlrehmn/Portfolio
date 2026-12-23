import { AnimatedBackground } from "@/components/animations/animated-background";
import { CursorGlow } from "@/components/animations/cursor-glow";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FAQSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { JourneySection } from "@/components/sections/journey-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TechnologyStrip } from "@/components/sections/technology-strip";
import { InstallPortfolioSection } from "@/components/sections/install-portfolio-section";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <CursorGlow />
      <AnimatedBackground />
      <div className="noise" aria-hidden="true" />
      <SiteHeader />
      <main id="main" className="min-h-screen">
        <HeroSection />
        <TechnologyStrip />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection />
        <ExperienceSection />
        <JourneySection />
        <ProcessSection />
        <FAQSection />
        <ContactSection />
        <InstallPortfolioSection />
      </main>
      <SiteFooter />
    </>
  );
}
