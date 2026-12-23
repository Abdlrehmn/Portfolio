import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/data";

interface StatusPageProps {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
  terminal: string[];
  actions: ReactNode;
  links?: ReactNode;
  alert?: boolean;
}

/** Shared layout for the 404 and error screens: themed card, floating orbs and a small terminal readout. */
export function StatusPage({ code, eyebrow, title, description, terminal, actions, links, alert }: StatusPageProps) {
  return (
    <main className="status-page" role={alert ? "alert" : undefined} aria-labelledby="status-title">
      <div className="status-bg" aria-hidden="true">
        <span className="status-orb status-orb-1" />
        <span className="status-orb status-orb-2" />
        <span className="status-orb status-orb-3" />
        <span className="status-orb status-orb-4" />
      </div>

      <div className="status-card">
        <Link className="status-brand" href="/" aria-label={`${profile.name} — home`}>
          <span className="brand-mark">
            AK<span>.</span>
          </span>
          <span className="brand-name">{profile.name}</span>
        </Link>

        <p className="status-code" aria-hidden="true">
          {code}
        </p>
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="status-title">{title}</h1>
        <p className="status-description">{description}</p>

        <div className="status-terminal" aria-hidden="true">
          {terminal.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <span className="status-caret" />
        </div>

        <div className="status-actions">{actions}</div>
        {links}
      </div>
    </main>
  );
}
