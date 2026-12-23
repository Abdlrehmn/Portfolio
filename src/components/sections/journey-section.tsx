import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { learningJourney } from "@/data";

export function JourneySection() {
  return (
    <section className="journey section" id="journey" aria-labelledby="journey-title">
      <div className="shell journey-inner">
        <Reveal className="journey-heading">
          <p className="eyebrow">06 — EDUCATION &amp; GROWTH</p>
          <h2 id="journey-title">
            Learning by
            <br />
            <span className="muted-heading">doing.</span>
          </h2>
          <p>
            A foundation in education, with a continued interest in AI, software engineering, and modern technology.
          </p>
        </Reveal>

        <StaggerContainer className="journey-steps">
          {learningJourney.map(({ category, title, description, status }, index) => (
            <StaggerItem className="journey-step" key={title}>
              <span className="journey-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="journey-node" aria-hidden="true" />
              <div>
                <span className="journey-category">{category}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="journey-state">{status}</span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
