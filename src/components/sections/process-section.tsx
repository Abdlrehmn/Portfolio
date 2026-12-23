import { CheckCircle2, Code2, Compass, Map, PanelsTopLeft, Rocket } from "lucide-react";
import type { ProcessStep } from "@/types/portfolio";
import { processSteps } from "@/data";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const processIcons = {
  discover: Compass,
  plan: Map,
  design: PanelsTopLeft,
  build: Code2,
  test: CheckCircle2,
  launch: Rocket,
} satisfies Record<ProcessStep["icon"], typeof Compass>;

export function ProcessSection() {
  return (
    <section className="process section" id="process" aria-labelledby="process-title">
      <div className="shell">
        <Reveal className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">07 — FROM IDEA TO IMPACT</p>
            <h2 id="process-title">
              My
              <br />
              <span className="muted-heading">Process</span>
            </h2>
          </div>
          <p className="heading-note process-intro">
            From the first idea to the final product, I follow a thoughtful process to turn concepts into functional digital experiences.
          </p>
        </Reveal>

        <StaggerContainer className="process-timeline" role="list" aria-label="Six stages of my process">
          {processSteps.map(({ number, title, description, icon }) => {
            const Icon = processIcons[icon];

            return (
              <StaggerItem className="process-step" key={number} role="listitem">
                <div className="process-marker" aria-hidden="true">
                  <span className="process-icon"><Icon size={19} strokeWidth={1.7} /></span>
                  <span className="process-number">{number}</span>
                </div>
                <div className="process-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
