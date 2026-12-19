import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile, social } from "@/data";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { HeroVisual } from "@/components/visuals/hero-visual";
import { MotionLink } from "@/components/ui/motion-link";
import { Code2, Download } from "lucide-react";
import { Typewriter } from "@/components/animations/typewriter";

const heroPhrases = [
  "Full-stack web developer",
  "AI engineer in the making",
  "React & Next.js builder",
  "LLM & automation explorer",
] as const;

export function HeroSection() {
  const [firstName, ...restOfName] = profile.name.split(" ");

  return (
    <section className="hero shell section" id="home" aria-labelledby="hero-title">
      <StaggerContainer className="hero-copy">
        <StaggerItem>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            AI ENGINEER <span className="eyebrow-divider">/</span> DEVELOPER
          </p>
        </StaggerItem>
        <StaggerItem>
          <h1 id="hero-title">
            Hi, I&apos;m {firstName}
            <br />
            {restOfName.join(" ")}
            <span className="accent">.</span>
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="hero-role">
            <span className="role-line" aria-hidden="true" />
            {profile.title}
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="hero-typed">
            <Typewriter phrases={heroPhrases} />
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="hero-subtitle">
            Building intelligent
            <br className="desktop-break" /> digital experiences.
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="hero-description">{profile.heroDescription}</p>
        </StaggerItem>
        <StaggerItem>
          <div className="hero-actions">
            <MotionLink className="button button-primary" href="#projects">
              Explore My Work <ArrowDownRight className="button-arrow" size={15} aria-hidden="true" />
            </MotionLink>
            <MotionLink className="button button-quiet" href="#contact">
              Contact Me <ArrowUpRight className="button-arrow" size={14} aria-hidden="true" />
            </MotionLink>
            {social.GitHub && (
              <MotionLink
                className="hero-github-shortcut"
                href={social.GitHub}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={15} aria-hidden="true" />
                GitHub
              </MotionLink>
            )}
            {profile.cvUrl && (
              <MotionLink className="button button-quiet" href={profile.cvUrl} download>
                Download CV <Download className="button-arrow" size={14} aria-hidden="true" />
              </MotionLink>
            )}
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="hero-foot">
            <span className="availability">
              <span className="availability-dot" aria-hidden="true" />
              Learning. Building. Growing.
            </span>
            <span className="location-label">
              BASED IN {profile.location.toUpperCase()} <ArrowUpRight size={11} aria-hidden="true" />
            </span>
          </div>
        </StaggerItem>
      </StaggerContainer>

      <Reveal className="hero-visual-reveal">
        <HeroVisual />
      </Reveal>

      <a className="scroll-hint" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
