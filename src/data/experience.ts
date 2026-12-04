import { profile } from "@/data/profile";
import type { ExperienceEntry } from "@/types/portfolio";

export const experience: ExperienceEntry[] = [
  {
    role: profile.role,
    company: profile.company,
    period: "Current",
    active: true,
    description:
      "Currently learning and gaining practical experience in artificial intelligence, software development, problem-solving, and building technology-driven solutions.",
  },
];
