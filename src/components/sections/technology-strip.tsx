import { TechnologyBubbles } from "@/components/sections/technology-bubbles";

// Compact, decorative strip under the hero. The Skills section lists the same technologies accessibly,
// so the strip stays out of the tab order and the accessibility tree.
export function TechnologyStrip() {
  return (
    <div className="tech-strip">
      <TechnologyBubbles variant="strip" decorative />
    </div>
  );
}
