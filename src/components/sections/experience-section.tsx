import { experience } from "@/data";
import { Reveal } from "@/components/animations/reveal";

export function ExperienceSection() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-title"><div className="shell">
      <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">03 — ON THE WAY</p><h2 id="experience-title">Where I’m<br /><span className="muted-heading">growing.</span></h2></div><p className="heading-note">Every step is a chance to learn something new and become a more thoughtful engineer.</p></Reveal>
      <div className="timeline">{experience.map((item) => <Reveal className="timeline-entry" key={`${item.company}-${item.role}`}><span className={`timeline-marker${item.active ? " is-active" : ""}`} aria-hidden="true" /><div className="timeline-period">{item.period}</div><div className="timeline-content"><p className="timeline-company">{item.company}</p><h3>{item.role}</h3><p>{item.description}</p></div><span className="timeline-status">{item.active ? "CURRENT ROLE" : "PREVIOUS ROLE"}</span></Reveal>)}</div>
    </div></section>
  );
}
