import { experience } from "@/data";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

export function ExperienceSection() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <Reveal className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">03 — ON THE WAY</p>
            <h2 id="experience-title">
              Where I&apos;m
              <br />
              <span className="muted-heading">growing.</span>
            </h2>
          </div>
          <p className="heading-note">
            Every step is a chance to learn something new and become a more thoughtful engineer.
          </p>
        </Reveal>

        <StaggerContainer className="timeline">
          {experience.map((item) => (
            <StaggerItem className="timeline-entry" key={`${item.organization}-${item.position}`}>
              <span className="timeline-marker" aria-hidden="true" />
              {item.dates ? <div className="timeline-period">{item.dates}</div> : <div />}
              <div className="timeline-content">
                <p className="timeline-company">{item.organization}</p>
                <h3>{item.position}</h3>
                {item.responsibilities.length > 0 && (
                  <div className="experience-detail-group">
                    <h4>Responsibilities</h4>
                    <ul>{item.responsibilities.map((entry) => <li key={entry}>{entry}</li>)}</ul>
                  </div>
                )}
                {item.technologies.length > 0 && (
                  <div className="experience-detail-group">
                    <h4>Technologies</h4>
                    <ul className="project-tags">{item.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                  </div>
                )}
                {item.achievements.length > 0 && (
                  <div className="experience-detail-group">
                    <h4>Achievements</h4>
                    <ul>{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                  </div>
                )}
              </div>
              <span className="timeline-status">{item.active ? "CURRENT" : ""}</span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
