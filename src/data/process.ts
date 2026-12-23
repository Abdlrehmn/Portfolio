import type { ProcessStep } from "@/types/portfolio";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "I start by understanding the idea, goals and requirements. I identify the problem, the target audience and what the final solution needs to achieve.",
    icon: "discover",
  },
  {
    number: "02",
    title: "Plan & Research",
    description:
      "I explore possible approaches, research the right technologies and create a clear direction for the project before development begins.",
    icon: "plan",
  },
  {
    number: "03",
    title: "Design & Structure",
    description:
      "I focus on creating a clean, intuitive and user-friendly experience. I plan the interface, user flow and overall structure to make everything feel consistent.",
    icon: "design",
  },
  {
    number: "04",
    title: "Develop & Build",
    description:
      "This is where the idea comes to life. I develop responsive websites, full-stack applications, AI agents and automation workflows using suitable technologies.",
    icon: "build",
  },
  {
    number: "05",
    title: "Test & Refine",
    description:
      "I test functionality, improve performance, fix issues and refine the experience to make the final product reliable and easy to use.",
    icon: "test",
  },
  {
    number: "06",
    title: "Launch & Improve",
    description:
      "After everything is ready, I prepare the project for launch. I continue improving it through feedback, testing and new ideas.",
    icon: "launch",
  },
];
