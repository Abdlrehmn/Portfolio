import { Bot, Braces, Workflow, Wrench } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const interests = [
  {
    title: "AI Engineering",
    description: "Exploring intelligent systems and AI-powered applications that help people solve real problems.",
    Icon: Bot,
  },
  {
    title: "Full-Stack Development",
    description: "Learning to bring responsive web experiences to life, from interface to the systems behind them.",
    Icon: Braces,
  },
  {
    title: "Agents & Automation",
    description: "Discovering how intelligent workflows can make useful digital tools feel more capable.",
    Icon: Workflow,
  },
  {
    title: "Software Development",
    description: "Turning a clear idea into a practical solution through programming and problem-solving.",
    Icon: Wrench,
  },
] as const;

export function ServicesSection() {
  return (
    <section className="interests section" id="interests" aria-labelledby="interests-title">
      <div className="shell">
        <Reveal className="section-heading">
          <p className="eyebrow">05 — WHAT I&apos;M DRAWN TO</p>
          <h2 id="interests-title">
            Ideas I want
            <br />
            <span className="muted-heading">to explore.</span>
          </h2>
        </Reveal>

        <StaggerContainer className="service-grid">
          {interests.map(({ title, description, Icon }, index) => (
            <StaggerItem className="service-card" key={title}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="service-icon">
                <Icon size={17} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="service-arrow" aria-hidden="true">
                ↗
              </span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
