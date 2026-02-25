export type SkillCategory = "Frontend" | "Backend" | "DevOps" | "Tools";

export interface Skill {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
}

export interface SkillGroup {
  category: SkillCategory;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Framer Motion", level: "Advanced" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "Supabase", level: "Advanced" },
      { name: "REST API", level: "Expert" },
    ],
  },
  {
    category: "DevOps",
    skills: [
      { name: "Git", level: "Expert" },
      { name: "Vercel", level: "Advanced" },
      { name: "Docker", level: "Intermediate" },
      { name: "GitHub Actions", level: "Intermediate" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Figma", level: "Advanced" },
      { name: "VS Code", level: "Expert" },
      { name: "Jest", level: "Intermediate" },
    ],
  },
];
