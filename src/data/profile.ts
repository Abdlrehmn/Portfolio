import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Abdul Rehman Khan",
  title: "AI Engineer & Full-Stack Developer",
  location: "Pakistan",
  role: "AI Engineer & Developer Intern",
  company: "Ait Alkhair Information Technology",
  education: "Intermediate (HSSC)",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  heroDescription: "An early-career developer interested in practical software and AI.",
  aboutLead: "A little context beyond the title.",
  aboutCurrent:
    "I'm Abdul Rehman Khan, based in Pakistan. I'm interested in how software is planned, built, and improved to solve practical problems.",
};
