import type { SkillCategory } from "@/types/portfolio";

export interface TechnologyLogo {
  name: string;
  skill: string;
  src: string;
  category: SkillCategory;
  accessibleLabel: string;
}

// Source assets from Aashir-Siddiqui/Portfolio at commit f62762305709e302f63be1e9ebf99cdcce2cec8b.
// This list only includes technologies already present in src/data/skills.ts.
export const technologyLogos: TechnologyLogo[] = [
  { name: "JavaScript", skill: "JavaScript", src: "/images/skills/js.svg", category: "Programming Languages", accessibleLabel: "JavaScript logo" },
  { name: "TypeScript", skill: "TypeScript", src: "/images/skills/ts.svg", category: "Programming Languages", accessibleLabel: "TypeScript logo" },
  { name: "Python", skill: "Python", src: "/images/skills/python.svg", category: "Programming Languages", accessibleLabel: "Python logo" },
  { name: "HTML5", skill: "HTML", src: "/images/skills/html.svg", category: "Frontend Development", accessibleLabel: "HTML5 logo" },
  { name: "CSS", skill: "CSS", src: "/images/skills/css.svg", category: "Frontend Development", accessibleLabel: "CSS logo" },
  { name: "React", skill: "React", src: "/images/skills/react.svg", category: "Frontend Development", accessibleLabel: "React logo" },
  { name: "Next.js", skill: "Next.js", src: "/images/skills/next.svg", category: "Frontend Development", accessibleLabel: "Next.js logo" },
  { name: "Tailwind CSS", skill: "Tailwind CSS", src: "/images/skills/tailwind.svg", category: "Frontend Development", accessibleLabel: "Tailwind CSS logo" },
  { name: "Framer Motion", skill: "Framer Motion", src: "/images/skills/framer.svg", category: "Frontend Development", accessibleLabel: "Framer Motion logo" },
  { name: "Node.js", skill: "Node.js", src: "/images/skills/node.svg", category: "Backend Development", accessibleLabel: "Node.js logo" },
  { name: "Express", skill: "Express.js", src: "/images/skills/express.svg", category: "Backend Development", accessibleLabel: "Express logo" },
  { name: "FastAPI", skill: "FastAPI", src: "/images/skills/fastapi.svg", category: "Backend Development", accessibleLabel: "FastAPI logo" },
  { name: "PostgreSQL", skill: "PostgreSQL", src: "/images/skills/postgre.svg", category: "Backend Development", accessibleLabel: "PostgreSQL logo" },
  { name: "MongoDB", skill: "MongoDB", src: "/images/skills/mongodb.svg", category: "Backend Development", accessibleLabel: "MongoDB logo" },
  { name: "REST APIs", skill: "REST APIs", src: "/images/skills/rest-api.svg", category: "Backend Development", accessibleLabel: "REST API logo" },
  { name: "LangChain", skill: "LangChain", src: "/images/skills/langchain.svg", category: "AI & Artificial Intelligence", accessibleLabel: "LangChain logo" },
  { name: "Hugging Face", skill: "Hugging Face", src: "/images/skills/huggingface.svg", category: "AI & Artificial Intelligence", accessibleLabel: "Hugging Face logo" },
  { name: "RAG Pipelines", skill: "RAG Pipelines", src: "/images/skills/rag.svg", category: "AI & Artificial Intelligence", accessibleLabel: "RAG pipelines icon" },
  { name: "Prompt Engineering", skill: "Prompt Engineering", src: "/images/skills/prompt-engineering.svg", category: "AI & Artificial Intelligence", accessibleLabel: "Prompt engineering icon" },
  { name: "Git", skill: "Git & GitHub", src: "/images/skills/git.svg", category: "Developer Tools", accessibleLabel: "Git logo" },
  { name: "GitHub", skill: "Git & GitHub", src: "/images/skills/github.svg", category: "Developer Tools", accessibleLabel: "GitHub logo" },
  { name: "Docker", skill: "Docker", src: "/images/skills/docker.svg", category: "Developer Tools", accessibleLabel: "Docker logo" },
  { name: "Postman", skill: "Postman", src: "/images/skills/postman.svg", category: "Developer Tools", accessibleLabel: "Postman logo" },
  { name: "Vercel", skill: "Vercel", src: "/images/skills/vercel.svg", category: "Developer Tools", accessibleLabel: "Vercel logo" },
];
