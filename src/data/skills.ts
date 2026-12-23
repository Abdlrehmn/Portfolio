import type { SkillGroup } from "@/types/portfolio";

// Remove any entry you cannot comfortably discuss in an interview.
export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: [
      {
        name: "TypeScript",
        description: "Typed application code used across this portfolio.",
        learningStatus: "practicing",
      },
      {
        name: "JavaScript",
        description: "Modern ES6+ for interactive, event-driven web apps.",
        learningStatus: "practicing",
      },
      {
        name: "Python",
        description: "Scripting, APIs, data work and machine learning.",
        learningStatus: "practicing",
      },
      {
        name: "SQL",
        description: "Querying and modelling relational data.",
        learningStatus: "learning",
      },
    ],
  },
  {
    category: "Frontend Development",
    items: [
      {
        name: "HTML",
        description: "Semantic markup for the structure of web pages.",
        learningStatus: "practicing",
      },
      {
        name: "CSS",
        description: "Responsive layouts, theming and animation.",
        learningStatus: "practicing",
      },
      {
        name: "React",
        description: "Component-based interface development.",
        learningStatus: "practicing",
      },
      {
        name: "Next.js",
        description: "App Router framework used by this portfolio.",
        learningStatus: "practicing",
      },
      {
        name: "Tailwind CSS",
        description: "Utility styling alongside a custom design system.",
        learningStatus: "practicing",
      },
      {
        name: "Framer Motion",
        description: "Scroll, hover and layout animation for UI.",
        learningStatus: "practicing",
      },
      {
        name: "Three.js",
        description: "3D graphics rendered in the browser.",
        learningStatus: "learning",
      },
      {
        name: "React Three Fiber",
        description: "React renderer used for the portfolio's 3D scene.",
        learningStatus: "learning",
      },
    ],
  },
  {
    category: "Backend Development",
    items: [
      {
        name: "Node.js",
        description: "JavaScript runtime for servers and tooling.",
        learningStatus: "learning",
      },
      {
        name: "Express.js",
        description: "Minimal web framework for building REST APIs.",
        learningStatus: "learning",
      },
      {
        name: "FastAPI",
        description: "Fast Python APIs, including endpoints that serve ML models.",
        learningStatus: "learning",
      },
      {
        name: "REST APIs",
        description: "Designing clear, versioned endpoints and handling errors.",
        learningStatus: "practicing",
      },
      {
        name: "PostgreSQL",
        description: "Relational database design and queries.",
        learningStatus: "learning",
      },
      {
        name: "MongoDB",
        description: "Document database for flexible data shapes.",
        learningStatus: "exploring",
      },
    ],
  },
  {
    category: "AI & Artificial Intelligence",
    items: [
      {
        name: "Machine Learning",
        description: "Core concepts: training, evaluation and overfitting.",
        learningStatus: "learning",
      },
      {
        name: "Prompt Engineering",
        description: "Structuring prompts and context for reliable LLM output.",
        learningStatus: "practicing",
      },
      {
        name: "LLM APIs",
        description: "Integrating language models into web applications.",
        learningStatus: "practicing",
      },
      {
        name: "RAG Pipelines",
        description: "Grounding model answers in documents with retrieval.",
        learningStatus: "learning",
      },
      {
        name: "LangChain",
        description: "Chaining models, tools and memory into AI workflows.",
        learningStatus: "exploring",
      },
      {
        name: "Hugging Face",
        description: "Pretrained models, datasets and the transformers library.",
        learningStatus: "exploring",
      },
      {
        name: "PyTorch",
        description: "Building and training neural networks.",
        learningStatus: "exploring",
      },
      {
        name: "NumPy & Pandas",
        description: "Data cleaning and analysis in Python.",
        learningStatus: "learning",
      },
    ],
  },
  {
    category: "Developer Tools",
    items: [
      {
        name: "Git & GitHub",
        description: "Version control, branching and collaboration.",
        learningStatus: "practicing",
      },
      {
        name: "VS Code",
        description: "Everyday editor with debugging and extensions.",
        learningStatus: "practicing",
      },
      {
        name: "Docker",
        description: "Containers for reproducible development setups.",
        learningStatus: "exploring",
      },
      {
        name: "Postman",
        description: "Testing and documenting API requests.",
        learningStatus: "learning",
      },
      {
        name: "Vercel",
        description: "Deploying and previewing Next.js apps.",
        learningStatus: "learning",
      },
      {
        name: "Figma",
        description: "Layout and prototyping before code.",
        learningStatus: "exploring",
      },
    ],
  },
];
