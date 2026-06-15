export type SkillBadge = "focus" | "studying" | "complementary" | "practice";

type Skill = {
  id: string;
  name: string;
  level: number;
  badge: SkillBadge;
};

export const skillGroups: { id: string; skills: Skill[] }[] = [
  {
    id: "main",
    skills: [
      { id: "csharp", name: "C#", level: 2, badge: "focus" },
      { id: "dotnet", name: ".NET / ASP.NET Core", level: 2, badge: "studying" },
      { id: "python", name: "Python", level: 3, badge: "focus" },
      { id: "sql", name: "SQL", level: 3, badge: "focus" },
      { id: "cloud", name: "Cloud", level: 3, badge: "studying" },
      { id: "dataEngineering", name: "Data Engineering", level: 2, badge: "studying" },
    ],
  },
  {
    id: "data",
    skills: [
      { id: "postgresql", name: "PostgreSQL", level: 3, badge: "practice" },
      { id: "supabase", name: "Supabase", level: 3, badge: "practice" },
      { id: "sqlServer", name: "SQL Server", level: 2, badge: "practice" },
      { id: "sqlite", name: "SQLite", level: 3, badge: "practice" },
      { id: "pandas", name: "Pandas", level: 2, badge: "studying" },
      { id: "etl", name: "CSV / ETL", level: 3, badge: "practice" },
    ],
  },
  {
    id: "web",
    skills: [
      { id: "html", name: "HTML", level: 4, badge: "complementary" },
      { id: "css", name: "CSS", level: 4, badge: "complementary" },
      { id: "javascript", name: "JavaScript", level: 2, badge: "complementary" },
      { id: "typescript", name: "TypeScript", level: 2, badge: "complementary" },
      { id: "react", name: "React", level: 2, badge: "complementary" },
      { id: "nextjs", name: "Next.js", level: 2, badge: "complementary" },
      { id: "tailwind", name: "Tailwind CSS", level: 2, badge: "complementary" },
    ],
  },
  {
    id: "tools",
    skills: [
      { id: "git", name: "Git", level: 3, badge: "practice" },
      { id: "github", name: "GitHub", level: 3, badge: "practice" },
      { id: "linux", name: "Linux", level: 3, badge: "practice" },
      { id: "vercel", name: "Vercel", level: 3, badge: "practice" },
      { id: "cloudflare", name: "Cloudflare", level: 3, badge: "practice" },
      { id: "ai", name: "AI", level: 4, badge: "practice" },
    ],
  },
];
