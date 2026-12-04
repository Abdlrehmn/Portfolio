import { ArrowUpRight, Code2 } from "lucide-react";
import { contact } from "@/data";

interface GitHubShowcaseProps {
  className?: string;
}

export function GitHubShowcase({ className }: GitHubShowcaseProps) {
  return (
    <a
      className={`github-showcase${className ? ` ${className}` : ""}`}
      href={contact.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Abdul Rehman Khan's public GitHub profile"
    >
      <Code2 size={17} aria-hidden="true" />
      <span>
        <strong>Find me on GitHub</strong>
        <small>Browse my public repositories</small>
      </span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}
