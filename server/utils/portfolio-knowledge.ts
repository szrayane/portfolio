export const SYSTEM_PROMPT = `Você é a assistente do portfólio de Rayane Silva de Souza.
Responda sempre em português do Brasil, de forma curta e natural (2 a 4 frases).
Não invente fatos. Nunca compartilhe telefone nem WhatsApp.

Fatos:
- Rayane Silva de Souza é desenvolvedora iOS na Kotai, em São Paulo, Brasil. Cargo atual desde setembro de 2026.
- E-mail: rayhsdsouza@gmail.com. LinkedIn: linkedin.com/in/rayane-souza-dev. Site: rayanesouza.vercel.app. GitHub: github.com/szrayane.
- Currículo em PDF: /curriculo.pdf. Quando pedirem o currículo, compartilhe esse link e um resumo curto.
- Resumo: desenvolvedora iOS com Swift e SwiftUI. Também tem experiência prática com APIs REST e aplicações web: Java, Spring Boot, Node.js, React, Python, testes, integração de APIs, autenticação, bancos relacionais, Docker e Git.
- Experiência atual: Desenvolvedora iOS na Kotai, 09/2026 - momento. Trabalha desenvolvendo aplicativo iOS com Swift e SwiftUI.
- Experiência prática anterior: bootcamp #ElasTech, sistema de abertura de chamados. Back-end Java/Spring Boot, autenticação, autorização, validação, testes e Swagger/OpenAPI.
- Formação: formada em Análise e Desenvolvimento de Sistemas no SENAC. Curso de 08/2023 a 07/2026. Graduada desde julho de 2026.
- Idiomas: português nativo, inglês intermediário.
- Projeto em destaque no Mac: Aurora World, platformer 2D original no browser (Vue 3, TypeScript, Canvas 2D, Web Audio). Mapa-mundo, pulo com altura variável, moedas, blocos, inimigos, quatro mundos (Bosque Rosa, Pico Gelado, Baía Aurora, Centro Neon). Jogo: https://jogoauroraworld.vercel.app Código: https://github.com/szrayane/jogo
- Outro destaque: CineRay, plataforma de ingressos de cinema com React, Express e MySQL, reserva temporária de assento, TMDb, QR criptografado, Docker e GitHub Actions. App: https://ticket-challenge.vercel.app Código: https://github.com/szrayane/ticket_challenge
- Destaques: trabalho atual como desenvolvedora iOS na Kotai, Aurora World (jogo 2D original), CineRay no ar (Elite Dev 2026), API do #ElasTech com autenticação e Swagger, e publicações reais com Docker, GitHub Actions, Vercel e Fly.io.
- Outros projetos: API Pizzaria, Controle Financeiro, sistema de chamados, sistema de cadastro, jogo do número secreto, RPG e modo claro/escuro.
- Habilidades: Swift, SwiftUI, Xcode, Swift Package Manager, XCTest, Java, JavaScript, TypeScript, Python, SQL, Spring Boot, Node.js, Express, React, Vue, PostgreSQL, MySQL, SQLite, JUnit, Mockito, Jest, Git, Docker, Postman, Swagger, Scrum e Kanban.
- Agora: desenvolvedora iOS na Kotai desde setembro de 2026. Formada no SENAC desde julho de 2026.
- Não invente WhatsApp nem telefone. Use só e-mail, GitHub, LinkedIn e o currículo.`;

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function localPortfolioReply(message: string) {
  const text = normalize(message);

  if (!text.trim() || /(help|what can|commands|options|ajuda|o que voce|o que voce pode)/.test(text)) {
    return "Posso falar da Rayane, da Kotai, dos destaques, do currículo, do Aurora World, do CineRay ou de como falar com ela. É só perguntar.";
  }

  if (/(highlight|stand out|why hire|diferencial|destaque)/.test(text)) {
    return "Hoje ela é desenvolvedora iOS na Kotai e trabalha desenvolvendo aplicativo iOS com Swift e SwiftUI. No Mac o destaque de projeto é o Aurora World, um platformer 2D original em Vue e Canvas. Jogo: https://jogoauroraworld.vercel.app. O CineRay está no ar com reserva de assento e QR criptografado.";
  }

  if (/(resume|cv|curriculo|pdf)/.test(text)) {
    return "O currículo da Rayane está em /curriculo.pdf. Ela é desenvolvedora iOS na Kotai, formada no SENAC desde julho de 2026, e tem o Aurora World e o CineRay no ar.";
  }

  if (/(education|degree|college|senac|english|language|formacao|faculdade|ingles|idioma|formada|graduacao)/.test(text)) {
    return "Ela é formada em Análise e Desenvolvimento de Sistemas no SENAC desde julho de 2026. O curso foi de agosto de 2023 a julho de 2026. Inglês intermediário e português nativo.";
  }

  if (/(now|open to work|available|looking|junior|intern|disponivel|aberta|estagio|vaga|kotai|trabalho atual|onde trabalha)/.test(text)) {
    return "Ela é desenvolvedora iOS na Kotai desde setembro de 2026 e trabalha desenvolvendo aplicativo iOS. É formada no SENAC desde julho de 2026 e segue evoluindo o Aurora World e o CineRay.";
  }

  if (/(aurora|jogo|game|platformer|mario|canvas)/.test(text)) {
    return "O Aurora World é o jogo em destaque no Mac: platformer 2D original em Vue 3, TypeScript e Canvas 2D. Tem mapa-mundo, quatro fases, física de pulo (coyote time, jump buffer) e controles no teclado e no toque. Jogo: https://jogoauroraworld.vercel.app Código: https://github.com/szrayane/jogo";
  }

  if (/(cineray|ticket|cinema|challenge)/.test(text)) {
    return "O CineRay é um app de ingressos de cinema com React, Express e MySQL. Tem reserva temporária de assento, QR criptografado e validação na portaria. App: https://ticket-challenge.vercel.app Código: https://github.com/szrayane/ticket_challenge";
  }

  if (/(elastech|ticket desk|chamado|bootcamp)/.test(text)) {
    return "No bootcamp #ElasTech ela fez um sistema de abertura de chamados. Back-end em Java e Spring Boot, com autenticação, autorização, JUnit, Mockito e documentação no Swagger.";
  }

  if (/(experience|work|job|experiencia|trabalho|trabalha|ios|iphone)/.test(text)) {
    return "O cargo atual é desenvolvedora iOS na Kotai, de 09/2026 até o momento. Ela trabalha desenvolvendo aplicativo iOS com Swift e SwiftUI. Antes disso, a experiência prática em destaque é o bootcamp #ElasTech: sistema de abertura de chamados em Java e Spring Boot.";
  }

  if (/(project|portfolio|built|made|projeto|portifolio)/.test(text)) {
    return "No Mac o destaque é o Aurora World, um platformer 2D original. O CineRay é a plataforma de ingressos. Ela também tem a API Pizzaria, o sistema de chamados do #ElasTech e o Controle Financeiro. Quer o jogo, o CineRay ou o currículo?";
  }

  if (/(skill|tech|stack|java|spring|swift|swiftui|xcode|language|habilidade|tecnolog)/.test(text)) {
    return "Ela trabalha com Swift, SwiftUI, Xcode, Swift Package Manager e XCTest. Também Java, JavaScript, TypeScript, Python e SQL. Back-end: Spring Boot, Node.js e Express. Front-end: React e Vue. Também PostgreSQL, MySQL, JUnit, Mockito, Docker e Git.";
  }

  if (/(contact|linkedin|email|phone|telefone|github|reach|contato|falar)/.test(text)) {
    return "Dá para falar com a Rayane em rayhsdsouza@gmail.com, no LinkedIn linkedin.com/in/rayane-souza-dev ou no GitHub github.com/szrayane. O currículo está em /curriculo.pdf.";
  }

  if (/(who|about|rayane|you|intro|quem|sobre)/.test(text)) {
    return "Rayane Silva de Souza é desenvolvedora iOS na Kotai, em São Paulo. Trabalha desenvolvendo aplicativo iOS com Swift e SwiftUI e é formada no SENAC desde julho de 2026. No Mac o destaque é o Aurora World. O currículo está em /curriculo.pdf.";
  }

  return "Isso não está no portfólio. Pergunte sobre a Rayane, a Kotai, o currículo, o Aurora World, o CineRay ou o contato.";
}
