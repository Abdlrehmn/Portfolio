import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const steps = [
  [
    "Strengthen the foundations",
    "Keep learning programming concepts and the principles behind good software.",
    "IN PROGRESS",
  ],
  [
    "Explore artificial intelligence",
    "Understand how AI systems work and find practical ways to put them to use.",
    "EXPLORING",
  ],
  [
    "Learn through experience",
    "Grow through hands-on work and the everyday challenge of solving problems.",
    "UNDERWAY",
  ],
  [
    "Build useful things",
    "Turn ideas into real projects and learn something from every iteration.",
    "UP NEXT",
  ],
] as const;

export function JourneySection() {
  return (
    <section className="journey section" id="journey" aria-labelledby="journey-title">
      <div className="shell journey-inner">
        <Reveal className="journey-heading">
          <p className="eyebrow">06 — THE JOURNEY</p>
          <h2 id="journey-title">
            Progress over
            <br />
            <span className="muted-heading">perfection.</span>
          </h2>
          <p>
            There&apos;s no shortcut to becoming a better engineer. Just curiosity, consistency, and the
            willingness to keep going.
          </p>
        </Reveal>

        <StaggerContainer className="journey-steps">
          {steps.map(([title, description, state], index) => (
            <StaggerItem className="journey-step" key={title}>
              <span className="journey-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="journey-node" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="journey-state">{state}</span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
