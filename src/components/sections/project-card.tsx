import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const statusLabels: Record<Project["status"], string> = {
  "in-progress": "IN PROGRESS",
  completed: "COMPLETED",
  archived: "ARCHIVED",
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const status = statusLabels[project.status];

  return (
    <article className="project-card">
      <div className="project-preview">
        {project.screenshot ? (
          <Image
            className="project-preview-image"
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            sizes="(max-width: 650px) 100vw, 50vw"
          />
        ) : (
          <div className="project-preview-placeholder" aria-hidden="true">
            <span>PROJECT</span>
          </div>
        )}
        <span className="project-preview-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="project-preview-category">{status}</span>
      </div>
      <div className="project-detail">
        <div>
          <p className="eyebrow">{status}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="project-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {project.liveDemoUrl && (
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
              Live demo <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
