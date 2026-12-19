import type { SkillGroup } from "@/types/portfolio";

// Remove any entry you cannot comfortably discuss in an interview.
export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: [
      {
        name: "TypeScript",
        icon: "braces",
        description: "Typed application code used across this portfolio.",
        learningStatus: "practicing",
      },
      {
        name: "JavaScript",
        icon: "braces",
        description: "Modern ES6+ for interactive, event-driven web apps.",
        learningStatus: "practicing",
      },
      {
        name: "Python",
        icon: "code",
        description: "Scripting, APIs, data work and machine learning.",
        learningStatus: "practicing",
      },
      {
        name: "SQL",
        icon: "database",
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
        icon: "globe",
        description: "Semantic markup for the structure of web pages.",
        learningStatus: "practicing",
      },
      {
        name: "CSS",
        icon: "globe",
        description: "Responsive layouts, theming and animation.",
        learningStatus: "practicing",
      },
      {
        name: "React",
        icon: "code",
        description: "Component-based interface development.",
        learningStatus: "practicing",
      },
      {
        name: "Next.js",
        icon: "globe",
        description: "App Router framework used by this portfolio.",
        learningStatus: "practicing",
      },
      {
        name: "Tailwind CSS",
        icon: "globe",
        description: "Utility styling alongside a custom design system.",
        learningStatus: "practicing",
      },
      {
        name: "Framer Motion",
        icon: "code",
        description: "Scroll, hover and layout animation for UI.",
        learningStatus: "practicing",
      },
      {
        name: "Three.js",
        icon: "globe",
        description: "3D graphics rendered in the browser.",
        learningStatus: "learning",
      },
      {
        name: "React Three Fiber",
        icon: "globe",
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
        icon: "terminal",
        description: "JavaScript runtime for servers and tooling.",
        learningStatus: "learning",
      },
      {
        name: "Express.js",
        icon: "terminal",
        description: "Minimal web framework for building REST APIs.",
        learningStatus: "learning",
      },
      {
        name: "FastAPI",
        icon: "terminal",
        description: "Fast Python APIs, including endpoints that serve ML models.",
        learningStatus: "learning",
      },
      {
        name: "REST APIs",
        icon: "code",
        description: "Designing clear, versioned endpoints and handling errors.",
        learningStatus: "practicing",
      },
      {
        name: "PostgreSQL",
        icon: "database",
        description: "Relational database design and queries.",
        learningStatus: "learning",
      },
      {
        name: "MongoDB",
        icon: "database",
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
        icon: "brain",
        description: "Core concepts: training, evaluation and overfitting.",
        learningStatus: "learning",
      },
      {
        name: "Prompt Engineering",
        icon: "brain",
        description: "Structuring prompts and context for reliable LLM output.",
        learningStatus: "practicing",
      },
      {
        name: "LLM APIs",
        icon: "brain",
        description: "Integrating language models into web applications.",
        learningStatus: "practicing",
      },
      {
        name: "RAG Pipelines",
        icon: "brain",
        description: "Grounding model answers in documents with retrieval.",
        learningStatus: "learning",
      },
      {
        name: "LangChain",
        icon: "brain",
        description: "Chaining models, tools and memory into AI workflows.",
        learningStatus: "exploring",
      },
      {
        name: "Hugging Face",
        icon: "brain",
        description: "Pretrained models, datasets and the transformers library.",
        learningStatus: "exploring",
      },
      {
        name: "PyTorch",
        icon: "brain",
        description: "Building and training neural networks.",
        learningStatus: "exploring",
      },
      {
        name: "NumPy & Pandas",
        icon: "database",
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
        icon: "tools",
        description: "Version control, branching and collaboration.",
        learningStatus: "practicing",
      },
      {
        name: "VS Code",
        icon: "terminal",
        description: "Everyday editor with debugging and extensions.",
        learningStatus: "practicing",
      },
      {
        name: "Docker",
        icon: "tools",
        description: "Containers for reproducible development setups.",
        learningStatus: "exploring",
      },
      {
        name: "Postman",
        icon: "tools",
        description: "Testing and documenting API requests.",
        learningStatus: "learning",
      },
      {
        name: "Vercel",
        icon: "tools",
        description: "Deploying and previewing Next.js apps.",
        learningStatus: "learning",
      },
      {
        name: "Figma",
        icon: "tools",
        description: "Layout and prototyping before code.",
        learningStatus: "exploring",
      },
    ],
  },
];
