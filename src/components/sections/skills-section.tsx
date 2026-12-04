import {
  BrainCircuit,
  Braces,
  Code2,
  Database,
  Globe2,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/data";
import type { SkillCategory } from "@/types/portfolio";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const categoryIcons: Record<SkillCategory, LucideIcon> = {
  "Programming Languages": Code2,
  "Frontend Development": Globe2,
  "Backend Development": Database,
  "AI & Artificial Intelligence": BrainCircuit,
  "Developer Tools": Wrench,
};

const technologyIcons: Record<string, LucideIcon> = {
  braces: Braces,
  brain: BrainCircuit,
  code: Code2,
  database: Database,
  globe: Globe2,
  terminal: Terminal,
  tools: Wrench,
};

const populatedGroups = skills.filter((group) => group.items.length > 0);

export function SkillsSection() {
  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <Reveal className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">02 — THE TOOLKIT</p>
            <h2 id="skills-title">
              Always learning.
              <br />
              <span className="muted-heading">Always building.</span>
            </h2>
          </div>
          <p className="heading-note">
            A skill is more than a tool. I&apos;m focused on learning the fundamentals and putting them
            into practice.
          </p>
        </Reveal>

        {populatedGroups.length > 0 ? (
          <StaggerContainer className="skills-grid">
            {populatedGroups.map(({ category, items }, index) => {
              const CategoryIcon = categoryIcons[category];

              return (
                <StaggerItem className="skill-card" key={category}>
                  <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="skill-card-icon">
                    <CategoryIcon size={18} aria-hidden="true" />
                  </div>
                  <h3>{category}</h3>
                  <ul className="skill-technology-list">
                    {items.map((technology) => {
                      const TechnologyIcon = technologyIcons[technology.icon] ?? Code2;

                      return (
                        <li className="skill-technology" key={technology.name}>
                          <span className="skill-technology-icon">
                            <TechnologyIcon size={14} aria-hidden="true" />
                          </span>
                          <div>
                            <div className="skill-technology-heading">
                              <strong>{technology.name}</strong>
                              <span className="skill-learning-status">{technology.learningStatus}</span>
                            </div>
                            <p>{technology.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        ) : (
          <Reveal className="skills-empty" role="status">
            <span className="skill-card-icon" aria-hidden="true">
              <Code2 size={18} />
            </span>
            <div>
              <h3>Skills will be listed as they’re confirmed.</h3>
              <p>
                The toolkit is organized into languages, frontend, backend, AI, and developer tools.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
