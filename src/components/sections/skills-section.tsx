import { BrainCircuit, Code2, Database, Wrench, Workflow } from "lucide-react";
import { skills } from "@/data";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const icons = [Code2, Code2, Database, BrainCircuit, Wrench];

export function SkillsSection() {
  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title"><div className="shell">
      <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">02 — THE TOOLKIT</p><h2 id="skills-title">Always learning.<br /><span className="muted-heading">Always building.</span></h2></div><p className="heading-note">A skill is more than a tool. I’m focused on learning the fundamentals and putting them into practice.</p></Reveal>
      <StaggerContainer className="skills-grid">{skills.map(({ category, items }, index) => {
        const Icon = icons[index] ?? Workflow;
        return <StaggerItem key={category} className="skill-card"><span className="skill-index">0{index + 1}</span><div className="skill-card-icon"><Icon size={18} aria-hidden="true" /></div><h3>{category}</h3>{items.length ? <ul className="skill-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="empty-note">Tools and technologies will appear here as I confirm them.</p>}</StaggerItem>;
      })}</StaggerContainer>
    </div></section>
  );
}
