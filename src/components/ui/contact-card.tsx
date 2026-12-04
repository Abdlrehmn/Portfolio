import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface ContactCardProps {
  label: string;
  value: string;
  href: string;
  description: string;
  Icon: LucideIcon;
  external?: boolean;
}

export function ContactCard({
  label,
  value,
  href,
  description,
  Icon,
  external = false,
}: ContactCardProps) {
  return (
    <a
      className="contact-card"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <span className="contact-card-icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="contact-card-copy">
        <span className="contact-card-label">{label}</span>
        <strong>{value}</strong>
        <span className="contact-card-description">{description}</span>
      </span>
      <ArrowUpRight className="contact-card-arrow" size={16} aria-hidden="true" />
    </a>
  );
}
