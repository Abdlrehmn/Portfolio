import { ArrowUpRight, BriefcaseBusiness, Code2, MessageCircle } from "lucide-react";
import { social } from "@/data";

const socialLinks = [
  { label: "GitHub", href: social.GitHub, Icon: Code2 },
  { label: "LinkedIn", href: social.LinkedIn, Icon: BriefcaseBusiness },
  { label: "WhatsApp", href: social.WhatsApp, Icon: MessageCircle },
].flatMap((link) => (link.href ? [link] : []));

export function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social profiles">
      {socialLinks.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer">
          <Icon size={14} aria-hidden="true" />
          <span>{label}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
