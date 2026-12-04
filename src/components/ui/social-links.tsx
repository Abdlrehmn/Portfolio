import { ArrowUpRight, BriefcaseBusiness, Code2, MessageCircle } from "lucide-react";
import { social } from "@/data";

const icons = { GitHub: Code2, LinkedIn: BriefcaseBusiness, WhatsApp: MessageCircle };

export function SocialLinks() {
  const links = Object.entries(social).filter(([, href]) => href);

  return <nav className="social-links" aria-label="Social profiles">
    {links.map(([label, href]) => {
      const Icon = icons[label as keyof typeof icons];
      return <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={14} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={12} aria-hidden="true" /></a>;
    })}
  </nav>;
}
