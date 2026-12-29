import { projects } from "./projects";

/** Skills are only listed if a project uses them. The number of projects is counted, not typed. */
const groups: { title: string; tools: string[] }[] = [
  { title: "Languages", tools: ["TypeScript", "Python", "JavaScript", "Java"] },
  { title: "Frontend", tools: ["React", "Tailwind CSS", "Next.js", "Expo"] },
  { title: "Backend", tools: ["FastAPI", "Spring Boot", "Express", "NestJS"] },
  { title: "Data", tools: ["PostgreSQL", "Redis", "MongoDB", "Prisma"] },
  {
    title: "AI and machine learning",
    tools: ["LangGraph", "LangChain", "scikit-learn", "pandas"],
  },
  {
    title: "Deployment and monitoring",
    tools: ["Docker", "GitHub Actions", "Kubernetes", "Terraform", "Prometheus", "OpenTelemetry"],
  },
  { title: "Testing", tools: ["pytest", "Playwright", "Vitest", "JUnit", "k6", "JMeter"] },
];

export const skillGroups = groups.map(({ title, tools }) => ({
  title,
  tools: tools
    .map((name) => {
      const count = projects.filter((project) => project.stack.includes(name)).length;
      if (count === 0) throw new Error(`No project uses "${name}", so it can't be listed as a skill.`);
      return { name, count };
    })
    .sort((a, b) => b.count - a.count),
}));
