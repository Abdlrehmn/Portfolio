import { contact } from "@/data/contact";
import type { SocialLinks } from "@/types/portfolio";

// Use complete, verified profile URLs. Empty values stay hidden on the site.
export const social: SocialLinks = {
  GitHub: contact.github,
  LinkedIn: contact.linkedin,
  WhatsApp: contact.whatsapp,
};
