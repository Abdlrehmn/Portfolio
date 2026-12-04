import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data";
import { Reveal } from "@/components/animations/reveal";

export function ProjectsSection() {
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title"><div className="shell">
      <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">04 — SELECTED WORK</p><h2 id="projects-title">Things I’ve<br /><span className="muted-heading">been building.</span></h2></div><p className="heading-note">A home for thoughtful experiments and useful ideas, as they take shape.</p></Reveal>
      {projects.length === 0 ? <Reveal className="projects-empty"><div className="empty-art" aria-hidden="true"><span>01</span><i>✳</i><span>∞</span></div><div><p className="eyebrow">THE CANVAS IS OPEN</p><h3>Projects coming soon.</h3><p>When I have finished work to share, you’ll find it here. Good things take curiosity, practice, and a little time.</p></div><span className="empty-status"><i /> IN THE MAKING</span></Reveal> : <div className="project-list">{projects.map((project, index) => <article className="project-card" key={project.name}><div className="project-preview" role="img" aria-label={`${project.name} project artwork`}><span className="project-preview-index">0{index + 1}</span><span className="project-preview-symbol">{project.symbol || "✳"}</span><span className="project-preview-category">{project.category || "PROJECT"}</span></div><div className="project-detail"><div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p>{project.technologies.length > 0 && <ul className="project-tags">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>}</div><div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13} /></a>}</div></div></article>)}</div>}
    </div></section>
  );
}
