export type ProjectCategory =
  | "All"
  | "AI & LLMs"
  | "Full Stack"
  | "Frontend"
  | "Backend";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tagline?: string;
  imageUrl?: string;
  githubUrl: string;
  liveUrl: string;
  tags: string[];
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: "namaste-ai",
    title: "Namaste AI — AI Course Notes, Projects & Learning Journey",
    description:
      "A hands-on repository created during Namaste AI course—featuring digital handwritten notes, LLM & RAG resources, AI agents, MCP, and real-world GenAI projects.",
    tagline:
      "💡 The goal is not just to use AI tools. Understand how AI works → Build with AI → Learn by doing → Share the journey. 🚀",
    imageUrl:
      "https://res.cloudinary.com/bcctbhur/image/upload/v1795972818/Namaste_Ai.jpg",
    githubUrl: "https://github.com/chetannada/Namaste-AI",
    liveUrl: "https://namaste-ai-dev.vercel.app/",
    tags: ["Generative AI", "LLMs", "Next.js", "Typescript", "TailwindCSS"],
    category: "AI & LLMs",
    featured: true,
  },
  {
    id: "namaste-react",
    title: "Namaste React — Course Notes, Assignments & FoodFire",
    description:
      "A curated collection of assignments, handwritten/digital notes from Namaste React Live Course—documenting the journey from React fundamentals to building the production-ready FoodFire 🍔 app.",
    tagline:
      "🔥 Featured on GitHub Trending • Includes custom FoodFire Server API to solve CORS seamlessly.",
    imageUrl:
      "https://res.cloudinary.com/bcctbhur/image/upload/v1795972820/Namaste_React.jpg",
    githubUrl: "https://github.com/chetannada/Namaste-React",
    liveUrl: "https://foodfire-app.netlify.app/",
    tags: ["React.js", "HTML & CSS", "Parcel.js", "JavaScript", "FoodFire API"],
    category: "Frontend",
    featured: true,
  },
  {
    id: "repospark",
    title: "RepoSpark — AI-Powered GitHub Repository Onboarding Assistant",
    description:
      "An AI-powered platform that helps developers understand, onboard, and contribute to any unfamiliar GitHub repository in minutes—featuring architecture breakdowns, interactive folder guides, and repo health scores.",
    tagline:
      "🏆 Built for the OpenAI + NamasteDev Codex Hackathon • Powered by OpenAI Codex & Google Gemini.",
    imageUrl:
      "https://res.cloudinary.com/bcctbhur/image/upload/v1795974134/Repo_Spark.jpg",
    githubUrl: "https://github.com/chetannada/RepoSpark",
    liveUrl: "https://repospark.vercel.app/",
    tags: [
      "Google Gemini",
      "OpenAI Codex",
      "Next.js",
      "Typescript",
      "TailwindCSS",
    ],
    category: "AI & LLMs",
    featured: true,
  },
  {
    id: "devfoundry",
    title: "DevFoundry — Where Developers Forge Their Builds",
    description:
      "A curated collection of machine coding challenges and real-world UI workflows—featuring modular React.js components, Redux Toolkit state management, and a RESTful Node.js, Express.js & MongoDB backend.",
    tagline:
      "🛠️ Hands-on machine coding showcase with live demos, responsive UI, and full-stack architecture.",
    imageUrl:
      "https://res.cloudinary.com/bcctbhur/image/upload/v1795974682/Dev_foundry.jpg",
    githubUrl: "https://github.com/chetannada/DevFoundry",
    liveUrl: "https://devfoundry.netlify.app/",
    tags: [
      "React.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    category: "Full Stack",
    featured: true,
  },
];
