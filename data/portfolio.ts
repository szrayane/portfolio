export const personalInfo = {
  name: "Rayane Souza",
  fullName: "Rayane Silva de Souza",
  title: "Desenvolvedora Full Stack",
  subtitle: "Java · Spring Boot · Node.js · React",
  summary:
    "Desenvolvedora full stack com experiência prática em APIs REST e aplicações web. Trabalha com Java, Spring Boot, Node.js, React, testes automatizados, integração de APIs, autenticação, bancos relacionais, Docker e Git.",
  location: "São Paulo, Brasil",
  email: "rayhsdsouza@gmail.com",
  site: "https://rayanesouza.vercel.app",
  github: "https://github.com/szrayane",
  linkedin: "https://www.linkedin.com/in/rayane-souza-dev/",
  avatar: "https://github.com/szrayane.png",
  resume: "/curriculo.pdf",
  now: "Aberta a estágios e vagas júnior de back-end.",
  languages: "Português (nativo) · Inglês (intermediário)",
};

export const education = [
  {
    title: "Análise e Desenvolvimento de Sistemas",
    place: "SENAC",
    period: "Desde 08/2023",
    detail: "Graduação em andamento.",
  },
  {
    title: "Inglês",
    place: "Intermediário",
    period: "Em evolução",
    detail: "Leitura e escrita técnicas. Conversação intermediária.",
  },
];

export const cinerayShots = [
  { src: "/cineray/home.png", label: "Início" },
  { src: "/cineray/login.png", label: "Entrar" },
  { src: "/cineray/portaria.png", label: "Portaria" },
];

export const auroraWorlds = [
  {
    name: "Bosque Rosa",
    blurb: "Sobe em zigue-zague e volta pro chão.",
    scene: "from-rose-300 via-pink-500 to-fuchsia-900",
    accent: "#FF8AD8",
  },
  {
    name: "Pico Gelado",
    blurb: "O gelo escorrega. Troca de lado pra subir.",
    scene: "from-sky-100 via-cyan-400 to-blue-900",
    accent: "#64D2FF",
  },
  {
    name: "Baía Aurora",
    blurb: "Cais dos dois lados. Embaixo só água.",
    scene: "from-cyan-200 via-blue-500 to-indigo-950",
    accent: "#0A84FF",
  },
  {
    name: "Centro Neon",
    blurb: "Terraços da cidade e volta pra rua.",
    scene: "from-violet-300 via-fuchsia-600 to-slate-950",
    accent: "#BF5AF2",
  },
];

export const stats = [
  {
    label: "Foco",
    value: "Back-end",
    detail: "Java, Spring Boot, APIs e bancos de dados",
  },
  {
    label: "Destaque",
    value: "Aurora World",
    detail: "Platformer 2D · jogo no ar",
  },
  {
    label: "Experiência",
    value: "PagBank",
    detail: "Java · 08/2024 – 02/2025",
  },
  {
    label: "Idiomas",
    value: "PT + EN",
    detail: "Português nativo · inglês intermediário",
  },
];

export const languageTags = [
  { label: "Java", color: "#FF9500" },
  { label: "JavaScript", color: "#FFCC00" },
  { label: "TypeScript", color: "#007AFF" },
  { label: "Python", color: "#28C840" },
  { label: "SQL", color: "#64D2FF" },
  { label: "C#", color: "#AF52DE" },
  { label: "Vue", color: "#42B883" },
  { label: "React", color: "#61DAFB" },
  { label: "Node.js", color: "#3C873A" },
  { label: "Docker", color: "#2496ED" },
  { label: "Spring Boot", color: "#6DB33F" },
];

export const highlights = [
  {
    title: "Aurora World",
    place: "Platformer 2D original · Vue · Canvas",
    detail: "Mapa-mundo, pulo com altura variável, moedas, inimigos e quatro fases. Jogo original no browser, com teclado e toque.",
    href: "https://jogoauroraworld.vercel.app",
    icon: "lucide:gamepad-2",
    tint: "#FF375F",
  },
  {
    title: "CineRay no ar",
    place: "Ticket Challenge · Elite Dev 2026",
    detail: "Produto completo: mapa de assentos, reserva de 10 minutos, QR criptografado e validação na porta. App e código públicos.",
    href: "https://ticket-challenge.vercel.app",
    icon: "lucide:ticket",
    tint: "#BF5AF2",
  },
  {
    title: "PagBank",
    place: "Programa prático · 08/2024 – 02/2025",
    detail: "APIs REST com Java e Spring Boot, JUnit, Mockito e integração com APIs externas em time ágil.",
    icon: "lucide:building-2",
    tint: "#0A84FF",
  },
  {
    title: "Bootcamp #ElasTech",
    place: "Sistema de abertura de chamados",
    detail: "Back-end com autenticação, autorização, validação, testes e Swagger/OpenAPI.",
    href: "https://github.com/szrayane/sistema-chamados",
    icon: "lucide:shield-check",
    tint: "#30D158",
  },
  {
    title: "Do código ao deploy",
    place: "Docker · GitHub Actions · Vercel · Fly.io",
    detail: "Não ficou só no ambiente local: CI/CD, containers e um produto usado por cliente, organizador e portaria.",
    icon: "lucide:rocket",
    tint: "#FF9F0A",
  },
];

export const skillCategories = [
  { name: "Linguagens", items: ["Java", "JavaScript", "TypeScript", "Python", "SQL", "C#"] },
  { name: "Back-end", items: ["Spring Boot", "Node.js", "Express", "APIs REST", "Autenticação"] },
  { name: "Front-end", items: ["React", "Vue", "Nuxt", "TypeScript"] },
  { name: "Dados e testes", items: ["PostgreSQL", "MySQL", "SQLite", "JUnit", "Mockito", "Jest"] },
  { name: "Ferramentas", items: ["Git", "GitHub", "Docker", "Postman", "Swagger"] },
];

export const experience = [
  {
    company: "PagBank",
    role: "Programa Prático de Desenvolvimento",
    stack: "Java · Spring Boot · APIs REST · JUnit · Mockito",
    period: "08/2024 – 02/2025",
    current: false,
    highlights: [
      "Desenvolvimento e manutenção de APIs REST com Java e Spring Boot.",
      "Testes unitários com JUnit e Mockito para manter a qualidade.",
      "Integração com APIs externas e melhoria de aplicações existentes.",
      "Git, colaboração em equipe e entrega ágil.",
    ],
  },
  {
    company: "Bootcamp #ElasTech",
    role: "Sistema de Abertura de Chamados",
    stack: "Java · Spring Boot · Autenticação · Swagger/OpenAPI",
    period: "Projeto prático",
    current: false,
    highlights: [
      "Back-end com Java e Spring Boot, incluindo APIs REST.",
      "Autenticação, autorização e validação de dados.",
      "Testes unitários com JUnit e Mockito.",
      "Documentação das APIs com Swagger/OpenAPI.",
    ],
  },
];

export interface PortfolioProject {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  stats: string;
  featured: boolean;
  windowId?: "aurora" | "cineray";
  caseStudy?: {
    problem: string;
    decisions: string[];
    contribution: string;
    evidence: string;
  };
}

export const projects: PortfolioProject[] = [
  {
    name: "Aurora World",
    tagline: "Platformer 2D original no browser",
    description:
      "Jogo de plataforma no espírito de Super Mario World: mapa-mundo, pulo com altura variável, moedas, blocos, inimigos que tomam stomp e um castelo no fim. Original — sem personagem, música nem asset da Nintendo.",
    tech: ["Vue 3", "TypeScript", "Vite", "Canvas 2D", "Web Audio"],
    github: "https://github.com/szrayane/jogo",
    live: "https://jogoauroraworld.vercel.app",
    stats: "4 mundos · coyote time · jump buffer · toque e teclado",
    featured: true,
    windowId: "aurora",
    caseStudy: {
      problem:
        "Um platformer no browser costuma ficar solto ou parecer tutorial. Eu queria um jogo completo e original: overworld, fases com personalidade, física que responde e controles no celular — sem copiar asset de franquia.",
      decisions: [
        "Loop em TypeScript no Canvas 2D; Vue 3 só na HUD e nas telas.",
        "Coyote time, jump buffer, pulo cortado e plataformas one-way pra o pulo parecer de console.",
        "Tilemap, câmera, colisão AABB e entidades (moedas, blocos ?, inimigos, fruta).",
        "Mapa-mundo com quatro regiões e progresso no localStorage.",
        "SFX sintético no Web Audio e pad virtual no toque.",
      ],
      contribution:
        "Desenhei e entreguei o jogo inteiro: física, fases, combate, áudio, save, teclado e toque. Feito para jogar no browser e mostrar engenharia de game loop no portfólio.",
      evidence: "Jogo no ar · Vue 3 · Canvas 2D · 4 mundos · física de platformer",
    },
  },
  {
    name: "CineRay",
    tagline: "Ticket Challenge · Elite Dev 2026",
    description:
      "Plataforma de ingressos de cinema: o organizador publica sessões, o cliente reserva o assento e paga, e a portaria valida o QR criptografado na sessão certa.",
    tech: ["React", "Express", "MySQL", "Docker", "TMDb", "AES-256-GCM"],
    github: "https://github.com/szrayane/ticket_challenge",
    live: "https://ticket-challenge.vercel.app",
    stats: "Mapa de assentos · reserva de 10 min · validação por QR · assentos ao vivo",
    featured: true,
    windowId: "cineray",
    caseStudy: {
      problem:
        "Vender ingresso de cinema não é um formulário simples. Assento é recurso escasso, duas pessoas podem clicar no mesmo lugar e a porta precisa de um ingresso que não dá para forjar nem reusar na sessão errada.",
      decisions: [
        "Mapa de assentos em vez de entrada geral, para a concorrência ser real.",
        "Reserva de 10 minutos com SELECT … FOR UPDATE para o MySQL serializar a compra.",
        "Dados do QR criptografados com AES-256-GCM (CR2.…), ilegíveis sem o segredo.",
        "Atualização ao vivo dos assentos enquanto outras pessoas compram.",
        "Papéis de cliente, organizador e portaria, com cadastro da equipe só por convite.",
      ],
      contribution:
        "Desenhei e entreguei o produto de ponta a ponta: front-end em React, API Express + MySQL, reserva de assento, criptografia do QR, validação na porta, Docker, CI/CD e publicações na Vercel + Fly.io.",
      evidence: "App no ar · reserva de assento · QR AES-256-GCM · validação · Docker + CI",
    },
  },
  {
    name: "API Pizzaria",
    tagline: "API REST de pizzaria",
    description: "API em Java para gerenciar uma pizzaria — prática de back-end com modelagem real de recursos.",
    tech: ["Java", "Spring Boot"],
    github: "https://github.com/szrayane/api-pizzaria",
    stats: "REST · back-end Java",
    featured: false,
  },
  {
    name: "PI — Controle Financeiro",
    tagline: "Controle financeiro para estudantes",
    description: "Sistema de controle financeiro feito para estudantes.",
    tech: ["Java"],
    github: "https://github.com/szrayane/PI-student-finance",
    stats: "Projeto acadêmico · finanças pessoais",
    featured: false,
  },
  {
    name: "Sistema de Chamados",
    tagline: "Mesa de suporte",
    description: "Sistema para abrir e gerenciar chamados de suporte.",
    tech: ["Java"],
    github: "https://github.com/szrayane/sistema-chamados",
    stats: "Fluxo de chamados",
    featured: false,
  },
  {
    name: "PI — Sistema de Cadastro",
    tagline: "Cadastro orientado a objetos",
    description: "Sistema de cadastro feito como projeto integrador.",
    tech: ["Java", "POO"],
    github: "https://github.com/szrayane/PI-SistemaCadastro",
    stats: "POO · acadêmico",
    featured: false,
  },
  {
    name: "Amigo Secreto",
    tagline: "Sorteio de amigo secreto",
    description: "App simples para sortear nomes de amigo secreto.",
    tech: ["JavaScript"],
    github: "https://github.com/szrayane/amigo-secreto",
    stats: "Lógica de sorteio",
    featured: false,
  },
  {
    name: "Jogo do Número Secreto",
    tagline: "Jogo de adivinhação",
    description: "Jogo de adivinhar o número, feito em JavaScript.",
    tech: ["JavaScript"],
    github: "https://github.com/szrayane/jogo-numero-secreto",
    stats: "Prática de lógica",
    featured: false,
  },
  {
    name: "RPG de Texto",
    tagline: "RPG textual",
    description: "RPG simples feito para praticar lógica.",
    tech: ["Java"],
    github: "https://github.com/szrayane/jogo_rpg",
    stats: "Lógica de jogo",
    featured: false,
  },
  {
    name: "Modo claro / escuro",
    tagline: "Alternância de tema",
    description: "Implementação de tema claro e escuro.",
    tech: ["CSS", "JavaScript"],
    github: "https://github.com/szrayane/modo_dark_ligth",
    stats: "Experimento de interface",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const additionalProjects = projects.filter((project) => !project.featured);

export function getProject(name: string) {
  const project = projects.find((item) => item.name === name);
  if (!project) throw new Error(`Projeto não encontrado: ${name}`);
  return project;
}

export const aboutCopy = {
  heading: "Como eu trabalho.",
  subheading: "Back-end primeiro, cabeça de produto, sistemas de verdade.",
  paragraphs: [
    "Sou estudante de Análise e Desenvolvimento de Sistemas no SENAC (desde 08/2023) e gosto de resolver problemas concretos: APIs, consistência de dados e fluxos que as pessoas realmente usam.",
    "No PagBank trabalhei com back-end em Java, integração de APIs, testes e entrega ágil. No bootcamp #ElasTech fiz um sistema de chamados com autenticação e Swagger. No Mac do portfólio o destaque é o Aurora World, um platformer 2D original. O CineRay continua como produto: ingressos com reserva de assento e QR criptografado.",
  ],
  fit: "Melhor encaixe: times de back-end ou full stack em que eu possa cuidar de APIs, dados e o caminho da ideia até o produto funcionando.",
};
