import { projects } from "@/data";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { GitHubShowcase } from "@/components/sections/github-showcase";
import { ProjectCard } from "@/components/sections/project-card";

export function ProjectsSection() {
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <Reveal className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">03 — SELECTED WORK</p>
            <h2 id="projects-title">
              Things I’ve
              <br />
              <span className="muted-heading">been building.</span>
            </h2>
          </div>
          <p className="heading-note">
            A home for finished projects, with the tools and links to explore each one.
          </p>
        </Reveal>

        {projects.length === 0 ? (
          <Reveal className="projects-empty">
            <div className="empty-art" aria-hidden="true">
              <span>01</span>
              <i>✳</i>
              <span>∞</span>
            </div>
            <div className="projects-empty-copy">
              <p className="eyebrow">THE CANVAS IS OPEN</p>
              <h3>Projects coming soon.</h3>
              <p>
                I’ll add projects here when there’s finished work and details ready to share.
              </p>
              <GitHubShowcase />
            </div>
            <span className="empty-status">
              <i /> IN THE MAKING
            </span>
          </Reveal>
        ) : (
          <StaggerContainer className="project-list">
            {projects.map((project, index) => (
              <StaggerItem key={project.title} className="project-motion-item">
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
