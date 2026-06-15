export type LearningStatus = "Concluído" | "Em andamento" | "A renovar" | "Em avaliação";

export type LearningItem = {
  title: string;
  description: string;
  status: LearningStatus;
};

export type LearningGroup = {
  id: "academic" | "courses" | "practice";
  eyebrow: string;
  title: string;
  description: string;
  items: LearningItem[];
};

export const learningGroups: LearningGroup[] = [
  {
    id: "academic",
    eyebrow: "Base formal",
    title: "Formação acadêmica",
    description: "O caminho estruturado que sustenta minha evolução técnica.",
    items: [
      {
        title: "Análise e Desenvolvimento de Sistemas",
        description: "Matérias concluídas; pendente finalização dos projetos de extensão.",
        status: "Em andamento",
      },
    ],
  },
  {
    id: "courses",
    eyebrow: "Estudo direcionado",
    title: "Cursos & Trilhas",
    description: "Conteúdos usados para aprofundar tecnologias e fundamentos específicos.",
    items: [
      {
        title: "Alura — .NET e C#",
        description: "Trilha voltada a C#, .NET e fundamentos de desenvolvimento back-end.",
        status: "A renovar",
      },
      {
        title: "Alura — Python",
        description: "Estudos em Python, análise de dados e automações.",
        status: "A renovar",
      },
      {
        title: "Python para Análise de Dados",
        description: "Pandas, CSV, limpeza, organização e manipulação de dados.",
        status: "Concluído",
      },
      {
        title: "Ciência de Dados",
        description: "Área sendo considerada para aprofundamento futuro.",
        status: "Em avaliação",
      },
    ],
  },
  {
    id: "practice",
    eyebrow: "Aprendizado aplicado",
    title: "Experiência prática",
    description: "Conhecimento adquirido configurando, publicando e mantendo projetos reais.",
    items: [
      {
        title: "Cloud e Deploy",
        description: "Prática com deploy, hospedagem, DNS, Vercel e Cloudflare.",
        status: "Em andamento",
      },
    ],
  },
];
