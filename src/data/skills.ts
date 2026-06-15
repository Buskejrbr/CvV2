export type Skill = {
  name: string;
  level: number;
  description: string;
  badge: "Foco" | "Estudando" | "Complementar" | "Prática";
};

export type SkillGroup = {
  title: string;
  eyebrow: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Foco principal",
    eyebrow: "Base em construção",
    skills: [
      { name: "C#", level: 2, description: "Lógica, orientação a objetos e aplicações práticas.", badge: "Foco" },
      { name: ".NET / ASP.NET Core", level: 2, description: "Fundamentos de APIs e ecossistema .NET.", badge: "Estudando" },
      { name: "Python", level: 3, description: "Automações, dados e scripts para resolver problemas.", badge: "Foco" },
      { name: "SQL", level: 3, description: "Consultas, modelagem e manipulação de dados.", badge: "Foco" },
      { name: "Cloud", level: 3, description: "Deploy, hospedagem, DNS e serviços em nuvem.", badge: "Estudando" },
      { name: "Engenharia de Dados", level: 2, description: "ETL, pipelines e fundamentos da área.", badge: "Estudando" },
    ],
  },
  {
    title: "Dados e banco",
    eyebrow: "Consultas e tratamento",
    skills: [
      { name: "PostgreSQL", level: 3, description: "Modelagem, consultas e integração com aplicações.", badge: "Prática" },
      { name: "Supabase", level: 3, description: "Banco, autenticação e back-end para projetos.", badge: "Prática" },
      { name: "SQL Server", level: 2, description: "Experiência acadêmica e projetos relacionais.", badge: "Prática" },
      { name: "SQLite", level: 3, description: "Bancos locais para estudos e aplicações menores.", badge: "Prática" },
      { name: "Pandas", level: 2, description: "Limpeza e exploração inicial de dados.", badge: "Estudando" },
      { name: "CSV / ETL", level: 3, description: "Extração, transformação e padronização.", badge: "Prática" },
    ],
  },
  {
    title: "Web complementar",
    eyebrow: "Interfaces e produtos",
    skills: [
      { name: "HTML", level: 4, description: "Estrutura semântica e acessível.", badge: "Complementar" },
      { name: "CSS", level: 4, description: "Layouts responsivos, animações e design systems.", badge: "Complementar" },
      { name: "JavaScript", level: 2, description: "Interatividade e lógica no navegador.", badge: "Complementar" },
      { name: "TypeScript", level: 2, description: "Tipagem e manutenção de projetos web.", badge: "Complementar" },
      { name: "React", level: 2, description: "Componentes, estados e interfaces reutilizáveis.", badge: "Complementar" },
      { name: "Next.js", level: 2, description: "App Router, renderização e deploy.", badge: "Complementar" },
      { name: "Tailwind CSS", level: 2, description: "UI consistente com desenvolvimento ágil.", badge: "Complementar" },
    ],
  },
  {
    title: "Ferramentas",
    eyebrow: "Fluxo de trabalho",
    skills: [
      { name: "Git", level: 3, description: "Versionamento e organização de mudanças.", badge: "Prática" },
      { name: "GitHub", level: 3, description: "Repositórios, colaboração e publicação.", badge: "Prática" },
      { name: "Linux", level: 3, description: "Terminal, ambiente e administração básica.", badge: "Prática" },
      { name: "Vercel", level: 3, description: "Deploy e acompanhamento de projetos web.", badge: "Prática" },
      { name: "Cloudflare", level: 3, description: "Pages, Workers, DNS e configuração de domínio.", badge: "Prática" },
      { name: "IA aplicada", level: 4, description: "Apoio ao estudo, desenvolvimento e produtividade.", badge: "Prática" },
    ],
  },
];
