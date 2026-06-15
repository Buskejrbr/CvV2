export type ClientProject = {
  title: string;
  category: string;
  url: string;
  description: string;
  highlights: string[];
  tags: string[];
  visual: "health" | "legal";
};

export type StudyProject = {
  title: string;
  description: string;
  tags: string[];
  category: "Web" | "Dados" | "C#" | "SQL";
  icon: "paw" | "database" | "shield" | "file" | "terminal" | "cloud" | "chart" | "workflow";
  github?: string;
  demo?: string;
};

export const clientProjects: ClientProject[] = [
  {
    title: "BonattoFisio",
    category: "Clínica / Saúde",
    url: "https://bonattofisio.com.br/",
    description:
      "Site institucional para clínica de fisioterapia, Pilates, musculação e nutrição em Palhoça/SC. O projeto organiza serviços, equipe, localização, FAQ, WhatsApp e uma navegação clara para pacientes.",
    highlights: [
      "Site institucional responsivo",
      "Serviços e equipe",
      "CTA para WhatsApp",
      "Localização e FAQ",
      "SEO básico",
      "Mapa interativo de desconforto",
    ],
    tags: ["Next.js", "Responsividade", "SEO básico", "WhatsApp"],
    visual: "health",
  },
  {
    title: "Wiethorn Advogados",
    category: "Advocacia / Institucional",
    url: "https://wiethornadvogados.com.br/",
    description:
      "Site institucional jurídico para escritório de advocacia em Palhoça/SC, com apresentação do escritório, áreas de atuação, advogados, pré-atendimento, WhatsApp e linguagem responsável para o segmento.",
    highlights: [
      "Site institucional responsivo",
      "Áreas de atuação",
      "Pré-atendimento",
      "CTA para WhatsApp",
      "Conteúdo jurídico informativo",
      "SEO básico",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "WhatsApp"],
    visual: "legal",
  },
];

// Preencha `github` e `demo` somente com os links reais de cada projeto.
// Enquanto estiverem como `undefined`, os respectivos botões não serão exibidos.
export const studyProjects: StudyProject[] = [
  {
    title: "DogFinder",
    description:
      "Plataforma web acadêmica para cadastro e busca de cães desaparecidos, com filtros, cadastro de animais e página de adoção.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    category: "Web",
    icon: "paw",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Sistema de Livraria",
    description:
      "Projeto de banco de dados relacional no SQL Server, com tabelas, relacionamentos, normalização e operações CRUD.",
    tags: ["SQL Server", "Modelagem", "CRUD"],
    category: "SQL",
    icon: "database",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Validador de Senhas Fortes",
    description:
      "Aplicação em C# para validar senhas por tamanho mínimo, caracteres especiais, letras maiúsculas e números.",
    tags: ["C#", "Lógica", "Validação"],
    category: "C#",
    icon: "shield",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Limpeza de CSV",
    description:
      "Projeto em Python para limpeza, transformação e padronização de arquivos CSV utilizando Pandas.",
    tags: ["Python", "Pandas", "CSV"],
    category: "Dados",
    icon: "file",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Consultas SQL",
    description:
      "Banco SQLite e consultas SQL para praticar filtros, seleção, organização e manipulação de dados.",
    tags: ["SQLite", "SQL", "Dados"],
    category: "SQL",
    icon: "terminal",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "API de Dados",
    description:
      "Consumo de API de cotações, tratamento da resposta e exportação estruturada dos dados para CSV.",
    tags: ["Python", "API REST", "CSV"],
    category: "Dados",
    icon: "cloud",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Validação de Dados",
    description:
      "Relatório de qualidade de dados para identificar valores nulos, inconsistências e possíveis outliers.",
    tags: ["Python", "Qualidade de Dados", "Análise"],
    category: "Dados",
    icon: "chart",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
  {
    title: "Pipeline ETL",
    description:
      "Pipeline com etapas de extração, transformação, carregamento e registro detalhado da execução.",
    tags: ["Python", "ETL", "Pipeline"],
    category: "Dados",
    icon: "workflow",
    github: undefined, // Adicione aqui o link real do repositório.
    demo: undefined, // Adicione aqui o link real da demonstração, quando existir.
  },
];
