import { Reveal } from "@/components/animations/reveal";
import { TechnologyBubbles } from "@/components/sections/technology-bubbles";

export function SkillsSection() {
  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <Reveal className="section-heading skills-intro">
          <p className="eyebrow">02 — THE TOOLKIT</p>
          <h2 id="skills-title">
            Technologies I
            <br />
            <span className="muted-heading">build with.</span>
          </h2>
          <p className="skills-intro-note">
            From interfaces to intelligent systems — the tools I use to turn ideas into working software.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <TechnologyBubbles variant="wall" />
      </Reveal>
    </section>
  );
}
