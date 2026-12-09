// ARQUIVO GERADO — não edite à mão. Edite data/skills.json e rode: node scripts/build-data.mjs
window.SKILLS_DB = {
  "versao": "1.0.0",
  "coletadoEm": "2026-12-09",
  "fonteDados": "Estrelas, licenças e atividade são verificadas no GitHub a cada coleta; a linguagem é atualizada quando a API fornece esse dado. Descrições editoriais baseadas nos READMEs; a data da última coleta aparece em coletadoEm.",
  "categorias": [
    {
      "id": "tokens",
      "nome": "Economia de tokens e contexto",
      "icone": "◌"
    },
    {
      "id": "programacao",
      "nome": "Programação e revisão de código",
      "icone": "⌘"
    },
    {
      "id": "multiagentes",
      "nome": "Múltiplos agentes e orquestração",
      "icone": "⬡"
    },
    {
      "id": "prompts",
      "nome": "Criação e melhoria de prompts",
      "icone": "❝"
    },
    {
      "id": "escrita",
      "nome": "Escrita e comunicação",
      "icone": "✎"
    },
    {
      "id": "pesquisa",
      "nome": "Pesquisa e análise",
      "icone": "◈"
    },
    {
      "id": "automacao",
      "nome": "Automação de tarefas",
      "icone": "⚙"
    },
    {
      "id": "documentacao",
      "nome": "Documentação",
      "icone": "▤"
    },
    {
      "id": "seguranca",
      "nome": "Segurança e auditoria",
      "icone": "◉"
    },
    {
      "id": "planejamento",
      "nome": "Planejamento e gestão de projetos",
      "icone": "▦"
    },
    {
      "id": "testes",
      "nome": "Testes e depuração",
      "icone": "✓"
    },
    {
      "id": "design",
      "nome": "Interface, UX e design",
      "icone": "◐"
    }
  ],
  "skills": [
    {
      "id": "superpowers",
      "nome": "Superpowers",
      "autor": "obra",
      "repo": "https://github.com/obra/superpowers",
      "stars": 335391,
      "atualizadoEm": "2026-12-08",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "programacao",
        "testes",
        "planejamento",
        "multiagentes"
      ],
      "tags": [
        "tdd",
        "workflow",
        "brainstorm",
        "subagentes",
        "metodologia",
        "git-worktree"
      ],
      "destaque": true,
      "paraQueServe": "Framework de skills que impõe uma metodologia completa de desenvolvimento: brainstorm, planejamento, TDD rigoroso, execução por subagentes e revisão final.",
      "quandoUsar": "Em qualquer feature não trivial: quando você quer que o Claude planeje antes de codar, escreva testes antes da implementação e trabalhe em etapas verificáveis em vez de gerar um bloco gigante de código de uma vez.",
      "beneficios": [
        "Reduz retrabalho: o plano é aprovado antes de qualquer linha de código",
        "TDD obrigatório — cada mudança nasce com teste que falha primeiro",
        "Skills de debugging sistemático, revisão de código e execução paralela inclusas",
        "Metodologia consistente entre sessões e entre membros do time"
      ],
      "economiaTokens": "O trabalho pesado é delegado a subagentes com contexto limpo e focado; a conversa principal guarda só o plano e as decisões, evitando inflar o contexto com diffs e logs.",
      "qualidadeRespostas": "O ciclo brainstorm → spec → plano → TDD força o modelo a raciocinar antes de agir, o que reduz alucinação de requisitos e código que 'parece pronto' mas não roda.",
      "multiAgentes": "É nativamente orientado a subagentes: cada tarefa do plano é executada por um agente isolado e revisada por outro, com o agente principal atuando como coordenador.",
      "melhorias": {
        "raciocinio": "Separa fase de pensar da fase de executar",
        "programacao": "TDD e revisão embutidos no fluxo",
        "produtividade": "Planos viram execução em lote com menos idas e vindas"
      },
      "instalacao": "No Claude Code, execute /plugin install superpowers@claude-plugins-official. Se preferir o marketplace do autor, execute /plugin marketplace add obra/superpowers-marketplace e depois /plugin install superpowers@superpowers-marketplace.",
      "exemploUso": "Peça 'brainstorm: quero adicionar exportação de relatórios em PDF' — a skill conduz perguntas, gera uma spec, monta o plano de implementação e executa cada etapa com testes.",
      "promptInicial": "Utilize a Skill Superpowers para executar o planejamento e a implementação desta feature com TDD, começando pelo brainstorm da especificação. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "backend",
        "frontend",
        "api",
        "testes",
        "planejamento",
        "mvp"
      ],
      "tipo": "skill",
      "facilidade": "medio"
    },
    {
      "id": "anthropic-skills",
      "nome": "Agent Skills (oficial Anthropic)",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/skills",
      "stars": 206288,
      "atualizadoEm": "2026-12-04",
      "licenca": "Apache-2.0 (maioria das skills)",
      "linguagem": "Python",
      "categorias": [
        "escrita",
        "documentacao",
        "programacao",
        "design"
      ],
      "tags": [
        "oficial",
        "docx",
        "pptx",
        "xlsx",
        "pdf",
        "artifacts",
        "mcp-builder",
        "template",
        "skill-creator",
        "claude-api",
        "frontend-design",
        "webapp-testing",
        "internal-comms",
        "doc-coauthoring",
        "academy-guide",
        "discernment-nudge"
      ],
      "destaque": true,
      "paraQueServe": "Repositório oficial da Anthropic com exemplos de skills para documentos Word, PowerPoint, Excel e PDF, criação visual, desenvolvimento, comunicação e construção de servidores MCP. Inclui também skill-creator e referências para criar skills próprias.",
      "quandoUsar": "Quando você precisa criar ou editar um arquivo Office/PDF, quer testar exemplos oficiais de design, desenvolvimento ou comunicação, ou precisa de um ponto de partida mantido pela Anthropic para criar uma skill.",
      "beneficios": [
        "Exemplos oficiais que cobrem documentos, design, desenvolvimento técnico e comunicação",
        "As skills de documentos são as mesmas que alimentam recursos de criação de arquivos do Claude",
        "O repositório inclui skill-creator, template e especificação para criar skills",
        "Pode ser instalado como plugin no Claude Code e também usado com Claude.ai e a API"
      ],
      "economiaTokens": "Cada skill usa progressive disclosure: o modelo carrega só o SKILL.md enxuto e busca scripts e referências apenas quando precisa, em vez de manter instruções gigantes no contexto o tempo todo.",
      "qualidadeRespostas": "As skills de documentos incluem instruções e validações para arquivos complexos. Doc Coauthoring orienta a revisão colaborativa de textos, e Discernment Nudge propõe perguntas para checar fatos e premissas da resposta.",
      "multiAgentes": "Skills são arquivos portáveis: o mesmo conjunto pode ser dado a vários agentes/subagentes para padronizar como todos geram documentos.",
      "melhorias": {
        "escrita": "Documentos corporativos com estrutura e formatação reais",
        "produtividade": "Entregáveis prontos sem conversão manual",
        "programacao": "claude-api, mcp-builder, webapp-testing e frontend-design orientam tarefas técnicas e visuais"
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add anthropics/skills. Abra /plugin para escolher entre document-skills, example-skills, claude-api, academy-guide e discernment-nudge. Para instalar o pacote de documentos diretamente, use /plugin install document-skills@anthropic-agent-skills. No Claude.ai, abra Personalizar → Habilidades para ver as opções disponíveis no seu plano.",
      "exemploUso": "'Transforme estas anotações em uma apresentação .pptx editável, com narrativa clara, layout consistente e dados revisados' — a skill pptx traz instruções e scripts para criar e conferir o arquivo.",
      "promptInicial": "Utilize a Skill docx (Agent Skills da Anthropic) para executar a geração deste documento formatado. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "conteudo",
        "documentacao",
        "saas",
        "dados",
        "escritorio"
      ],
      "tipo": "colecao",
      "facilidade": "facil"
    },
    {
      "id": "ruflo",
      "nome": "Ruflo (ex Claude-Flow)",
      "autor": "ruvnet",
      "repo": "https://github.com/ruvnet/ruflo",
      "stars": 83734,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "multiagentes",
        "automacao"
      ],
      "tags": [
        "swarm",
        "orquestracao",
        "hive-mind",
        "memoria",
        "mcp",
        "paralelismo"
      ],
      "destaque": true,
      "paraQueServe": "Meta-harness de orquestração que coordena enxames (swarms) de agentes Claude trabalhando em paralelo, com memória persistente, filas de tarefas e fluxos autônomos.",
      "quandoUsar": "Em tarefas grandes demais para um agente só: migrações amplas, geração de módulos independentes em paralelo, pipelines em que pesquisador, implementador e revisor precisam rodar simultaneamente.",
      "beneficios": [
        "Dezenas de agentes coordenados com topologias configuráveis",
        "Memória persistente compartilhada entre sessões e agentes",
        "Integração via MCP com Claude Code sem sair do terminal",
        "Reduz o tempo de parede de tarefas paralelizáveis"
      ],
      "economiaTokens": "Cada agente do swarm recebe apenas a fatia de contexto da sua tarefa; a memória compartilhada evita repassar o histórico completo a cada agente.",
      "qualidadeRespostas": "Papéis especializados (arquiteto, codador, revisor) avaliam o trabalho uns dos outros, criando verificação cruzada em vez de uma única opinião.",
      "multiAgentes": "É o próprio propósito da ferramenta: spawn, coordenação, consenso e monitoramento de múltiplos agentes são primitivos nativos.",
      "melhorias": {
        "raciocinio": "Decomposição explícita de problemas em subtarefas",
        "produtividade": "Execução paralela de trabalho independente",
        "analise": "Agentes de pesquisa dedicados alimentam os executores"
      },
      "instalacao": "npx ruflo@latest init (projeto renomeado de claude-flow para ruflo — confira o README para o comando atual da sua versão)",
      "exemploUso": "'Orquestre um swarm para migrar estes 40 componentes de JavaScript para TypeScript' — o orquestrador divide, distribui entre agentes paralelos e consolida os resultados.",
      "promptInicial": "Utilize a Skill Ruflo para executar a orquestração desta tarefa em múltiplos agentes paralelos com papéis definidos. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "multiagentes",
        "backend",
        "migracao",
        "automacao"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "context7",
      "nome": "Context7",
      "autor": "upstash",
      "repo": "https://github.com/upstash/context7",
      "stars": 66169,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "documentacao",
        "tokens",
        "programacao"
      ],
      "tags": [
        "mcp",
        "docs-atualizadas",
        "bibliotecas",
        "api-reference",
        "anti-alucinacao"
      ],
      "destaque": true,
      "paraQueServe": "Servidor MCP que injeta documentação atualizada e específica da versão de milhares de bibliotecas diretamente no contexto do modelo, no momento do uso.",
      "quandoUsar": "Sempre que o código depende de frameworks que mudam rápido (Next.js, Prisma, LangChain...): o modelo para de sugerir APIs descontinuadas do treinamento e passa a usar a doc real da versão do seu projeto.",
      "beneficios": [
        "Elimina código baseado em APIs obsoletas ou inventadas",
        "Documentação sob demanda, sem abrir navegador",
        "Cobre milhares de bibliotecas com exemplos de código reais",
        "Funciona em Claude Code, Cursor, Windsurf e outros clientes MCP"
      ],
      "economiaTokens": "Traz somente os trechos de documentação relevantes para a pergunta, em vez de você colar páginas inteiras de docs no chat — e evita ciclos de tentativa/erro que queimam tokens.",
      "qualidadeRespostas": "Respostas fundamentadas na documentação oficial da versão exata, reduzindo drasticamente alucinação de métodos e parâmetros.",
      "multiAgentes": "Como servidor MCP, pode ser plugado em todos os agentes de um pipeline ao mesmo tempo, garantindo que todos consultem a mesma fonte de verdade.",
      "melhorias": {
        "programacao": "Código correto para a versão real das dependências",
        "analise": "Comparação fundamentada entre bibliotecas",
        "produtividade": "Menos depuração de APIs que não existem"
      },
      "instalacao": "claude mcp add context7 -- npx -y @upstash/context7-mcp (ou adicione ao arquivo de configuração MCP do seu cliente)",
      "exemploUso": "'use context7: como faço streaming de Server Actions no Next.js 15?' — a resposta vem baseada na doc atual do Next.js 15, não na memória do modelo.",
      "promptInicial": "Utilize a Skill Context7 para executar esta implementação consultando a documentação atualizada das bibliotecas do projeto. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "backend",
        "api",
        "saas",
        "integracao",
        "documentacao"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "bmad-method",
      "nome": "BMAD-METHOD",
      "autor": "bmad-code-org",
      "repo": "https://github.com/bmad-code-org/BMAD-METHOD",
      "stars": 56419,
      "atualizadoEm": "2026-12-09",
      "licenca": "Ver repositório",
      "linguagem": "Python",
      "categorias": [
        "planejamento",
        "multiagentes",
        "documentacao"
      ],
      "tags": [
        "agile",
        "prd",
        "arquitetura",
        "product-owner",
        "scrum",
        "greenfield"
      ],
      "destaque": false,
      "paraQueServe": "Metodologia ágil dirigida por agentes de IA: personas de Analista, PM, Arquiteto, Scrum Master, Dev e QA colaboram para transformar uma ideia em PRD, arquitetura e histórias implementáveis.",
      "quandoUsar": "No início de projetos (greenfield) ou de módulos grandes, quando a dor é transformar uma ideia vaga em requisitos, arquitetura e backlog executável antes de escrever código.",
      "beneficios": [
        "PRD e documento de arquitetura gerados com método, não improviso",
        "Histórias autocontidas que carregam o contexto necessário para o dev",
        "Papéis com responsabilidades claras reduzem requisitos esquecidos",
        "Funciona no Claude Code e em outras ferramentas agênticas"
      ],
      "economiaTokens": "As histórias encapsulam só o contexto necessário para cada implementação, então o agente dev não precisa reler o projeto inteiro a cada tarefa.",
      "qualidadeRespostas": "Cada persona questiona o trabalho da anterior (PM revisa analista, arquiteto revisa PM), simulando as revisões de um time real.",
      "multiAgentes": "Estruturado como time de agentes: cada papel é um agente com prompt e responsabilidade próprios, encadeados em fluxo de trabalho definido.",
      "melhorias": {
        "raciocinio": "Decomposição disciplinada de produto em épicos e histórias",
        "escrita": "PRDs e specs com estrutura profissional",
        "produtividade": "Backlog pronto para execução contínua"
      },
      "instalacao": "npx bmad-method install (instalador interativo que configura os agentes no seu projeto)",
      "exemploUso": "'Quero construir um app de agendamento para clínicas' — o fluxo BMAD conduz da análise de mercado ao PRD, à arquitetura e às histórias prontas para o agente dev implementar.",
      "promptInicial": "Utilize a Skill BMAD-METHOD para executar o planejamento completo deste produto, do levantamento de requisitos às histórias de implementação. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "mvp",
        "startup",
        "planejamento",
        "greenfield"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "awesome-claude-code",
      "nome": "Awesome Claude Code",
      "autor": "hesreallyhim",
      "repo": "https://github.com/hesreallyhim/awesome-claude-code",
      "stars": 59722,
      "atualizadoEm": "2026-12-09",
      "licenca": "Ver repositório",
      "linguagem": "Python",
      "categorias": [
        "pesquisa",
        "documentacao"
      ],
      "tags": [
        "awesome-list",
        "curadoria",
        "comandos",
        "hooks",
        "workflows",
        "claude-md"
      ],
      "destaque": false,
      "paraQueServe": "Curadoria contínua dos melhores recursos do ecossistema Claude Code: skills, comandos slash, hooks, arquivos CLAUDE.md exemplares, integrações e workflows testados pela comunidade.",
      "quandoUsar": "Quando você precisa descobrir se já existe uma solução pronta para o seu problema antes de construir do zero — ou quer referências de CLAUDE.md e comandos bem escritos para copiar.",
      "beneficios": [
        "Atualizado quase diariamente pela comunidade",
        "Filtra ruído: só entra recurso avaliado",
        "Ótima fonte de exemplos reais de CLAUDE.md e slash commands",
        "Ponto de partida para montar seu toolkit pessoal"
      ],
      "economiaTokens": "Aproveitar um comando ou skill já otimizado pela comunidade evita sessões longas de tentativa e erro construindo o seu.",
      "qualidadeRespostas": "Os recursos listados seguem boas práticas consolidadas, elevando o padrão das suas configurações e prompts.",
      "multiAgentes": "Indexa coleções de subagentes e ferramentas de orquestração, servindo de mapa para montar seu pipeline multiagente.",
      "melhorias": {
        "produtividade": "Descoberta rápida de soluções prontas",
        "programacao": "Padrões de configuração testados em produção"
      },
      "instalacao": "Não requer instalação: navegue pelo README e instale os recursos individuais que escolher, cada um com instruções próprias.",
      "exemploUso": "Procurando automatizar changelogs, você encontra na lista um slash command pronto, copia para .claude/commands/ e usa no minuto seguinte.",
      "promptInicial": "Utilize a Skill Awesome Claude Code para executar uma pesquisa dos recursos existentes que resolvem esta necessidade antes de construir algo novo. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "pesquisa",
        "produtividade",
        "cli",
        "configuracao"
      ],
      "tipo": "colecao",
      "facilidade": "facil"
    },
    {
      "id": "claude-cookbooks",
      "nome": "Claude Cookbooks",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/claude-cookbooks",
      "stars": 55906,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Jupyter Notebook",
      "categorias": [
        "pesquisa",
        "programacao",
        "prompts"
      ],
      "tags": [
        "oficial",
        "rag",
        "tool-use",
        "avaliacao",
        "embeddings",
        "visao",
        "notebooks"
      ],
      "destaque": false,
      "paraQueServe": "Coleção oficial de notebooks com receitas testadas para construir com a API do Claude: RAG, uso de ferramentas, subagentes, análise de PDFs e imagens, avaliação automática e classificação.",
      "quandoUsar": "Quando for implementar um padrão conhecido (RAG, roteamento, avaliador, extração estruturada) e quiser partir de código de referência da própria Anthropic em vez de descobrir a arquitetura sozinho.",
      "beneficios": [
        "Código executável e comentado, não pseudo-exemplos",
        "Padrões de arquitetura validados pela Anthropic",
        "Cobre do prompt básico a pipelines multimodais",
        "Base excelente para provas de conceito rápidas"
      ],
      "economiaTokens": "As receitas ensinam padrões eficientes (caching, chunking, roteamento para modelos menores) que reduzem o custo por chamada em produção.",
      "qualidadeRespostas": "Inclui receitas de avaliação e guardrails que ensinam a medir e melhorar sistematicamente a qualidade das saídas.",
      "multiAgentes": "Traz notebooks específicos de orquestração com subagentes e roteamento entre modelos, prontos para adaptar.",
      "melhorias": {
        "analise": "Pipelines de análise de documentos e dados prontos",
        "raciocinio": "Padrões de decomposição e avaliação de respostas",
        "programacao": "Integração correta com a API e tool use"
      },
      "instalacao": "git clone https://github.com/anthropics/claude-cookbooks.git e execute os notebooks com Jupyter (requer chave da API Anthropic)",
      "exemploUso": "Para adicionar busca semântica ao seu produto, adapte o notebook de RAG com citações: chunking, embeddings e prompt de resposta já vêm resolvidos.",
      "promptInicial": "Utilize a Skill Claude Cookbooks para executar a implementação deste padrão de IA partindo da receita oficial correspondente. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "dados",
        "api",
        "integracao",
        "pesquisa",
        "ia"
      ],
      "tipo": "curso",
      "facilidade": "tecnico"
    },
    {
      "id": "wshobson-agents",
      "nome": "Agents (wshobson)",
      "autor": "wshobson",
      "repo": "https://github.com/wshobson/agents",
      "stars": 43383,
      "atualizadoEm": "2026-12-08",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "programacao",
        "multiagentes",
        "seguranca"
      ],
      "tags": [
        "subagentes",
        "marketplace",
        "especialistas",
        "code-review",
        "arquitetura",
        "plugins"
      ],
      "destaque": true,
      "paraQueServe": "Marketplace de plugins com dezenas de subagentes especialistas prontos — arquiteto backend, revisor de código, auditor de segurança, engenheiro de performance, especialistas por linguagem — que o Claude Code aciona automaticamente conforme a tarefa.",
      "quandoUsar": "Quando você quer opiniões de especialista sob demanda: revisão de segurança num PR, tuning de SQL, decisão de arquitetura — sem escrever você mesmo o prompt de cada persona.",
      "beneficios": [
        "Cobertura ampla: linguagens, infra, dados, segurança, qualidade",
        "Delegação automática: o agente certo assume a tarefa certa",
        "Prompts de persona mantidos e refinados pela comunidade",
        "Instalável como plugin em um comando"
      ],
      "economiaTokens": "Cada subagente roda com contexto isolado e enxuto da sua especialidade, em vez de um agente único carregando instruções de todas as disciplinas ao mesmo tempo.",
      "qualidadeRespostas": "Personas com escopo restrito produzem análises mais profundas que um generalista — o revisor de segurança só pensa em segurança.",
      "multiAgentes": "Feito para orquestração: os subagentes podem ser combinados em fluxos (arquiteto → implementador → revisor) dentro do Claude Code.",
      "melhorias": {
        "programacao": "Revisões e implementações por especialista",
        "analise": "Auditorias focadas por disciplina",
        "produtividade": "Delegação sem configurar personas manualmente"
      },
      "instalacao": "No Claude Code: /plugin marketplace add wshobson/agents e instale os agentes desejados — ou clone o repositório para ~/.claude/agents",
      "exemploUso": "Ao pedir 'revise a segurança deste endpoint de upload', o subagente security-auditor assume e devolve análise de vulnerabilidades com correções sugeridas.",
      "promptInicial": "Utilize a Skill Agents (wshobson) para executar esta tarefa delegando ao subagente especialista adequado. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "backend",
        "frontend",
        "api",
        "seguranca",
        "multiagentes",
        "revisao"
      ],
      "tipo": "skill",
      "facilidade": "medio"
    },
    {
      "id": "prompt-eng-tutorial",
      "nome": "Prompt Engineering Interactive Tutorial",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/prompt-eng-interactive-tutorial",
      "stars": 40363,
      "atualizadoEm": "2026-08-28",
      "licenca": "Ver repositório",
      "linguagem": "Jupyter Notebook",
      "categorias": [
        "prompts",
        "pesquisa"
      ],
      "tags": [
        "oficial",
        "curso",
        "few-shot",
        "chain-of-thought",
        "xml-tags",
        "exercicios"
      ],
      "destaque": false,
      "paraQueServe": "Curso interativo oficial da Anthropic, em 9 capítulos com exercícios práticos, que ensina a construir prompts robustos: papéis, exemplos, raciocínio passo a passo, tags XML e prevenção de alucinação.",
      "quandoUsar": "Quando seus prompts funcionam 'às vezes': o curso ensina a diagnosticar por que um prompt falha e a estruturá-lo para ser confiável — essencial antes de colocar prompts em produção.",
      "beneficios": [
        "Material oficial: as técnicas que a própria Anthropic recomenda",
        "Exercícios com correção automática, não só teoria",
        "Do básico ao avançado (prompts encadeados e com ferramentas)",
        "Aplicável a qualquer produto construído sobre a API"
      ],
      "economiaTokens": "Prompts bem estruturados acertam na primeira tentativa com mais frequência, cortando os ciclos de reformulação que multiplicam o consumo.",
      "qualidadeRespostas": "É literalmente um curso sobre isso: cada capítulo ataca uma causa comum de resposta ruim e ensina a correção estrutural.",
      "multiAgentes": "Prompts de sistema bem escritos são a base de qualquer persona de agente; o capítulo de encadeamento se aplica diretamente a pipelines multiagente.",
      "melhorias": {
        "escrita": "Instruções claras e não ambíguas",
        "raciocinio": "Uso correto de chain-of-thought e decomposição",
        "prompts": "Domínio das técnicas fundamentais"
      },
      "instalacao": "git clone https://github.com/anthropics/prompt-eng-interactive-tutorial.git e abra os notebooks — ou use a versão em Google Sheets indicada no README",
      "exemploUso": "No capítulo de few-shot, você reescreve um prompt de classificação que errava 30% dos casos e vê a taxa cair adicionando 3 exemplos bem escolhidos.",
      "promptInicial": "Utilize a Skill Prompt Engineering Interactive Tutorial para executar a revisão e o aprimoramento dos prompts deste projeto aplicando as técnicas do curso. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "prompts",
        "ia",
        "api",
        "produto-ia"
      ],
      "tipo": "curso",
      "facilidade": "facil"
    },
    {
      "id": "claude-code-router",
      "nome": "Claude Code Router",
      "autor": "musistudio",
      "repo": "https://github.com/musistudio/claude-code-router",
      "stars": 38549,
      "atualizadoEm": "2026-11-21",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "tokens",
        "automacao"
      ],
      "tags": [
        "roteamento",
        "multi-modelo",
        "custo",
        "proxy",
        "background-tasks"
      ],
      "destaque": false,
      "paraQueServe": "Camada de roteamento local que direciona cada requisição do Claude Code para o modelo mais adequado: tarefas pesadas para modelos fortes, tarefas triviais (background, resumo) para modelos baratos ou locais.",
      "quandoUsar": "Quando a conta de tokens importa: uso intenso diário, times com orçamento, ou quando você quer usar modelos diferentes por tipo de tarefa sem trocar de ferramenta.",
      "beneficios": [
        "Corte real de custo roteando tarefas simples para modelos baratos",
        "Suporte a múltiplos provedores e modelos locais",
        "Regras de roteamento configuráveis por tipo de tarefa",
        "Transparente: o fluxo do Claude Code não muda"
      ],
      "economiaTokens": "É o propósito central: tarefas de fundo e utilitárias deixam de consumir o modelo premium, e você paga o modelo caro só onde ele faz diferença.",
      "qualidadeRespostas": "Preserva o modelo mais capaz para o raciocínio difícil — a qualidade onde importa não é sacrificada pela economia.",
      "multiAgentes": "Em pipelines multiagente, permite dar a cada agente o modelo do seu porte: orquestrador forte, executores econômicos.",
      "instalacao": "npm install -g @musistudio/claude-code-router e inicie com ccr code (configure provedores em ~/.claude-code-router/config.json)",
      "exemploUso": "Você configura tarefas de background para um modelo local e mantém o principal para codar: a fatura mensal cai sem mudança perceptível no dia a dia.",
      "melhorias": {
        "produtividade": "Mesmo fluxo de trabalho com custo menor",
        "analise": "Visibilidade de qual modelo atende cada tarefa"
      },
      "promptInicial": "Utilize a Skill Claude Code Router para executar a configuração de roteamento de modelos deste ambiente, otimizando custo por tipo de tarefa. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "custo",
        "contexto",
        "automacao",
        "time"
      ],
      "tipo": "ferramenta",
      "facilidade": "tecnico"
    },
    {
      "id": "claude-code-templates",
      "nome": "Claude Code Templates",
      "autor": "davila7",
      "repo": "https://github.com/davila7/claude-code-templates",
      "stars": 34922,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "automacao",
        "programacao",
        "tokens"
      ],
      "tags": [
        "cli",
        "templates",
        "analytics",
        "hooks",
        "comandos",
        "setup"
      ],
      "destaque": false,
      "paraQueServe": "CLI que instala em segundos centenas de componentes prontos para o Claude Code — agentes, comandos, hooks, MCPs e configurações por framework — além de um dashboard local de analytics das suas sessões.",
      "quandoUsar": "Ao configurar o Claude Code num projeto novo (React, Django, Rails...) ou quando quiser monitorar uso, custo e desempenho das suas sessões em um painel local.",
      "beneficios": [
        "Setup de projeto em um comando, com boas práticas por stack",
        "Catálogo navegável de agentes e comandos da comunidade",
        "Dashboard de analytics local (uso, custos, histórico)",
        "Health check da sua instalação do Claude Code"
      ],
      "economiaTokens": "O dashboard expõe onde seus tokens estão sendo gastos, e as configurações por framework evitam contexto desnecessário nos prompts do projeto.",
      "qualidadeRespostas": "Templates de CLAUDE.md e comandos por stack dão ao modelo o contexto certo do framework desde a primeira mensagem.",
      "multiAgentes": "Instala coleções de subagentes prontas e permite combiná-las por projeto.",
      "melhorias": {
        "produtividade": "Onboarding de projeto instantâneo",
        "analise": "Métricas reais das suas sessões",
        "programacao": "Configurações otimizadas por framework"
      },
      "instalacao": "npx claude-code-templates@latest (assistente interativo; use --analytics para o dashboard local)",
      "exemploUso": "Num projeto Django novo: npx claude-code-templates@latest, escolha o template Django e ganhe CLAUDE.md, comandos e hooks calibrados para a stack.",
      "promptInicial": "Utilize a Skill Claude Code Templates para executar a configuração inicial deste projeto com os templates adequados à stack. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "setup",
        "frontend",
        "backend",
        "produtividade",
        "custo"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "awesome-agent-skills",
      "nome": "Awesome Agent Skills",
      "autor": "VoltAgent",
      "repo": "https://github.com/VoltAgent/awesome-agent-skills",
      "stars": 37951,
      "atualizadoEm": "2026-12-07",
      "licenca": "MIT",
      "linguagem": "—",
      "categorias": [
        "pesquisa",
        "documentacao"
      ],
      "tags": [
        "awesome-list",
        "skills-oficiais",
        "curadoria",
        "vercel",
        "stripe",
        "cloudflare"
      ],
      "destaque": true,
      "paraQueServe": "Maior diretório curado de skills de agentes: mais de 1.000 skills, incluindo as publicadas oficialmente por times como Anthropic, Vercel, Stripe, Cloudflare, Sentry e Figma, organizadas por categoria.",
      "quandoUsar": "Como primeiro lugar para procurar uma skill antes de escrever a sua: se você integra com um serviço grande, provavelmente já existe skill oficial do próprio time listada aqui.",
      "beneficios": [
        "Skills oficiais de fornecedores reunidas num só índice",
        "Compatível com Claude Code, Codex, Gemini CLI, Cursor e outros",
        "Organização por categoria facilita descoberta",
        "Atualização frequente pela comunidade"
      ],
      "economiaTokens": "Skills oficiais bem escritas usam progressive disclosure e instruções enxutas — usar uma pronta evita você manter blocos de instrução verbosos no seu CLAUDE.md.",
      "qualidadeRespostas": "Skills mantidas pelos próprios fornecedores refletem o jeito correto e atual de usar cada plataforma.",
      "multiAgentes": "O formato de skill é portável entre agentes: o índice serve de catálogo para equipar frotas inteiras de agentes com as mesmas capacidades.",
      "melhorias": {
        "produtividade": "Descoberta imediata de skills prontas",
        "programacao": "Integrações pelo caminho recomendado do fornecedor"
      },
      "instalacao": "Não requer instalação: navegue pelo índice e siga as instruções da skill escolhida (em geral, copiar a pasta para .claude/skills/ ou instalar via plugin).",
      "exemploUso": "Precisa integrar pagamentos? A skill oficial da Stripe listada no índice ensina o agente a usar a API atual, com os fluxos recomendados pelo próprio time da Stripe.",
      "promptInicial": "Utilize a Skill Awesome Agent Skills para executar a busca da skill mais adequada a esta integração antes de implementá-la manualmente. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "integracao",
        "api",
        "pesquisa",
        "saas"
      ],
      "tipo": "colecao",
      "facilidade": "facil"
    },
    {
      "id": "claude-task-master",
      "nome": "Task Master",
      "autor": "eyaltoledano",
      "repo": "https://github.com/eyaltoledano/claude-task-master",
      "stars": 28615,
      "atualizadoEm": "2026-12-02",
      "licenca": "MIT com Commons Clause",
      "linguagem": "JavaScript",
      "categorias": [
        "planejamento",
        "automacao"
      ],
      "tags": [
        "prd",
        "tarefas",
        "backlog",
        "mcp",
        "dependencias",
        "roadmap"
      ],
      "destaque": false,
      "paraQueServe": "Sistema de gestão de tarefas por IA: converte um PRD em backlog estruturado com dependências, prioridades e subtarefas, e alimenta o agente com a próxima tarefa certa a cada passo.",
      "quandoUsar": "Em projetos com dezenas de tarefas interdependentes, quando o agente começa a se perder no que já foi feito e no que vem a seguir — o Task Master vira a memória de trabalho do projeto.",
      "beneficios": [
        "PRD → backlog executável automaticamente",
        "Grafo de dependências evita implementar na ordem errada",
        "Integra por MCP com Claude Code, Cursor e outros",
        "Expansão de tarefas complexas em subtarefas sob demanda"
      ],
      "economiaTokens": "O agente recebe apenas a tarefa atual com seu contexto, em vez de reprocessar o plano inteiro do projeto a cada sessão.",
      "qualidadeRespostas": "Tarefas pequenas e bem definidas produzem implementações mais corretas que pedidos amplos e ambíguos.",
      "multiAgentes": "O backlog compartilhado permite que vários agentes puxem tarefas independentes em paralelo sem colidir.",
      "melhorias": {
        "produtividade": "Fluxo contínuo: sempre há uma próxima tarefa clara",
        "raciocinio": "Dependências explícitas entre partes do sistema",
        "analise": "Visão de progresso e complexidade do projeto"
      },
      "instalacao": "npm i -g task-master-ai e task-master init — ou adicione como servidor MCP no seu editor (ver README)",
      "exemploUso": "task-master parse-prd ./prd.txt gera o backlog; a cada 'próxima tarefa', o agente recebe a tarefa desbloqueada de maior prioridade com contexto para implementá-la.",
      "promptInicial": "Utilize a Skill Task Master para executar a decomposição deste PRD em tarefas com dependências e conduzir a implementação tarefa a tarefa. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "mvp",
        "planejamento",
        "backend",
        "frontend"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "superclaude",
      "nome": "SuperClaude Framework",
      "autor": "SuperClaude-Org",
      "repo": "https://github.com/SuperClaude-Org/SuperClaude_Framework",
      "stars": 23994,
      "atualizadoEm": "2026-12-03",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "prompts",
        "programacao",
        "multiagentes"
      ],
      "tags": [
        "personas",
        "comandos",
        "metodologia",
        "flags",
        "configuracao"
      ],
      "destaque": false,
      "paraQueServe": "Framework de configuração que adiciona ao Claude Code comandos especializados, personas cognitivas (arquiteto, analista, mentor, refatorador...) e metodologias de trabalho acionáveis por flags.",
      "quandoUsar": "Quando você repete os mesmos tipos de pedido e quer transformá-los em comandos consistentes — ou quer alternar o 'modo de pensar' do modelo (profundidade, persona, formato) sem reescrever prompts.",
      "beneficios": [
        "Dezenas de comandos prontos para fluxos comuns de engenharia",
        "Personas mudam a perspectiva de análise com uma flag",
        "Padroniza a interação do time inteiro com o Claude Code",
        "Instalação gerenciada com perfis e atualizações"
      ],
      "economiaTokens": "Comandos e personas encapsulam instruções longas que você deixaria de repetir em toda conversa; inclui modos de resposta compactos.",
      "qualidadeRespostas": "Cada persona aplica critérios da sua disciplina, produzindo análises mais focadas do que um prompt genérico.",
      "multiAgentes": "As personas funcionam como especialistas encadeáveis: analista investiga, arquiteto propõe, refatorador executa.",
      "melhorias": {
        "prompts": "Prompts complexos viram comandos reutilizáveis",
        "raciocinio": "Modos de análise profunda sob demanda",
        "programacao": "Fluxos padronizados de implementação e revisão"
      },
      "instalacao": "pipx install SuperClaude e SuperClaude install (ou pip install SuperClaude; veja o README para o instalador interativo)",
      "exemploUso": "/sc:analyze --persona-architect no seu backend devolve análise arquitetural estruturada; /sc:improve aplica refatorações com a persona de qualidade.",
      "promptInicial": "Utilize a Skill SuperClaude Framework para executar esta análise com a persona e o comando adequados ao objetivo. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "prompts",
        "produtividade",
        "time",
        "revisao"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "awesome-cc-subagents",
      "nome": "Awesome Claude Code Subagents",
      "autor": "VoltAgent",
      "repo": "https://github.com/VoltAgent/awesome-claude-code-subagents",
      "stars": 27053,
      "atualizadoEm": "2026-11-02",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "multiagentes",
        "programacao"
      ],
      "tags": [
        "subagentes",
        "colecao",
        "especialistas",
        "categorias",
        "production-ready"
      ],
      "destaque": false,
      "paraQueServe": "Coleção de mais de 100 subagentes especializados e categorizados — de engenharia de dados a DevOps, de revisão de código a produto — prontos para copiar para o seu Claude Code.",
      "quandoUsar": "Quando você precisa de um especialista pontual (ex.: revisor de Terraform, analista de dados, engenheiro de acessibilidade) e quer um prompt de subagente maduro em vez de escrever o seu do zero.",
      "beneficios": [
        "Mais de 100 personas prontas, organizadas por área",
        "Formato padrão de subagente do Claude Code (arquivos .md)",
        "Fácil de personalizar: edite o markdown e pronto",
        "Boa cobertura de nichos (SRE, dados, mobile, QA...)"
      ],
      "economiaTokens": "Subagentes rodam em contexto separado: a investigação pesada acontece fora da conversa principal e só o resultado volta.",
      "qualidadeRespostas": "Prompts de persona refinados pela comunidade extraem análises mais profundas por disciplina.",
      "multiAgentes": "É uma biblioteca de peças para montar seu time de agentes: escolha, combine e encadeie os especialistas necessários.",
      "melhorias": {
        "programacao": "Especialistas por linguagem e plataforma",
        "analise": "Personas dedicadas a dados e investigação",
        "produtividade": "Time de especialistas montado em minutos"
      },
      "instalacao": "Clone o repositório e copie os subagentes desejados para .claude/agents/ do projeto (ou ~/.claude/agents/ para uso global).",
      "exemploUso": "Copie database-optimizer.md para .claude/agents/ e peça 'otimize as queries lentas do relatório' — o subagente assume com prompt de DBA.",
      "promptInicial": "Utilize a Skill Awesome Claude Code Subagents para executar esta tarefa acionando o subagente especialista correspondente. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "multiagentes",
        "backend",
        "devops",
        "dados",
        "revisao"
      ],
      "tipo": "colecao",
      "facilidade": "medio"
    },
    {
      "id": "alireza-claude-skills",
      "nome": "Claude Skills (alirezarezvani)",
      "autor": "alirezarezvani",
      "repo": "https://github.com/alirezarezvani/claude-skills",
      "stars": 31102,
      "atualizadoEm": "2026-12-05",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "escrita",
        "automacao",
        "programacao"
      ],
      "tags": [
        "colecao",
        "marketing",
        "produto",
        "compliance",
        "negocios",
        "multi-dominio"
      ],
      "destaque": false,
      "paraQueServe": "Biblioteca com centenas de skills, agentes e comandos cobrindo além de engenharia: marketing, produto, compliance, finanças, operações e produtividade pessoal — para usar o Claude como equipe multidisciplinar.",
      "quandoUsar": "Quando o trabalho vai além do código: escrever material de lançamento, revisar contrato sob um checklist, montar análise financeira ou padronizar processos de negócio com o mesmo agente que desenvolve.",
      "beneficios": [
        "Cobertura rara de domínios de negócio, não só engenharia",
        "Centenas de skills organizadas e documentadas",
        "Compatível com Claude Code e outros agentes de código",
        "Referências e scripts personalizáveis por skill"
      ],
      "economiaTokens": "Skills por domínio carregam só o conhecimento da área na hora do uso, no padrão de progressive disclosure do formato oficial.",
      "qualidadeRespostas": "Checklists e critérios embutidos por área (ex.: compliance) tornam as saídas auditáveis em vez de genéricas.",
      "multiAgentes": "Inclui agentes prontos por função que podem compor um 'time virtual' de produto, marketing e engenharia.",
      "melhorias": {
        "escrita": "Conteúdo de marketing e comunicação com método",
        "analise": "Frameworks de análise de negócio prontos",
        "produtividade": "Um só ambiente para tarefas técnicas e de negócio"
      },
      "instalacao": "Clone o repositório e copie as skills desejadas para .claude/skills/ (o README traz a estrutura e opções de instalação por agente).",
      "exemploUso": "Com a skill de lançamento de produto, peça o kit completo de um release: anúncio, changelog, e-mail e post — todos seguindo o mesmo tom e estrutura.",
      "promptInicial": "Utilize a Skill Claude Skills (alirezarezvani) para executar esta tarefa com a skill do domínio correspondente. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "conteudo",
        "startup",
        "produto",
        "escritorio",
        "automacao"
      ],
      "tipo": "colecao",
      "facilidade": "medio"
    },
    {
      "id": "n8n-mcp",
      "nome": "n8n-MCP",
      "autor": "czlonkowski",
      "repo": "https://github.com/czlonkowski/n8n-mcp",
      "stars": 23360,
      "atualizadoEm": "2026-12-07",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "automacao",
        "documentacao"
      ],
      "tags": [
        "n8n",
        "workflows",
        "mcp",
        "integracao",
        "no-code"
      ],
      "destaque": false,
      "paraQueServe": "Servidor MCP que dá ao Claude conhecimento profundo dos nós do n8n (documentação, propriedades, operações) para construir e validar workflows de automação por conversa.",
      "quandoUsar": "Quando você automatiza processos com n8n: em vez de montar workflows nó a nó na interface, descreve o processo e o Claude gera o workflow correto, com os nós e parâmetros certos.",
      "beneficios": [
        "Cobre centenas de nós do n8n com documentação estruturada",
        "Valida configurações antes de você importar o workflow",
        "Acelera integrações entre sistemas sem escrever código",
        "Funciona com Claude Desktop, Claude Code, Cursor e outros"
      ],
      "economiaTokens": "O servidor entrega só a documentação do nó em uso, dispensando colar manuais do n8n no chat.",
      "qualidadeRespostas": "Com o schema real de cada nó em mãos, o modelo para de inventar propriedades e gera workflows que importam sem erro.",
      "multiAgentes": "Workflows n8n gerados podem orquestrar chamadas a outros agentes e serviços, virando a camada de automação do seu sistema multiagente.",
      "melhorias": {
        "produtividade": "Automações prontas a partir de descrição em linguagem natural",
        "analise": "Explicação de workflows existentes nó a nó"
      },
      "instalacao": "claude mcp add n8n-mcp -- npx n8n-mcp (configure as variáveis do seu n8n conforme o README para recursos de gestão)",
      "exemploUso": "'Crie um workflow: novo lead no formulário → valida e-mail → cria card no CRM → notifica no Slack' — o JSON do workflow sai pronto para importar.",
      "promptInicial": "Utilize a Skill n8n-MCP para executar a criação deste workflow de automação com os nós e parâmetros corretos. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "automacao",
        "integracao",
        "no-code",
        "api"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "ccusage",
      "nome": "ccusage",
      "autor": "ccusage",
      "repo": "https://github.com/ccusage/ccusage",
      "stars": 19805,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Rust",
      "categorias": [
        "tokens"
      ],
      "tags": [
        "cli",
        "custos",
        "relatorios",
        "monitoramento",
        "jsonl"
      ],
      "destaque": false,
      "paraQueServe": "CLI que analisa os logs locais do Claude Code e mostra relatórios de consumo de tokens e custo estimado por dia, sessão, projeto e janela de billing.",
      "quandoUsar": "Quando você quer saber para onde os tokens estão indo: qual projeto consome mais, quanto custaria em API o seu uso do plano, e se o ritmo atual vai estourar o limite da janela.",
      "beneficios": [
        "Zero configuração: roda direto sobre os logs locais",
        "Relatórios por dia, sessão, projeto e blocos de 5h",
        "Modo live para acompanhar a sessão em tempo real",
        "Rápido e leve"
      ],
      "economiaTokens": "Medir é o primeiro passo para economizar: os relatórios revelam sessões e padrões de uso desperdiçadores para você ajustar o fluxo.",
      "qualidadeRespostas": "Não altera as respostas — atua na camada de observabilidade do seu consumo.",
      "multiAgentes": "Em uso intenso com subagentes, mostra o custo real dos pipelines e ajuda a decidir onde vale usar modelos menores.",
      "melhorias": {
        "analise": "Visibilidade objetiva de consumo e custo",
        "produtividade": "Decisões de uso baseadas em dados"
      },
      "instalacao": "npx ccusage@latest (ou instale globalmente; subcomandos: daily, monthly, session, blocks --live)",
      "exemploUso": "npx ccusage blocks --live durante uma sessão pesada mostra o consumo da janela atual e a projeção de estouro antes que aconteça.",
      "promptInicial": "Utilize a Skill ccusage para executar uma análise do consumo de tokens deste ambiente e identificar os maiores focos de custo. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "custo",
        "contexto",
        "time"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "figma-context-mcp",
      "nome": "Figma Context MCP (Framelink)",
      "autor": "GLips",
      "repo": "https://github.com/GLips/Figma-Context-MCP",
      "stars": 16418,
      "atualizadoEm": "2026-12-08",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "design",
        "programacao"
      ],
      "tags": [
        "figma",
        "design-to-code",
        "mcp",
        "layout",
        "ui"
      ],
      "destaque": false,
      "paraQueServe": "Servidor MCP que entrega ao agente os dados estruturados de layout do Figma (hierarquia, espaçamentos, cores, tipografia) simplificados para implementação fiel de telas.",
      "quandoUsar": "Sempre que for implementar uma tela a partir de um design no Figma: cole o link do frame e o agente implementa com as medidas reais, em vez de adivinhar a partir de um screenshot.",
      "beneficios": [
        "Implementação fiel ao design em uma passada",
        "Dados de design limpos e reduzidos ao que importa para código",
        "Menos ciclos de 'ajusta o espaçamento' com o designer",
        "Funciona com Claude Code, Cursor e outros clientes MCP"
      ],
      "economiaTokens": "Simplifica e filtra a resposta da API do Figma antes de entregá-la ao modelo — contexto de design enxuto em vez do JSON bruto gigante do Figma.",
      "qualidadeRespostas": "Com valores exatos de espaçamento, cor e fonte, o código sai pixel-perfect sem inferência visual imprecisa.",
      "multiAgentes": "O agente de UI consome o Figma enquanto outros cuidam de lógica e testes — cada um com o contexto da sua camada.",
      "melhorias": {
        "programacao": "UI implementada com medidas reais do design",
        "produtividade": "Design-to-code em minutos",
        "analise": "Auditoria de consistência entre design e código"
      },
      "instalacao": "claude mcp add figma -- npx -y figma-developer-mcp --stdio (requer FIGMA_API_KEY; veja o README do Framelink)",
      "exemploUso": "'Implemente este frame em React com Tailwind: [link do Figma]' — o componente sai com os tokens de espaçamento e cor exatos do design.",
      "promptInicial": "Utilize a Skill Figma Context MCP para executar a implementação desta tela a partir dos dados reais do design no Figma. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "design",
        "mobile",
        "saas"
      ],
      "tipo": "ferramenta",
      "facilidade": "tecnico"
    },
    {
      "id": "agency-agents",
      "nome": "The Agency (Agency Agents)",
      "autor": "msitarzewski",
      "repo": "https://github.com/msitarzewski/agency-agents",
      "stars": 173861,
      "atualizadoEm": "2026-12-03",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "multiagentes",
        "design",
        "planejamento"
      ],
      "tags": [
        "agencia",
        "agentes",
        "especialistas",
        "marketing",
        "produto",
        "subagentes"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Uma agência inteira de especialistas em IA: mais de 230 agentes divididos em 18 divisões — engenharia, design, marketing, vendas, produto, testes, segurança, finanças e outras. Cada agente tem personalidade, jeito de trabalhar e entregas definidas.",
      "quandoUsar": "Quando você quer montar um \"time\" para o projeto — alguém para o front, alguém para o back, alguém para o marketing — em vez de pedir tudo para um Claude genérico.",
      "beneficios": [
        "Mais de 230 agentes especializados, não modelos de prompt genéricos",
        "Instale só as divisões que precisa (por exemplo, engenharia e segurança)",
        "Tem app para macOS, Linux e Windows que instala os agentes com um clique",
        "Também funciona no Cursor, Codex, Gemini CLI, Copilot e outros"
      ],
      "economiaTokens": "Cada agente traz só o conhecimento da sua especialidade, e você instala apenas as divisões que vai usar — sem carregar o catálogo inteiro.",
      "qualidadeRespostas": "Cada agente tem missão, fluxo de trabalho, entregas e métricas de sucesso definidos, então o resultado sai no formato de quem é da área.",
      "multiAgentes": "O README traz cenários prontos, como um MVP feito por Frontend Developer, Backend Architect, Growth Hacker, Rapid Prototyper e Reality Checker trabalhando juntos.",
      "melhorias": {
        "produtividade": "Um especialista para cada parte do projeto",
        "analise": "Checagem de qualidade antes de lançar (Reality Checker)",
        "escrita": "Marketing e vendas com voz de especialista"
      },
      "instalacao": "Sem terminal: baixe o app Agency Agents (agencyagents.app) e instale os agentes no Claude Code com um clique. Pelo terminal, depois de clonar o repositório: ./scripts/install.sh --tool claude-code (ou só algumas divisões: --division engineering,security).",
      "exemploUso": "Com os agentes instalados, peça: \"Ative o modo Frontend Developer e me ajude a criar um componente React\". Para um MVP, chame em sequência o Backend Architect, o Frontend Developer e o Reality Checker.",
      "promptInicial": "Utilize a Skill The Agency para executar esta tarefa com os agentes especialistas mais adequados de cada área, dividindo o trabalho entre eles. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "design",
        "mvp",
        "startup",
        "produto",
        "conteudo"
      ]
    },
    {
      "id": "claude-context",
      "nome": "Claude Context",
      "autor": "zilliztech",
      "repo": "https://github.com/zilliztech/claude-context",
      "stars": 12767,
      "atualizadoEm": "2026-11-24",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "tokens",
        "pesquisa",
        "programacao"
      ],
      "tags": [
        "busca-semantica",
        "embeddings",
        "vector-db",
        "codebase",
        "mcp",
        "indexacao"
      ],
      "destaque": false,
      "paraQueServe": "MCP de busca semântica de código: indexa o repositório inteiro em um banco vetorial e permite ao agente achar os trechos relevantes por significado, sem carregar a codebase no contexto.",
      "quandoUsar": "Em monorepos e codebases grandes, quando grep não basta ('onde tratamos retry de pagamento?') e carregar dezenas de arquivos no contexto seria caro ou impossível.",
      "beneficios": [
        "Busca por intenção, não só por texto exato",
        "Indexação incremental via merkle tree (só reindexa o que mudou)",
        "Escala para codebases de milhões de linhas",
        "Integra com Claude Code, Gemini CLI e outros via MCP"
      ],
      "economiaTokens": "Argumento central do projeto: em vez de encher o contexto com arquivos, o agente recupera só os trechos semanticamente relevantes — corte drástico de tokens em repositórios grandes.",
      "qualidadeRespostas": "O agente responde com base no código real relacionado, incluindo implementações que ele não teria encontrado por nome.",
      "multiAgentes": "O índice vetorial é compartilhável: todos os agentes do pipeline consultam a mesma base de conhecimento do código.",
      "melhorias": {
        "analise": "Compreensão de codebases grandes por semântica",
        "programacao": "Mudanças informadas por todo código relacionado",
        "produtividade": "Menos tempo procurando onde mexer"
      },
      "instalacao": "Adicione como MCP: npx @zilliz/claude-context-mcp@latest (requer chave de embedding — ex. OpenAI — e um Milvus/Zilliz Cloud; veja o README)",
      "exemploUso": "'Encontre onde aplicamos regras de desconto e me explique o fluxo' — a busca semântica retorna os trechos certos mesmo sem você saber os nomes dos arquivos.",
      "promptInicial": "Utilize a Skill Claude Context para executar a localização semântica do código relevante antes de qualquer modificação. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "backend",
        "monorepo",
        "contexto",
        "banco-de-dados",
        "legado"
      ],
      "tipo": "ferramenta",
      "facilidade": "tecnico"
    },
    {
      "id": "cc-usage-monitor",
      "nome": "Claude Code Usage Monitor",
      "autor": "Maciek-roboblog",
      "repo": "https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor",
      "stars": 8835,
      "atualizadoEm": "2026-07-05",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "tokens"
      ],
      "tags": [
        "monitor",
        "tempo-real",
        "previsao",
        "limites",
        "terminal"
      ],
      "destaque": false,
      "paraQueServe": "Monitor de terminal em tempo real do consumo do Claude Code, com previsões de quando o limite da janela será atingido e alertas antes de estourar.",
      "quandoUsar": "Em dias de uso intenso: deixe rodando num painel lateral e saiba, antes de começar uma tarefa grande, se o orçamento da janela atual comporta.",
      "beneficios": [
        "Previsão de estouro baseada no seu ritmo real",
        "Alertas visuais antes de atingir limites",
        "Visão por sessão, modelo e janela de billing",
        "Interface de terminal leve e clara"
      ],
      "economiaTokens": "Evita desperdiçar a janela em tarefas de baixa prioridade quando a previsão indica risco de estouro — planejamento de consumo em vez de surpresa.",
      "qualidadeRespostas": "Não interfere nas respostas; garante que o modelo certo esteja disponível quando você mais precisa.",
      "multiAgentes": "Com pipelines paralelos consumindo rápido, o monitor mostra o efeito agregado e ajuda a dosar o paralelismo.",
      "melhorias": {
        "produtividade": "Sessões planejadas pelo orçamento disponível",
        "analise": "Padrões de consumo visíveis em tempo real"
      },
      "instalacao": "pip install claude-monitor (ou uv tool install claude-monitor) e execute claude-monitor no terminal",
      "exemploUso": "Antes de rodar uma migração longa, o monitor mostra que a janela atual está 70% consumida — você agenda para a próxima janela e evita interrupção no meio.",
      "promptInicial": "Utilize a Skill Claude Code Usage Monitor para executar o acompanhamento do consumo desta sessão e alertar sobre risco de limite. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "custo",
        "contexto",
        "time"
      ],
      "tipo": "ferramenta",
      "facilidade": "medio"
    },
    {
      "id": "cc-security-review",
      "nome": "Claude Code Security Review",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/claude-code-security-review",
      "stars": 7315,
      "atualizadoEm": "2026-02-11",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "seguranca",
        "programacao"
      ],
      "tags": [
        "oficial",
        "github-action",
        "vulnerabilidades",
        "pull-request",
        "auditoria"
      ],
      "destaque": false,
      "paraQueServe": "GitHub Action oficial da Anthropic que roda análise de segurança com Claude em cada pull request, comentando vulnerabilidades encontradas com explicação e sugestão de correção.",
      "quandoUsar": "Em qualquer repositório que aceite PRs — especialmente com código de autenticação, pagamentos ou upload — para ter uma revisão de segurança automática antes do merge.",
      "beneficios": [
        "Revisão de segurança em todo PR, sem depender de disciplina humana",
        "Análise semântica com baixo ruído de falso positivo",
        "Comentários direto no diff, com severidade e correção",
        "Inclui o comando /security-review para uso local"
      ],
      "economiaTokens": "A análise roda focada no diff do PR, não na codebase inteira — revisão profunda com escopo mínimo.",
      "qualidadeRespostas": "Prompt de auditoria especializado e calibrado pela Anthropic encontra classes de vulnerabilidade que revisão casual deixa passar.",
      "multiAgentes": "Compõe pipelines de CI como o 'agente de segurança' do fluxo, ao lado de lint, testes e revisão funcional.",
      "melhorias": {
        "programacao": "Correções de segurança sugeridas no contexto do diff",
        "analise": "Classificação de severidade consistente"
      },
      "instalacao": "Adicione o workflow ao repositório usando a action anthropics/claude-code-security-review (exemplo de YAML no README; requer ANTHROPIC_API_KEY nos secrets).",
      "exemploUso": "Num PR que adiciona upload de arquivos, a action comenta: validação de tipo ausente e caminho não sanitizado — com o patch sugerido para ambos.",
      "promptInicial": "Utilize a Skill Claude Code Security Review para executar a auditoria de segurança destas alterações antes do merge. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "seguranca",
        "api",
        "saas",
        "backend",
        "ci"
      ],
      "tipo": "ferramenta",
      "facilidade": "tecnico"
    },
    {
      "id": "oneredoak-workflows",
      "nome": "Claude Code Workflows (OneRedOak)",
      "autor": "OneRedOak",
      "repo": "https://github.com/OneRedOak/claude-code-workflows",
      "stars": 3927,
      "atualizadoEm": "2026-10-09",
      "licenca": "MIT",
      "linguagem": "Markdown",
      "categorias": [
        "design",
        "programacao",
        "seguranca"
      ],
      "tags": [
        "design-review",
        "playwright",
        "workflows",
        "ui-review",
        "acessibilidade"
      ],
      "destaque": false,
      "paraQueServe": "Workflows testados em startup AI-native, com destaque para o de design review: o agente navega a interface com Playwright, avalia contra princípios de design e devolve revisão estruturada de UI/UX.",
      "quandoUsar": "Antes de mergear mudanças de interface: o workflow abre a tela real no navegador, verifica consistência visual, acessibilidade e estados de erro, e reporta como um design reviewer sênior.",
      "beneficios": [
        "Revisão de design automatizada sobre a UI real, não sobre o código",
        "Checklist inspirado em processos de empresas de ponta",
        "Inclui workflows de revisão de código e segurança",
        "Base excelente para adaptar ao seu design system"
      ],
      "economiaTokens": "A revisão é guiada por checklist objetivo, evitando idas e vindas subjetivas de 'melhora esse visual' que consomem sessões inteiras.",
      "qualidadeRespostas": "Avaliar a interface renderizada (screenshots reais) produz feedback muito mais concreto do que inferir aparência a partir do código.",
      "multiAgentes": "O design reviewer funciona como agente de QA visual no pipeline, ao lado dos agentes de implementação e testes.",
      "melhorias": {
        "analise": "Feedback de UI com evidência visual",
        "programacao": "Correções de acessibilidade e consistência apontadas no código",
        "produtividade": "Menos ciclos de revisão manual de interface"
      },
      "instalacao": "Copie os comandos e workflows do repositório para .claude/commands/ do seu projeto (requer Playwright MCP para os fluxos de navegador).",
      "exemploUso": "/design-review após implementar uma tela: o agente navega o fluxo, tira screenshots e lista problemas de espaçamento, contraste e estados vazios com prioridade.",
      "promptInicial": "Utilize a Skill Claude Code Workflows (OneRedOak) para executar a revisão de design desta interface navegando pela aplicação real. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "design",
        "saas",
        "revisao"
      ],
      "tipo": "skill",
      "facilidade": "tecnico"
    },
    {
      "id": "spec-kit",
      "nome": "Spec Kit (oficial GitHub)",
      "autor": "github",
      "repo": "https://github.com/github/spec-kit",
      "stars": 154757,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "planejamento",
        "documentacao",
        "programacao"
      ],
      "tags": [
        "spec-driven",
        "especificacao",
        "oficial",
        "requisitos",
        "tarefas",
        "bugfix"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "Kit de código aberto do GitHub para desenvolvimento guiado por especificação: você define o que construir e por quê, e o agente transforma a especificação em plano, tarefas e código funcionando. Também traz processos prontos para corrigir bugs e para avaliar ideias.",
      "quandoUsar": "Quando uma funcionalidade é grande o bastante para merecer uma especificação antes do código, ou quando você quer decidir se uma ideia vale o investimento antes de começar.",
      "beneficios": [
        "Mantido pelo GitHub",
        "Fluxo completo: princípios do projeto, especificação, plano, tarefas, implementação e convergência",
        "Extensão de bugs que avalia a causa, corrige e confirma que o problema original sumiu",
        "Funciona no Claude Code e em mais de 40 outros agentes"
      ],
      "economiaTokens": "Cada etapa deixa um documento no projeto (especificação, plano, tarefas), e o agente trabalha a partir dele em vez de reconstruir tudo. No Claude Code, a opção --no-model-invocation tira as descrições dos comandos do contexto até você chamá-los.",
      "qualidadeRespostas": "O README pede para revisar o resultado de cada etapa antes de seguir, e o /speckit-converge repete implementação e verificação até o código bater com a especificação.",
      "multiAgentes": "Dá para instalar mais de uma integração no mesmo projeto e trocar de agente sem refazer a especificação.",
      "melhorias": {
        "escrita": "Especificações e planos padronizados",
        "raciocinio": "Requisitos explícitos antes de decisões técnicas",
        "produtividade": "Menos retrabalho por desalinhamento"
      },
      "instalacao": "Precisa de Python 3.11+ e do uv. No terminal: uv tool install specify-cli e depois specify init meu-projeto --integration claude (num projeto que já existe: specify init --here --force --integration claude). Os comandos aparecem no Claude Code como /speckit-specify, /speckit-plan e afins.",
      "exemploUso": "No chat do Claude Code, um passo de cada vez: /speckit-constitution (princípios do projeto), /speckit-specify \"um organizador de fotos com álbuns por data\", /speckit-plan, /speckit-tasks, /speckit-implement e /speckit-converge — revisando cada resultado antes de seguir.",
      "promptInicial": "Utilize a Skill Spec Kit para executar esta funcionalidade pelo fluxo de especificação, plano e tarefas, revisando cada etapa antes de implementar. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "planejamento",
        "documentacao",
        "backend",
        "frontend"
      ]
    },
    {
      "id": "tdd-guard",
      "nome": "TDD Guard",
      "autor": "nizos",
      "repo": "https://github.com/nizos/tdd-guard",
      "stars": 2399,
      "atualizadoEm": "2026-12-06",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "testes",
        "programacao"
      ],
      "tags": [
        "tdd",
        "hooks",
        "enforcement",
        "vitest",
        "pytest",
        "qualidade"
      ],
      "destaque": false,
      "paraQueServe": "Guard automatizado via hooks do Claude Code que bloqueia modificações de código sem teste falhando correspondente — TDD deixa de ser recomendação e vira regra imposta.",
      "quandoUsar": "Quando o agente (ou o time) 'esquece' o TDD sob pressão: o guard intercepta cada edição e recusa implementação que não tenha nascido de um teste vermelho.",
      "beneficios": [
        "Impossível pular o ciclo red-green-refactor por descuido",
        "Suporte a Vitest, Jest, pytest, PHPUnit e outros",
        "Feedback imediato na própria sessão do Claude Code",
        "Configurável por projeto via hooks"
      ],
      "economiaTokens": "Código guiado por teste falha menos em produção — menos sessões futuras de depuração é a maior economia composta de tokens.",
      "qualidadeRespostas": "Força o modelo a definir comportamento esperado (teste) antes da implementação, o que elimina código especulativo.",
      "multiAgentes": "Aplica a mesma disciplina a todos os agentes que tocam o repositório: nenhum subagente burla o processo.",
      "melhorias": {
        "programacao": "Cobertura de testes cresce junto com o código",
        "raciocinio": "Comportamento especificado antes da solução",
        "produtividade": "Menos regressões e depuração posterior"
      },
      "instalacao": "npm install -g tdd-guard e configure o hook no settings do Claude Code conforme o README (mais o reporter do seu test runner).",
      "exemploUso": "O agente tenta editar payment.ts sem teste novo: o guard bloqueia e responde 'escreva primeiro um teste falhando' — o fluxo TDD se autocorrige.",
      "promptInicial": "Utilize a Skill TDD Guard para executar esta implementação sob disciplina estrita de TDD, com testes precedendo cada mudança. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "testes",
        "backend",
        "api",
        "qualidade"
      ],
      "tipo": "ferramenta",
      "facilidade": "tecnico"
    },
    {
      "id": "awesome-claude-skills",
      "nome": "Awesome Claude Skills",
      "autor": "travisvn",
      "repo": "https://github.com/travisvn/awesome-claude-skills",
      "stars": 16051,
      "atualizadoEm": "2026-04-28",
      "licenca": "Ver repositório",
      "linguagem": "—",
      "categorias": [
        "pesquisa",
        "documentacao"
      ],
      "tags": [
        "awesome-list",
        "curadoria",
        "claude-desktop",
        "skills",
        "formato-skill"
      ],
      "destaque": false,
      "paraQueServe": "Lista curada focada especificamente em Skills do Claude — incluindo as que rodam no Claude Desktop e no claude.ai, não só no Claude Code — com recursos sobre o formato SKILL.md e ferramentas para criá-las.",
      "quandoUsar": "Quando você usa o Claude fora do terminal e quer skills que funcionem no app/web, ou quando vai escrever a sua própria skill e precisa de referências do formato e de exemplos bem estruturados.",
      "beneficios": [
        "Recorte específico de Skills, sem diluir com plugins e MCPs",
        "Cobre Claude Desktop e claude.ai, não apenas o Claude Code",
        "Reúne ferramentas de criação e validação de skills",
        "Entradas descritas, facilitando escolher sem abrir cada repositório"
      ],
      "economiaTokens": "Escolher uma skill pronta e enxuta evita manter instruções longas e repetidas no seu CLAUDE.md ou no prompt de sistema.",
      "qualidadeRespostas": "As skills listadas seguem o formato oficial, com instruções específicas que substituem prompts genéricos escritos às pressas.",
      "multiAgentes": "Skills no formato padrão são portáveis: a mesma pasta serve o Claude Code, o Desktop e qualquer agente do seu pipeline.",
      "melhorias": {
        "produtividade": "Descoberta rápida de skills por caso de uso",
        "escrita": "Referências de skills de redação e documentos",
        "raciocinio": "Exemplos de skills que estruturam análise passo a passo"
      },
      "instalacao": "Não requer instalação: navegue pelo README e siga as instruções da skill escolhida (em geral, copiar a pasta para .claude/skills/ ou fazer upload no Claude Desktop).",
      "exemploUso": "Antes de escrever uma skill de análise de contratos, você acha na lista uma equivalente, estuda o SKILL.md dela e adapta em vez de começar do zero.",
      "promptInicial": "Utilize a Skill Awesome Claude Skills para executar a busca de uma skill existente que atenda a esta necessidade antes de criar uma nova. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "pesquisa",
        "documentacao",
        "escritorio",
        "conteudo"
      ],
      "tipo": "colecao",
      "facilidade": "facil"
    },
    {
      "id": "claude-plugins-official",
      "nome": "Claude Plugins (diretório oficial)",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/claude-plugins-official",
      "stars": 49504,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "Python",
      "categorias": [
        "pesquisa",
        "programacao",
        "automacao"
      ],
      "tags": [
        "oficial",
        "plugins",
        "marketplace",
        "curadoria",
        "anthropic"
      ],
      "destaque": true,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Diretório oficial, mantido pela Anthropic, de plugins para o Claude Code. Reúne plugins internos da própria Anthropic e de parceiros, que passam por critérios de qualidade e segurança antes de entrar.",
      "quandoUsar": "Quando você quer instalar plugins com mais confiança do que pegando um repositório qualquer: é o primeiro lugar para procurar, antes das listas da comunidade.",
      "beneficios": [
        "Mantido pela Anthropic, com plugins internos e de parceiros",
        "Plugins de terceiros passam por critérios de qualidade e segurança",
        "Instalação em um comando dentro do Claude Code",
        "Dá para navegar pela própria interface, em /plugin > Discover"
      ],
      "economiaTokens": "Plugins empacotam skills e comandos prontos, e o Claude carrega cada skill só quando a tarefa pede — em vez de você colar instruções longas em toda conversa.",
      "qualidadeRespostas": "Plugins curados trazem fluxos já testados, o que reduz respostas improvisadas em tarefas que se repetem.",
      "multiAgentes": "Muitos plugins incluem subagentes prontos, que o Claude Code aciona para partes específicas do trabalho.",
      "melhorias": {
        "produtividade": "Achar e instalar ferramentas confiáveis sem pesquisa manual",
        "programacao": "Fluxos de desenvolvimento prontos e revisados"
      },
      "instalacao": "No Claude Code: /plugin install NOME-DO-PLUGIN@claude-plugins-official — ou navegue em /plugin > Discover. O próprio README pede que você confie no plugin antes de instalar.",
      "exemploUso": "Abra /plugin > Discover, escolha um plugin do diretório oficial e instale: os comandos e skills dele ficam disponíveis na mesma hora.",
      "promptInicial": "Utilize a Skill Claude Plugins (diretório oficial) para executar a escolha e a instalação do plugin mais adequado a esta tarefa. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "setup",
        "programacao",
        "produtividade"
      ]
    },
    {
      "id": "knowledge-work-plugins",
      "nome": "Knowledge Work Plugins (oficial Anthropic)",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/knowledge-work-plugins",
      "stars": 37780,
      "atualizadoEm": "2026-12-08",
      "licenca": "Apache-2.0",
      "linguagem": "Python",
      "categorias": [
        "escrita",
        "automacao",
        "pesquisa"
      ],
      "tags": [
        "oficial",
        "cowork",
        "plugins",
        "negocios",
        "vendas",
        "juridico",
        "financas"
      ],
      "destaque": true,
      "tipo": "colecao",
      "facilidade": "facil",
      "paraQueServe": "Plugins oficiais da Anthropic que transformam o Claude num especialista por função — produtividade, vendas, atendimento, produto, marketing, jurídico, finanças, dados e pesquisa — com skills, comandos e conexões com as ferramentas de cada área.",
      "quandoUsar": "Quando você não programa e usa o Claude no trabalho do dia a dia: preparar uma reunião de vendas, revisar um contrato, responder chamados de suporte ou fechar um relatório financeiro.",
      "beneficios": [
        "Feito para o Cowork: instala pelo app, sem terminal",
        "11 plugins prontos, um por área de trabalho",
        "Conecta a ferramentas como Slack, Notion, HubSpot e Microsoft 365",
        "Tudo em arquivos de texto: dá para adaptar ao jeito da sua empresa"
      ],
      "economiaTokens": "Cada plugin carrega só o conhecimento da sua área, e as skills entram em ação apenas quando a tarefa combina — sem você repetir o contexto da empresa em toda conversa.",
      "qualidadeRespostas": "As skills trazem boas práticas e o passo a passo de cada função, então o resultado sai no formato que a área espera: uma proposta comercial, um parecer, um fechamento contábil.",
      "multiAgentes": "Os plugins incluem subagentes e comandos por função, que podem ser combinados num fluxo maior.",
      "melhorias": {
        "escrita": "Documentos de cada área no formato certo",
        "produtividade": "Tarefas recorrentes viram um comando",
        "analise": "Informações das ferramentas da empresa reunidas numa resposta"
      },
      "instalacao": "No Cowork: instale pelo site claude.com/plugins. No Claude Code: claude plugin marketplace add anthropics/knowledge-work-plugins e depois claude plugin install sales@knowledge-work-plugins (troque sales pela área que quiser).",
      "exemploUso": "Com o plugin de vendas, peça para preparar uma reunião com um cliente: o Claude pesquisa a empresa, revisa o histórico e monta a pauta. Também há comandos diretos, como /sales:call-prep.",
      "promptInicial": "Utilize a Skill Knowledge Work Plugins para executar esta tarefa da minha área de trabalho seguindo as boas práticas do plugin correspondente. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "escritorio",
        "conteudo",
        "negocios",
        "produtividade"
      ]
    },
    {
      "id": "mattpocock-skills",
      "nome": "Skills for Real Engineers (Matt Pocock)",
      "autor": "mattpocock",
      "repo": "https://github.com/mattpocock/skills",
      "stars": 343527,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "programacao",
        "planejamento"
      ],
      "tags": [
        "engenharia",
        "composavel",
        "plugin",
        "triagem",
        "documentacao-viva"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skills pequenas e combináveis que Matt Pocock usa todo dia para fazer engenharia de verdade — não \"vibe coding\". A proposta é o oposto de um processo pesado: peças curtas que você entende, adapta e controla.",
      "quandoUsar": "Quando frameworks completos como BMAD ou Spec-Kit parecem demais, e você quer peças avulsas, fáceis de ler e de modificar, para guiar o Claude na programação.",
      "beneficios": [
        "Skills curtas, legíveis e fáceis de adaptar",
        "Baseadas em décadas de experiência de engenharia",
        "Funcionam com qualquer modelo",
        "Plugin no diretório oficial da Anthropic, que atualiza sozinho"
      ],
      "economiaTokens": "Skills pequenas e focadas ocupam pouco contexto e entram só quando a tarefa pede, ao contrário de metodologias que carregam um processo inteiro.",
      "qualidadeRespostas": "Cada skill codifica uma prática de engenharia específica, deixando o Claude mais disciplinado sem engessar o fluxo.",
      "multiAgentes": "Por serem combináveis, as skills podem ser distribuídas entre agentes diferentes do mesmo projeto.",
      "melhorias": {
        "programacao": "Práticas de engenharia aplicadas com consistência",
        "raciocinio": "Mais questionamento antes de escrever código"
      },
      "instalacao": "No Claude Code: claude plugin install mattpocock-skills@claude-plugins-official (atualiza sozinho) e depois rode /setup-matt-pocock-skills. Para outros agentes: npx skills@latest add mattpocock/skills.",
      "exemploUso": "Use a skill grill-with-docs para o Claude te sabatinar sobre uma funcionalidade antes de codar — e, de quebra, documentar o projeto. Na dúvida sobre qual usar, a skill ask-matt indica o fluxo certo para a sua situação.",
      "promptInicial": "Utilize a Skill Skills for Real Engineers para executar esta tarefa de programação com as práticas de engenharia das skills, começando por questionar os requisitos. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "backend",
        "frontend",
        "programacao",
        "revisao"
      ]
    },
    {
      "id": "addy-agent-skills",
      "nome": "Agent Skills (Addy Osmani)",
      "autor": "addyosmani",
      "repo": "https://github.com/addyosmani/agent-skills",
      "stars": 123759,
      "atualizadoEm": "2026-12-03",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "programacao",
        "testes",
        "planejamento"
      ],
      "tags": [
        "ciclo-de-vida",
        "comandos",
        "qualidade",
        "performance-web",
        "plugin"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skills de engenharia de nível produção, de Addy Osmani: codificam os fluxos e critérios de qualidade de engenheiros seniores em todo o ciclo — definir, planejar, construir, testar, revisar e publicar — com 9 comandos que ativam as skills certas.",
      "quandoUsar": "Quando você quer que o Claude siga um ciclo de desenvolvimento completo e disciplinado: especificação antes do código, tarefas pequenas, testes como prova e revisão antes do merge.",
      "beneficios": [
        "9 comandos, um por fase: /spec, /plan, /build, /test, /review, /ship…",
        "25 skills que também ativam sozinhas conforme o que você faz",
        "Inclui auditoria de performance web e simplificação de código",
        "Funciona em mais de 70 agentes, não só no Claude Code"
      ],
      "economiaTokens": "Ao dividir o trabalho em tarefas pequenas e atômicas, cada etapa usa um contexto menor e mais focado.",
      "qualidadeRespostas": "Critérios de qualidade explícitos (testes, revisão, restrições) fazem o resultado ser provado, não só plausível.",
      "multiAgentes": "O modo /build auto gera o plano e implementa todas as tarefas numa passada que você aprova uma vez.",
      "melhorias": {
        "programacao": "Ciclo completo com testes e revisão",
        "raciocinio": "Especificação e plano antes do código",
        "produtividade": "Uma fase por comando"
      },
      "instalacao": "No Claude Code: /plugin marketplace add addyosmani/agent-skills e depois /plugin install agent-skills@addy-agent-skills. Em qualquer agente: npx skills add addyosmani/agent-skills.",
      "exemploUso": "Rode /spec para definir a funcionalidade, /plan para quebrar em tarefas, /build para implementar uma fatia por vez e /test para provar que funciona. A revisão do plugin é chamada como /agent-skills:review.",
      "promptInicial": "Utilize a Skill Agent Skills (Addy Osmani) para executar esta funcionalidade pelo ciclo completo de especificação, plano, implementação, testes e revisão. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "saas",
        "backend",
        "frontend",
        "testes",
        "qualidade"
      ]
    },
    {
      "id": "scientific-agent-skills",
      "nome": "Scientific Agent Skills",
      "autor": "K-Dense-AI",
      "repo": "https://github.com/K-Dense-AI/scientific-agent-skills",
      "stars": 60087,
      "atualizadoEm": "2026-12-07",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "pesquisa"
      ],
      "tags": [
        "ciencia",
        "pesquisa-academica",
        "bioinformatica",
        "pubmed",
        "arxiv",
        "dados"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Biblioteca com 177 skills científicas e de pesquisa, da K-Dense, cobrindo biologia, química, medicina, física, engenharia, ciências da Terra e análise de dados, com acesso a mais de 100 bases científicas. É descrita em um artigo publicado no arXiv.",
      "quandoUsar": "Em pesquisa acadêmica ou científica: revisar literatura, consultar bases especializadas, analisar dados experimentais ou montar um fluxo de pesquisa reproduzível.",
      "beneficios": [
        "177 skills organizadas por área científica",
        "Acesso a bases como PubMed, UniProt, ChEMBL e ClinicalTrials",
        "Testes automáticos e varredura de segurança no repositório",
        "Segue o padrão aberto Agent Skills"
      ],
      "economiaTokens": "O Claude carrega só a skill da disciplina em questão, em vez de você explicar o procedimento científico a cada conversa.",
      "qualidadeRespostas": "As skills codificam procedimentos específicos de cada disciplina e consultam as bases de origem, reduzindo erros de método e referências inventadas.",
      "multiAgentes": "As skills alimentam o K-Dense BYOK, um co-cientista de código aberto, e podem ser divididas entre agentes de pesquisa.",
      "melhorias": {
        "analise": "Procedimentos científicos por disciplina",
        "raciocinio": "Pesquisa apoiada nas bases de origem",
        "escrita": "Revisões de literatura com referências"
      },
      "instalacao": "npx skills add K-Dense-AI/scientific-agent-skills (o README traz as opções para Claude Code, Cursor, Codex e outros agentes).",
      "exemploUso": "Peça uma revisão de literatura sobre uma proteína: o Claude consulta PubMed e UniProt pelas skills e organiza os achados com as referências de origem.",
      "promptInicial": "Utilize a Skill Scientific Agent Skills para executar esta pesquisa científica consultando as bases especializadas e citando as fontes de origem. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "pesquisa",
        "dados",
        "academico"
      ]
    },
    {
      "id": "taste-skill",
      "nome": "Taste Skill",
      "autor": "Leonxlnx",
      "repo": "https://github.com/Leonxlnx/taste-skill",
      "stars": 127545,
      "atualizadoEm": "2026-12-04",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "design"
      ],
      "tags": [
        "direcao-de-arte",
        "frontend",
        "landing-page",
        "fotos-reais",
        "anti-template"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skills que dão \"bom gosto\" a agentes de código: em vez de montar a landing page genérica de sempre, o agente recebe uma direção de arte, usa fotos reais de acervos abertos (com crédito) e confere o próprio trabalho no navegador.",
      "quandoUsar": "Quando o site ou a interface que o Claude gera sai com cara de template, e você quer um resultado com identidade visual de verdade.",
      "beneficios": [
        "Direção de arte definida antes do código",
        "Fotos reais de acervos abertos, com créditos",
        "O agente confere o resultado no navegador",
        "Não instala nada extra nem pede chave de API"
      ],
      "economiaTokens": "Uma direção de arte definida desde o início evita rodadas e rodadas de \"deixa mais bonito\".",
      "qualidadeRespostas": "O agente confere o próprio trabalho no navegador antes de entregar, pegando problemas visuais que só aparecem com a página renderizada.",
      "multiAgentes": "As skills têm nome próprio (taste-skill:), então não colidem com as de outros plugins.",
      "melhorias": {
        "programacao": "Frontends com identidade visual",
        "produtividade": "Menos idas e vindas de ajuste visual"
      },
      "instalacao": "No Claude Code: /plugin marketplace add Leonxlnx/taste-skill. Em qualquer agente: npx skills add https://github.com/Leonxlnx/taste-skill. A skill padrão precisa de Node 22+ e de Chrome, Edge ou Chromium instalado.",
      "exemploUso": "Peça o site de um estúdio de arquitetura: o agente define uma direção de arte, busca fotos reais e confere a página no navegador antes de te entregar.",
      "promptInicial": "Utilize a Skill Taste Skill para executar a criação desta página com uma direção de arte própria, conferindo o resultado no navegador. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "design",
        "landing"
      ]
    },
    {
      "id": "ui-ux-pro-max",
      "nome": "UI UX Pro Max",
      "autor": "nextlevelbuilder",
      "repo": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "stars": 161645,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "design",
        "programacao"
      ],
      "tags": [
        "design-system",
        "ui",
        "ux",
        "paleta",
        "tipografia"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skill de inteligência de design para interfaces profissionais: um gerador de design system analisa o tipo de produto e devolve estilo, paleta, tipografia e regras de UX sob medida, com 192 regras por setor e dezenas de estilos pesquisáveis.",
      "quandoUsar": "No começo de um produto ou de uma tela nova, quando você precisa de um visual coerente com o setor (uma clínica, um app de finanças, uma loja) em vez de cores e fontes escolhidas no chute.",
      "beneficios": [
        "Design system completo gerado em segundos",
        "192 regras de design por setor",
        "Estilos de interface pesquisáveis",
        "Funciona com vários frameworks e plataformas"
      ],
      "economiaTokens": "Definir o design system antes evita refazer telas inteiras por inconsistência visual depois.",
      "qualidadeRespostas": "Regras específicas por setor deixam as escolhas visuais justificadas, não arbitrárias.",
      "multiAgentes": "O design system gerado vira a referência comum para todos os agentes que constroem telas do mesmo produto.",
      "melhorias": {
        "programacao": "Telas consistentes com um design system",
        "analise": "Escolhas visuais justificadas pelo setor"
      },
      "instalacao": "No Claude Code: /plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill e depois /plugin install ui-ux-pro-max@ui-ux-pro-max-skill.",
      "exemploUso": "Peça \"crie a landing page do meu spa\": a skill identifica o setor, propõe estilo, paleta e tipografia adequados, e só então o Claude constrói a página.",
      "promptInicial": "Utilize a Skill UI UX Pro Max para executar a definição do design system deste produto antes de construir as telas. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "design",
        "saas",
        "mobile"
      ]
    },
    {
      "id": "archify",
      "nome": "Archify",
      "autor": "tt-a1i",
      "repo": "https://github.com/tt-a1i/archify",
      "stars": 106766,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "JavaScript",
      "categorias": [
        "documentacao",
        "design"
      ],
      "tags": [
        "diagramas",
        "arquitetura",
        "visualizacao",
        "onboarding"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Transforma uma ideia, um plano ou um repositório inteiro num diagrama interativo: você descreve em uma frase e recebe um mapa navegável, com links para o código-fonte e caminhos que dá para seguir.",
      "quandoUsar": "Para entender um projeto que você não conhece, explicar uma arquitetura para o time ou documentar um fluxo — sem desenhar caixinhas à mão.",
      "beneficios": [
        "Diagrama interativo a partir de uma frase",
        "Cada parte do diagrama aponta para o código-fonte",
        "Funciona em Claude Code, Cursor, Codex CLI e OpenCode",
        "Exemplos interativos ao vivo no site do projeto"
      ],
      "economiaTokens": "Um mapa da arquitetura ajuda você (e o Claude) a ir direto ao ponto certo do código, em vez de abrir arquivo por arquivo.",
      "qualidadeRespostas": "Explicações apoiadas num diagrama ligado ao código real são muito mais fáceis de conferir.",
      "multiAgentes": "O diagrama vira documentação compartilhada, que outros agentes e pessoas do time podem consultar.",
      "melhorias": {
        "analise": "Entender projetos grandes de relance",
        "escrita": "Documentação visual sem esforço",
        "produtividade": "Onboarding mais rápido em código novo"
      },
      "instalacao": "npx skills add tt-a1i/archify -g (funciona com Claude Code, Cursor, Codex CLI e OpenCode).",
      "exemploUso": "Envie: \"Use Archify para diagramar uma requisição web: o navegador chama a API, a API consulta o Redis e, se não achar, busca no PostgreSQL e preenche o cache.\"",
      "promptInicial": "Utilize a Skill Archify para executar um diagrama interativo da arquitetura deste projeto, ligado ao código-fonte. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "documentacao",
        "backend",
        "legado",
        "time"
      ]
    },
    {
      "id": "caveman",
      "nome": "Caveman",
      "autor": "JuliusBrussee",
      "repo": "https://github.com/JuliusBrussee/caveman",
      "stars": 125792,
      "atualizadoEm": "2026-12-08",
      "licenca": "Apache-2.0",
      "linguagem": "Go",
      "categorias": [
        "tokens",
        "prompts"
      ],
      "tags": [
        "economia",
        "respostas-curtas",
        "custo",
        "verbosidade",
        "plugin"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Faz o agente falar menos e ler menos, sem perder precisão: respostas curtas e diretas, no estilo \"homem das cavernas\", com o código intacto. No exemplo do README, a mesma correção cai de 63 para 20 tokens.",
      "quandoUsar": "Quando as respostas do Claude vêm compridas demais, você está batendo no limite de uso ou quer gastar menos sem trocar de modelo.",
      "beneficios": [
        "Respostas bem mais curtas, com o código exato",
        "Também encolhe o que o agente lê (logs, JSON, saída de testes)",
        "Citado pela Adobe Research e testado pela JetBrains",
        "Código aberto, licença Apache-2.0"
      ],
      "economiaTokens": "É o propósito central. Segundo os testes publicados no README: 33,2% menos tokens de entrada por sessão, e um modo automático 54% mais barato com a mesma nota nas tarefas.",
      "qualidadeRespostas": "Menos enchimento deixa a resposta mais fácil de ler — o raciocínio é o mesmo, só a forma fica enxuta.",
      "multiAgentes": "Em fluxos com vários agentes, mensagens mais curtas entre eles reduzem o custo de cada troca.",
      "melhorias": {
        "produtividade": "Respostas que vão direto ao ponto",
        "prompts": "Estilo de resposta controlado sem reescrever prompts"
      },
      "instalacao": "No Claude Code: claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman. Em qualquer agente: npx skills add JuliusBrussee/caveman -g.",
      "exemploUso": "Em vez de um parágrafo explicando por que um componente React renderiza de novo, você recebe: \"Nova referência de objeto a cada render, então o React renderiza de novo. Envolva a prop em useMemo.\"",
      "promptInicial": "Utilize a Skill Caveman para executar esta tarefa com respostas curtas e diretas, mantendo o código e os dados exatos. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "custo",
        "contexto",
        "produtividade"
      ]
    },
    {
      "id": "humanizer",
      "nome": "Humanizer",
      "autor": "blader",
      "repo": "https://github.com/blader/humanizer",
      "stars": 78749,
      "atualizadoEm": "2026-11-19",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "escrita"
      ],
      "tags": [
        "texto-natural",
        "revisao",
        "redacao",
        "wikipedia",
        "plugin"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Deixa um texto escrito por IA com cara de texto escrito por gente, sem mudar o que ele diz. É baseado no guia \"Sinais de escrita de IA\", que editores da Wikipedia usam para identificar textos gerados por máquina.",
      "quandoUsar": "Antes de publicar um post, mandar um e-mail ou entregar um texto que o Claude ajudou a escrever, quando ele soa genérico, empolgado demais ou cheio de clichês de IA.",
      "beneficios": [
        "Tira os tiques típicos de texto de IA",
        "Preserva o conteúdo original",
        "Baseado num guia público da Wikipedia",
        "Num teste cego relatado no README, a versão reescrita venceu 16 de 16 vezes"
      ],
      "economiaTokens": "Corta enchimento e exageros, então o texto final costuma sair mais curto.",
      "qualidadeRespostas": "Textos mais naturais e diretos, que não cansam o leitor nem denunciam o uso de IA.",
      "multiAgentes": "Pode ser a última etapa de um fluxo de conteúdo: um agente escreve, outro humaniza antes de publicar.",
      "melhorias": {
        "escrita": "Textos naturais e sem clichês",
        "produtividade": "Menos tempo reescrevendo à mão"
      },
      "instalacao": "No Claude Code (versão 2.1.142 ou mais nova): /plugin marketplace add blader/humanizer e depois /plugin install humanizer@humanizer. O comando fica disponível como /humanizer:humanizer.",
      "exemploUso": "\"Estou muito animado em anunciar que os rascunhos compartilhados finalmente chegaram! 🚀\" vira \"Os rascunhos compartilhados saíram hoje.\" — a mesma informação, sem o tom de propaganda.",
      "promptInicial": "Utilize a Skill Humanizer para executar a revisão deste texto para que soe natural, sem alterar o conteúdo nem os fatos. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "conteudo",
        "escritorio",
        "marketing"
      ]
    },
    {
      "id": "skillspector",
      "nome": "SkillSpector (NVIDIA)",
      "autor": "NVIDIA",
      "repo": "https://github.com/NVIDIA/SkillSpector",
      "stars": 29279,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "Python",
      "categorias": [
        "seguranca"
      ],
      "tags": [
        "scanner",
        "vulnerabilidades",
        "malware",
        "auditoria",
        "nvidia",
        "mcp"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "Scanner de segurança para skills de agentes, da NVIDIA: analisa uma skill antes de você instalar e aponta vulnerabilidades, padrões maliciosos e riscos. Responde à pergunta \"essa skill é segura para instalar?\".",
      "quandoUsar": "Antes de instalar qualquer skill de origem desconhecida, principalmente as de listas da comunidade. Na pesquisa citada no README, 26,1% das skills analisadas tinham vulnerabilidades.",
      "beneficios": [
        "Verifica a skill antes da instalação",
        "Faz parte do pipeline NVIDIA Verified Skills",
        "Também roda como servidor MCP dentro do Claude Code",
        "Código aberto, licença Apache-2.0"
      ],
      "economiaTokens": "Não atua em tokens: atua na segurança do que você instala.",
      "qualidadeRespostas": "Indiretamente: evita que uma skill maliciosa ou mal escrita contamine o comportamento do Claude.",
      "multiAgentes": "Pode ser o portão de entrada de um time: toda skill nova passa pelo scanner antes de chegar aos agentes.",
      "melhorias": {
        "analise": "Relatório de riscos antes de instalar",
        "produtividade": "Checagem de segurança automatizada"
      },
      "instalacao": "uv tool install git+https://github.com/NVIDIA/skillspector.git e depois skillspector scan ./pasta-da-skill/. Para usar dentro do Claude Code via MCP, instale com o extra [mcp] e rode claude mcp add skillspector -- skillspector mcp.",
      "exemploUso": "Baixou uma skill de uma lista da comunidade? Rode skillspector scan ./skill-baixada/ e leia o relatório antes de copiá-la para o Claude.",
      "promptInicial": "Utilize a Skill SkillSpector para executar a análise de segurança desta skill antes da instalação, explicando cada risco encontrado. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "seguranca",
        "time",
        "auditoria"
      ]
    },
    {
      "id": "chrome-devtools-mcp",
      "nome": "Chrome DevTools MCP",
      "autor": "ChromeDevTools",
      "repo": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      "stars": 62861,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "TypeScript",
      "categorias": [
        "testes",
        "programacao"
      ],
      "tags": [
        "oficial",
        "navegador",
        "depuracao",
        "performance",
        "automacao",
        "mcp"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "medio",
      "paraQueServe": "Servidor MCP oficial do time do Chrome DevTools: deixa o Claude controlar e inspecionar um Chrome de verdade — automatizar ações, depurar a fundo e analisar a performance da página.",
      "quandoUsar": "Quando um bug só aparece no navegador, quando você quer que o Claude teste um fluxo clicando na página de verdade, ou quando a página está lenta e você precisa saber por quê.",
      "beneficios": [
        "Oficial, do time do Chrome DevTools",
        "Insights de performance com o próprio DevTools",
        "Automação confiável do navegador",
        "Também tem uma linha de comando para usar sem MCP"
      ],
      "economiaTokens": "O Claude lê o estado real da página (console, rede, performance) em vez de você copiar e colar logs e prints na conversa.",
      "qualidadeRespostas": "Diagnósticos baseados no que de fato acontece no navegador, não em suposições sobre o código.",
      "multiAgentes": "Um agente de testes pode verificar a página no navegador enquanto outros implementam.",
      "melhorias": {
        "programacao": "Depuração com dados reais do navegador",
        "analise": "Performance medida, não estimada",
        "produtividade": "Testes de fluxo sem clicar à mão"
      },
      "instalacao": "No Claude Code: claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest — ou /plugin marketplace add ChromeDevTools/chrome-devtools-mcp e depois /plugin install chrome-devtools-mcp@chrome-devtools-plugins.",
      "exemploUso": "Peça \"abra a página de checkout, preencha o formulário e descubra por que o botão de pagar não responde\": o Claude navega no Chrome, lê o console e aponta o erro.",
      "promptInicial": "Utilize a Skill Chrome DevTools MCP para executar a depuração deste problema no navegador, com base no console, na rede e na performance reais da página. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "frontend",
        "testes",
        "qualidade",
        "saas"
      ]
    },
    {
      "id": "marketingskills",
      "nome": "Marketing Skills (Corey Haines)",
      "autor": "coreyhaines31",
      "repo": "https://github.com/coreyhaines31/marketingskills",
      "stars": 65382,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "escrita",
        "automacao"
      ],
      "tags": [
        "marketing",
        "cro",
        "copywriting",
        "seo",
        "growth",
        "analytics"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Coleção de skills de marketing para agentes: otimização de conversão, copywriting, SEO, analytics e growth. Feita para profissionais de marketing e fundadores que querem usar o Claude no trabalho de crescimento.",
      "quandoUsar": "Quando você precisa melhorar uma landing page que não converte, escrever textos de venda, planejar SEO ou entender as métricas de um site.",
      "beneficios": [
        "Skills por tarefa: conversão, copy, SEO, analytics e growth",
        "Dá para instalar só as que interessam",
        "Guia para conectar suas contas de marketing com acesso limitado",
        "Guia complementar para quem nunca usou o terminal"
      ],
      "economiaTokens": "Instalar só as skills que você usa mantém o contexto enxuto.",
      "qualidadeRespostas": "As skills trazem métodos de marketing estabelecidos, então análise e texto seguem boas práticas em vez de conselhos genéricos.",
      "multiAgentes": "Skills diferentes podem ficar com agentes diferentes: um cuida da copy, outro do SEO, outro dos números.",
      "melhorias": {
        "escrita": "Textos de venda com método",
        "analise": "Leitura de métricas e de conversão",
        "produtividade": "Rotinas de marketing aceleradas"
      },
      "instalacao": "No Claude Code: /plugin marketplace add coreyhaines31/marketingskills e depois /plugin install marketing-skills. Ou só as que quiser: npx skills add coreyhaines31/marketingskills --skill cro copywriting.",
      "exemploUso": "Peça para revisar a landing page do seu produto com a skill de conversão: o Claude aponta o que atrapalha quem visita e sugere novas versões do título e do botão principal.",
      "promptInicial": "Utilize a Skill Marketing Skills para executar a análise e a melhoria desta página ou campanha com os métodos de marketing das skills. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "marketing",
        "conteudo",
        "startup",
        "produto"
      ]
    },
    {
      "id": "graphify",
      "nome": "Graphify",
      "autor": "Graphify-Labs",
      "repo": "https://github.com/Graphify-Labs/graphify",
      "stars": 159012,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "Python",
      "categorias": [
        "tokens",
        "documentacao",
        "programacao"
      ],
      "tags": [
        "grafo-de-conhecimento",
        "codebase",
        "tree-sitter",
        "contexto",
        "mapa-do-projeto"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "Transforma o projeto inteiro — código, documentação, PDFs, imagens e vídeos — num grafo de conhecimento que o Claude consulta em vez de sair abrindo arquivo por arquivo. Você digita /graphify e ganha um mapa clicável do projeto.",
      "quandoUsar": "Quando o projeto é grande ou desconhecido (um código legado, um monorepo, um repositório que você acabou de herdar) e o Claude gasta tempo e tokens procurando onde cada coisa está.",
      "beneficios": [
        "O código é mapeado no seu computador, sem IA e sem enviar nada para fora (usa tree-sitter)",
        "Gera três arquivos: graph.html para explorar no navegador, GRAPH_REPORT.md com os destaques e graph.json com o grafo completo",
        "Cada ligação vem marcada: lida direto do código ou deduzida pela ferramenta",
        "Funciona no Claude Code e em mais de 20 outros assistentes"
      ],
      "economiaTokens": "Com o grafo pronto, o Claude faz perguntas pontuais a ele (graphify query) em vez de reler arquivos ou varrer tudo com grep. No Claude Code, um hook lembra o Claude de consultar o grafo antes de buscar arquivo por arquivo.",
      "qualidadeRespostas": "Num teste pequeno publicado no README (6 perguntas sobre o ERPNext que cruzam várias partes do sistema), as respostas com o grafo cobriram 82% dos fatos-chave, contra 70,8% do caminho tradicional de buscar e ler arquivos.",
      "multiAgentes": "O grafo fica salvo em graph.json, então qualquer agente do projeto pode consultá-lo sem reler os arquivos.",
      "melhorias": {
        "programacao": "Entender um código desconhecido bem mais rápido",
        "documentacao": "Um mapa navegável do projeto, gerado sozinho",
        "produtividade": "Menos arquivos abertos à toa"
      },
      "instalacao": "Precisa de Python 3.10+ e do uv. No terminal: uv tool install graphifyy e depois graphify install (ele detecta o seu assistente). Aí, no Claude Code: /graphify . — a versão paga na nuvem (Graphify Cloud) é opcional.",
      "exemploUso": "Rode /graphify . no projeto e abra graphify-out/graph.html no navegador para ver o mapa. Depois pergunte algo como \"qual o caminho entre o login e o banco de dados?\" — o Claude responde seguindo o grafo.",
      "promptInicial": "Utilize a Skill Graphify para executar o mapeamento deste projeto num grafo de conhecimento e use o grafo para responder às minhas perguntas sobre a arquitetura. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "legado",
        "monorepo",
        "contexto",
        "documentacao"
      ]
    },
    {
      "id": "ecc",
      "nome": "ECC",
      "autor": "affaan-m",
      "repo": "https://github.com/affaan-m/ECC",
      "stars": 320101,
      "atualizadoEm": "2026-12-07",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "programacao",
        "multiagentes",
        "seguranca"
      ],
      "tags": [
        "harness",
        "agentes",
        "hooks",
        "memoria",
        "agentshield",
        "pt-br"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Um \"sistema operacional\" para o seu agente de programação: 71 agentes especializados, 311 skills e 97 comandos, além de hooks, regras, memória entre sessões e o AgentShield, que confere a segurança da configuração do agente.",
      "quandoUsar": "Quando você já usa o Claude Code no dia a dia e quer um pacote completo de processos prontos — planejar, revisar, consertar o build, controlar o contexto — em vez de montar tudo aos poucos.",
      "beneficios": [
        "Agentes para planejamento, revisão, conserto de build, segurança e arquitetura",
        "Comandos diretos como /ecc:plan, /code-review e /build-fix",
        "Salva e retoma sessões longas (/save-session e /resume-session)",
        "Tem README em português do Brasil"
      ],
      "economiaTokens": "O lema do projeto é \"otimize a janela de contexto, persista o resto\": as skills carregam só quando precisa, e o comando /context-budget mostra quanto do contexto está sendo usado.",
      "qualidadeRespostas": "Em vez de reconstruir o processo a cada prompt, você instala uma vez e ele vira parte de como o agente trabalha — corrigir um bug, por exemplo, começa por um teste que falha.",
      "multiAgentes": "Os 71 agentes servem para delegar partes do trabalho: um planeja, outro revisa, outro cuida da segurança.",
      "melhorias": {
        "programacao": "Processo de desenvolvimento completo, pronto para usar",
        "seguranca": "Varredura da configuração do agente com o AgentShield",
        "produtividade": "Sessões longas que dá para salvar e retomar"
      },
      "instalacao": "No Claude Code: /plugin marketplace add https://github.com/affaan-m/ECC e depois /plugin install ecc@ecc. Ou pelo assistente guiado: npx ecc-universal@2.2.3 setup. Escolha um caminho só — o README avisa para não instalar duas vezes.",
      "exemploUso": "Para uma funcionalidade nova, rode /ecc:plan \"descreva a funcionalidade\" e siga com o fluxo de TDD. No fim do dia, /save-session guarda o contexto, e amanhã /resume-session continua de onde parou.",
      "promptInicial": "Utilize a Skill ECC para executar esta tarefa de desenvolvimento com os agentes e fluxos do ECC, começando pelo planejamento. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "programacao",
        "setup",
        "qualidade",
        "seguranca"
      ]
    },
    {
      "id": "claude-mem",
      "nome": "Claude-Mem",
      "autor": "thedotmack",
      "repo": "https://github.com/thedotmack/claude-mem",
      "stars": 122334,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "TypeScript",
      "categorias": [
        "tokens",
        "automacao"
      ],
      "tags": [
        "memoria",
        "contexto",
        "sessoes",
        "hooks",
        "busca"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "medio",
      "paraQueServe": "Dá memória ao Claude Code: registra sozinho o que foi feito em cada sessão, resume e devolve o que importa nas próximas. Assim o Claude lembra do projeto mesmo depois de você fechar e abrir de novo.",
      "quandoUsar": "Quando você trabalha no mesmo projeto por vários dias e cansou de explicar de novo, a cada sessão, o que já foi decidido e feito.",
      "beneficios": [
        "Funciona sozinho, sem você precisar fazer nada",
        "Busca em linguagem natural no histórico do projeto (skill mem-search)",
        "Marque trechos com a tag <private> para eles não serem guardados",
        "Visualizador no navegador com as memórias, as sessões e as configurações"
      ],
      "economiaTokens": "A memória volta em camadas (\"revelação progressiva\"), mostrando o custo em tokens de cada nível: o Claude busca só o necessário, em vez de você colar o histórico inteiro.",
      "qualidadeRespostas": "Com o histórico das sessões anteriores à mão, o Claude retoma o trabalho de onde parou, já sabendo o que foi decidido.",
      "multiAgentes": "A memória fica num banco local (SQLite) que qualquer sessão do projeto consulta, e há uma área de equipe opcional (TeamBrain) para compartilhar descobertas.",
      "melhorias": {
        "produtividade": "Menos tempo reexplicando o projeto",
        "raciocinio": "Decisões anteriores sempre no contexto"
      },
      "instalacao": "No Claude Code: /plugin marketplace add thedotmack/claude-mem e depois /plugin install claude-mem; reinicie o Claude Code. Pelo terminal: npx claude-mem install — esse instalador oferece um teste de 30 dias de um serviço pago na nuvem, que dá para pular com a opção --provider.",
      "exemploUso": "Trabalhe normalmente num dia. No seguinte, abra uma sessão nova e pergunte \"o que fizemos ontem no módulo de pagamentos?\" — o Claude busca na memória e responde com o que ficou registrado.",
      "promptInicial": "Utilize a Skill Claude-Mem para executar a retomada deste projeto a partir da memória das sessões anteriores, resumindo o que já foi decidido antes de continuar. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "contexto",
        "produtividade",
        "custo"
      ]
    },
    {
      "id": "last30days",
      "nome": "last30days",
      "autor": "mvanhorn",
      "repo": "https://github.com/mvanhorn/last30days-skill",
      "stars": 82758,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "pesquisa"
      ],
      "tags": [
        "pesquisa",
        "reddit",
        "youtube",
        "hacker-news",
        "tendencias",
        "pt-br"
      ],
      "destaque": true,
      "tipo": "skill",
      "facilidade": "facil",
      "paraQueServe": "Pesquisa qualquer assunto no que as pessoas disseram nos últimos 30 dias — Reddit, X, YouTube, TikTok, Hacker News, Polymarket, GitHub e outras fontes — e entrega um resumo ordenado pelo engajamento de verdade, não pelo que aparece primeiro no Google.",
      "quandoUsar": "Antes de uma reunião (o que a pessoa ou a empresa anda fazendo), para comparar ferramentas, acompanhar um assunto que muda todo dia ou aprender rápido o que a comunidade já descobriu.",
      "beneficios": [
        "Reddit, Hacker News, Polymarket e GitHub funcionam sem configurar nada",
        "Um assistente de configuração libera X, YouTube, TikTok, arXiv e outras fontes",
        "Instala também no claude.ai e no Claude Desktop, sem terminal",
        "Tem README em português do Brasil"
      ],
      "economiaTokens": "As buscas rodam em paralelo e o Claude recebe os trechos já pontuados por engajamento, em vez de abrir dezenas de páginas uma por uma.",
      "qualidadeRespostas": "As respostas mostram o que as pessoas realmente disseram e com que peso (votos, curtidas, apostas no Polymarket), em vez de repetir o que estava no treinamento do modelo, que costuma estar meses atrasado.",
      "multiAgentes": "Cada fonte é pesquisada em paralelo, e um agente junta tudo numa síntese só.",
      "melhorias": {
        "analise": "Visão atualizada de qualquer assunto",
        "produtividade": "Preparação de reuniões e comparação de ferramentas em minutos"
      },
      "instalacao": "No Claude Code: /plugin marketplace add mvanhorn/last30days-skill e depois /plugin install last30days. Sem terminal: baixe o arquivo last30days.skill na página de releases do repositório e envie em Configurações → Habilidades → Adicionar → Fazer upload de habilidade. No Claude Desktop também dá para arrastar a extensão .mcpb em Configurações > Extensões.",
      "exemploUso": "Digite /last30days seguido do assunto — por exemplo, /last30days Claude Code vs Cursor — e receba o que a comunidade discutiu no último mês, com os links e o peso de cada fonte.",
      "promptInicial": "Utilize a Skill last30days para executar uma pesquisa sobre o tema deste projeto com o que foi discutido nos últimos 30 dias, separando fatos, opiniões e fontes. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "pesquisa",
        "marketing",
        "negocios"
      ]
    },
    {
      "id": "i-have-adhd",
      "nome": "i-have-adhd",
      "autor": "ayghri",
      "repo": "https://github.com/ayghri/i-have-adhd",
      "stars": 65741,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "prompts",
        "escrita"
      ],
      "tags": [
        "respostas-diretas",
        "tdah",
        "clareza",
        "passo-a-passo",
        "pt-br"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Faz o assistente parar de enterrar a resposta no meio do texto: primeiro a próxima ação, depois os passos numerados, e nada de \"Ótima pergunta!\" ou \"Espero ter ajudado!\". Pensada para quem tem TDAH, mas serve para qualquer pessoa — não precisa de diagnóstico.",
      "quandoUsar": "Quando as respostas do Claude vêm longas, cheias de rodeios e resumos, e você só quer saber o que fazer agora.",
      "beneficios": [
        "10 regras simples, como \"comece pela próxima ação\" e \"listas de no máximo 5 itens\"",
        "Estimativas de tempo concretas: minutos, não \"um pouquinho\"",
        "Toda resposta termina com um próximo passo claro",
        "Tem README em português do Brasil"
      ],
      "economiaTokens": "Sem introdução, sem recapitulação e sem despedida, as respostas ficam bem mais curtas.",
      "qualidadeRespostas": "As respostas viram ação: o que fazer, em que ordem e o que já está funcionando. Erros são descritos sem drama — onde, por quê e como corrigir.",
      "multiAgentes": "Por ser só um estilo de resposta, dá para usar junto com qualquer outra skill.",
      "melhorias": {
        "produtividade": "Menos leitura, mais ação",
        "escrita": "Respostas curtas, numeradas e diretas"
      },
      "instalacao": "No Claude Code: claude plugin marketplace add ayghri/i-have-adhd e depois claude plugin install i-have-adhd@i-have-adhd; aí é só digitar /i-have-adhd. Também dá para pedir ao próprio agente: \"Instale a skill i-have-adhd de https://github.com/ayghri/i-have-adhd seguindo o AGENTS.md do repositório\".",
      "exemploUso": "Antes: \"Ótima pergunta! Vamos pensar nisso...\" e três parágrafos. Depois: \"Edite src/auth.ts:42. 1. Abra o arquivo 2. Troque a função verifyToken 3. Rode os testes. Próximo: cole a primeira linha que falhar.\"",
      "promptInicial": "Utilize a Skill i-have-adhd para executar esta tarefa respondendo de forma direta, com a próxima ação primeiro e os passos numerados. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "produtividade",
        "prompts"
      ]
    },
    {
      "id": "obsidian-skills",
      "nome": "Obsidian Skills",
      "autor": "obsidianmd",
      "repo": "https://github.com/obsidianmd/obsidian-skills",
      "stars": 57602,
      "atualizadoEm": "2026-11-26",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "documentacao",
        "escrita"
      ],
      "tags": [
        "obsidian",
        "notas",
        "markdown",
        "canvas",
        "segundo-cerebro"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Ensina o agente a trabalhar com o Obsidian: escrever notas no Markdown do Obsidian (com links internos, callouts e propriedades), montar Bases e Canvas, usar o Obsidian CLI e transformar páginas da web em Markdown limpo.",
      "quandoUsar": "Quando você organiza notas, estudos ou a documentação de um projeto no Obsidian e quer que o Claude crie e edite esses arquivos no formato certo.",
      "beneficios": [
        "Seis skills: obsidian-markdown, obsidian-bases, json-canvas, obsidian-cli, defuddle e knap",
        "Segue a especificação aberta de Agent Skills: vale para Claude Code, Codex e OpenCode",
        "Links internos e embeds que funcionam de verdade no Obsidian",
        "Gera notas em lote a partir de dados em JSON ou CSV (skill knap)"
      ],
      "economiaTokens": "A skill defuddle pega só o conteúdo principal de uma página da web, sem menus e anúncios, o que economiza tokens na hora de levar um artigo para as suas notas.",
      "qualidadeRespostas": "O Claude passa a usar a sintaxe própria do Obsidian em vez de Markdown genérico, então links, embeds e propriedades aparecem certinhos no seu cofre.",
      "multiAgentes": "Notas e Bases ficam em arquivos simples, que qualquer agente do projeto consegue ler.",
      "melhorias": {
        "escrita": "Notas no formato do Obsidian, prontas para usar",
        "produtividade": "Artigos da web direto para as suas notas"
      },
      "instalacao": "No Claude Code: /plugin marketplace add kepano/obsidian-skills e depois /plugin install obsidian@obsidian-skills. Ou: npx skills add https://github.com/kepano/obsidian-skills.",
      "exemploUso": "Peça: \"Transforme este artigo numa nota do Obsidian, com autor e data nas propriedades e links para as minhas notas sobre o tema\". O Claude usa a defuddle para limpar a página e a obsidian-markdown para escrever a nota.",
      "promptInicial": "Utilize a Skill Obsidian Skills para executar a criação e a organização destas notas no formato do Obsidian, com links internos e propriedades. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "documentacao",
        "produtividade",
        "conteudo"
      ]
    },
    {
      "id": "claude-hud",
      "nome": "Claude HUD",
      "autor": "jarrodwatts",
      "repo": "https://github.com/jarrodwatts/claude-hud",
      "stars": 29368,
      "atualizadoEm": "2026-12-08",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "tokens"
      ],
      "tags": [
        "status-line",
        "contexto",
        "limites-de-uso",
        "monitoramento",
        "plugin"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "medio",
      "paraQueServe": "Um painel embaixo da caixa de digitação do Claude Code que mostra o tempo todo quanto do contexto já foi usado, quanto falta do seu limite de uso, quais ferramentas e agentes estão rodando e o progresso das tarefas.",
      "quandoUsar": "Quando você quer saber a hora de limpar o contexto ou dar uma pausa antes de bater no limite, sem ficar perguntando.",
      "beneficios": [
        "Barra de contexto que passa de verde para amarelo e vermelho conforme enche",
        "Mostra o limite de uso da assinatura e quando ele renova",
        "Linhas opcionais com ferramentas, agentes e lista de tarefas",
        "Configuração guiada com /claude-hud:configure"
      ],
      "economiaTokens": "Ver o contexto enchendo em tempo real ajuda a decidir a hora de compactar ou abrir uma conversa nova, antes de cada mensagem carregar um histórico enorme.",
      "qualidadeRespostas": "Você acompanha o que o Claude está fazendo — ferramenta, agente, tarefa — e percebe na hora quando ele sai do rumo.",
      "multiAgentes": "Mostra os agentes rodando, com o modelo de cada um e há quanto tempo estão trabalhando.",
      "melhorias": {
        "produtividade": "Uso do contexto e do limite sempre à vista"
      },
      "instalacao": "No Claude Code: /plugin marketplace add jarrodwatts/claude-hud, depois /plugin install claude-hud, /reload-plugins e, por fim, /claude-hud:setup. No Windows, precisa do Node.js instalado.",
      "exemploUso": "Depois do setup aparece algo como \"Context █████░░░░░ 45% │ Usage ██░░░░░░░░ 25% (resets in 1h 30m)\" embaixo do campo de digitação. Quando a barra ficar vermelha, é hora de compactar ou começar uma conversa nova.",
      "promptInicial": "Utilize a Skill Claude HUD para executar a configuração do painel de status para acompanhar o uso de contexto, os limites e os agentes desta sessão. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "custo",
        "contexto",
        "produtividade"
      ]
    },
    {
      "id": "planning-with-files",
      "nome": "Planning with Files",
      "autor": "OthmanAdi",
      "repo": "https://github.com/OthmanAdi/planning-with-files",
      "stars": 28457,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Shell",
      "categorias": [
        "planejamento",
        "tokens"
      ],
      "tags": [
        "plano-em-arquivo",
        "tarefas-longas",
        "hooks",
        "contexto",
        "retomada"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Guarda o plano do agente em arquivos dentro do projeto — task_plan.md, findings.md e progress.md — e traz esse plano de volta a cada rodada. Se o contexto acabar, você der /clear ou a sessão cair, o Claude retoma da fase em que parou.",
      "quandoUsar": "Em tarefas longas, de várias etapas ou vários dias, em que o Claude costuma se perder depois de uma compactação ou de um /clear.",
      "beneficios": [
        "Plano, descobertas e progresso em três arquivos Markdown simples",
        "Hooks que trazem o plano de volta a cada rodada",
        "Pode segurar o fim da tarefa até o plano dizer que está completo",
        "Também em espanhol, alemão, árabe e chinês"
      ],
      "economiaTokens": "O que importa vai para o disco, não para o contexto. Nas medições do próprio projeto, retomar o trabalho caiu de 13,3 para 5 rodadas de reorientação.",
      "qualidadeRespostas": "Venceu 3 de 3 comparações cegas A/B feitas pelo autor: com o plano no disco, o agente segue o combinado em vez de improvisar.",
      "multiAgentes": "Tarefas paralelas ganham pastas separadas (.planning/AAAA-MM-DD-nome/), cada uma com os seus três arquivos.",
      "melhorias": {
        "produtividade": "Retomada rápida de tarefas longas",
        "raciocinio": "Plano que sobrevive a /clear e à compactação"
      },
      "instalacao": "No Claude Code: /plugin marketplace add OthmanAdi/planning-with-files e depois /plugin install planning-with-files@planning-with-files. Para outros agentes: npx skills add OthmanAdi/planning-with-files --skill planning-with-files -g.",
      "exemploUso": "Peça uma migração grande, de várias etapas: o Claude cria o task_plan.md com as fases e caixinhas de marcar. Se você der /clear no meio, ele relê o plano e continua da fase atual.",
      "promptInicial": "Utilize a Skill Planning with Files para executar esta tarefa longa mantendo o plano, as descobertas e o progresso em arquivos, para poder retomar de onde parou. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "planejamento",
        "produtividade",
        "contexto"
      ]
    },
    {
      "id": "pm-skills",
      "nome": "PM Skills (gestão de produto)",
      "autor": "phuryn",
      "repo": "https://github.com/phuryn/pm-skills",
      "stars": 28652,
      "atualizadoEm": "2026-11-08",
      "licenca": "MIT",
      "linguagem": "—",
      "categorias": [
        "planejamento",
        "pesquisa"
      ],
      "tags": [
        "produto",
        "prd",
        "discovery",
        "estrategia",
        "cowork"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "facil",
      "paraQueServe": "69 skills e 42 fluxos encadeados de gestão de produto, em 9 plugins: da descoberta de ideias à estratégia, execução, lançamento e crescimento. Cada skill segue um método conhecido de produto e conduz você passo a passo.",
      "quandoUsar": "Quando você precisa validar uma ideia, escrever um PRD, definir métricas ou planejar um lançamento, e quer estrutura em vez de um texto genérico.",
      "beneficios": [
        "Comandos diretos: /discover, /strategy, /write-prd, /plan-launch e /north-star",
        "Métodos de Teresa Torres, Marty Cagan e Alberto Savoia embutidos",
        "No Cowork instala pelo app, sem terminal",
        "Cada comando sugere o próximo passo quando termina"
      ],
      "economiaTokens": "As skills entram só quando o assunto aparece na conversa, e cada comando encadeia várias delas num fluxo só — sem você explicar o método toda vez.",
      "qualidadeRespostas": "IA genérica entrega texto; aqui cada skill aplica um framework de produto, como mapeamento de hipóteses e priorização, e o resultado sai estruturado.",
      "multiAgentes": "Os comandos funcionam como uma esteira: o /discover encadeia quatro skills, do brainstorm de ideias à priorização das hipóteses.",
      "melhorias": {
        "analise": "Decisões de produto com método",
        "escrita": "PRDs e planos de lançamento bem estruturados"
      },
      "instalacao": "No Cowork: Customize > Browse plugins > Personal > + > Add marketplace from GitHub (os nomes podem aparecer traduzidos no seu app) e digite phuryn/pm-skills. No Claude Code: claude plugin marketplace add phuryn/pm-skills e depois claude plugin install pm-toolkit@pm-skills (e os outros plugins que quiser).",
      "exemploUso": "Digite /write-prd e descreva a funcionalidade: o Claude faz as perguntas certas e monta o documento de requisitos. No fim, sugere o próximo passo, como o /plan-launch.",
      "promptInicial": "Utilize a Skill PM Skills para executar esta tarefa de produto com os frameworks das skills, do problema do usuário até a decisão. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "produto",
        "planejamento",
        "startup",
        "negocios"
      ]
    },
    {
      "id": "ponytail",
      "nome": "Ponytail",
      "autor": "DietrichGebert",
      "repo": "https://github.com/DietrichGebert/ponytail",
      "stars": 207779,
      "atualizadoEm": "2026-11-22",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "programacao",
        "tokens"
      ],
      "tags": [
        "menos-codigo",
        "yagni",
        "revisao",
        "custo",
        "plugin"
      ],
      "destaque": true,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Coloca dentro do agente o programador sênior mais \"preguiçoso\" da empresa: aquele que olha cinquenta linhas e troca por uma. O Claude passa a escrever só o que a tarefa precisa, reaproveitando o que já existe no projeto.",
      "quandoUsar": "Quando o Claude instala bibliotecas ou cria arquivos demais para resolver coisas simples, e você quer código menor, mais fácil de manter e mais barato de gerar.",
      "beneficios": [
        "No benchmark do autor: 53% menos código, 41% menos tempo, 26% menos custo e 45% menos tokens",
        "Nunca corta validação, tratamento de erros, segurança nem acessibilidade",
        "Lógica arriscada sai com um teste: 98% das vezes, contra 68% sem a skill",
        "Revisão das mudanças (/ponytail-review) e auditoria do repositório inteiro (/ponytail-audit)"
      ],
      "economiaTokens": "Escrever só o necessário reduz o que o Claude gera: no benchmark publicado (39 tarefas no Claude Code, 5 rodadas cada), o uso de tokens caiu 45%.",
      "qualidadeRespostas": "Menos código não quer dizer menos cuidado: nas seis tarefas de segurança do benchmark (SQL injection, path traversal, tokens forjados e outras), passou nas 30 execuções.",
      "multiAgentes": "Fica ativo em toda sessão e também funciona no Codex, OpenCode, Gemini e outros agentes, então o mesmo estilo vale para o time todo.",
      "melhorias": {
        "programacao": "Código menor e mais fácil de manter",
        "produtividade": "Menos tokens e menos tempo por tarefa",
        "raciocinio": "Revisão focada em bugs, segurança e no que dá para cortar"
      },
      "instalacao": "No Claude Code, em dois prompts separados: /plugin marketplace add DietrichGebert/ponytail e depois /plugin install ponytail@ponytail. O autor avisa: instale só a partir do repositório DietrichGebert/ponytail.",
      "exemploUso": "Pedido: um seletor de data. Sem a skill, o agente instalou uma biblioteca ou escreveu um calendário inteiro (335 linhas). Com o Ponytail, juntou o componente de campo que o projeto já tinha com o seletor nativo do navegador: 10 linhas.",
      "promptInicial": "Utilize a Skill Ponytail para executar esta tarefa escrevendo só o código necessário, reaproveitando o que já existe e sem cortar validação, segurança ou testes. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "programacao",
        "custo",
        "qualidade",
        "revisao"
      ]
    },
    {
      "id": "trailofbits-skills",
      "nome": "Trail of Bits Skills",
      "autor": "trailofbits",
      "repo": "https://github.com/trailofbits/skills",
      "stars": 8735,
      "atualizadoEm": "2026-12-09",
      "licenca": "CC-BY-SA-4.0",
      "linguagem": "Python",
      "categorias": [
        "seguranca",
        "testes"
      ],
      "tags": [
        "auditoria",
        "analise-estatica",
        "semgrep",
        "codeql",
        "fuzzing",
        "dependencias"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "tecnico",
      "paraQueServe": "Marketplace da Trail of Bits com 46 plugins para análise de segurança, testes e desenvolvimento: auditoria de código, análise estática com CodeQL e Semgrep, revisão de dependências, testes de mutação e muito mais.",
      "quandoUsar": "Quando você precisa auditar a segurança de um código antes de publicar, revisar mudanças com foco em vulnerabilidades ou checar as dependências do projeto.",
      "beneficios": [
        "46 plugins: auditoria de C/C++ e Rust, contratos inteligentes, análise de malware, apps Android e mais",
        "Análise estática com CodeQL, Semgrep e SARIF",
        "Auditor de riscos nas dependências (npm, PyPI e Go)",
        "Já ajudou a achar uma falha real: um vazamento por tempo de execução na assinatura ML-DSA da RustCrypto"
      ],
      "economiaTokens": "Você instala só os plugins da área que precisa, pelo /plugin menu, em vez de carregar o pacote inteiro.",
      "qualidadeRespostas": "Os plugins seguem métodos de auditoria — por exemplo, verificar de forma sistemática os falsos positivos antes de reportar um problema.",
      "multiAgentes": "Vários fluxos usam agentes em paralelo, como a auditoria de configurações inseguras, que põe um verificador para cada arquivo suspeito.",
      "melhorias": {
        "programacao": "Código revisado com foco em vulnerabilidades",
        "analise": "Fuzzing, testes de propriedade e de mutação"
      },
      "instalacao": "No Claude Code: /plugin marketplace add trailofbits/skills e depois /plugin menu para escolher os plugins. A licença é CC BY-SA 4.0.",
      "exemploUso": "Antes de abrir um pull request, use o plugin differential-review: ele faz uma revisão de segurança das mudanças, olhando também o histórico do git.",
      "promptInicial": "Utilize a Skill Trail of Bits Skills para executar uma auditoria de segurança destas mudanças, verificando falsos positivos antes de reportar cada problema. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "seguranca",
        "auditoria",
        "testes"
      ]
    },
    {
      "id": "claude-financial-services",
      "nome": "Claude for Financial Services (oficial Anthropic)",
      "autor": "anthropics",
      "repo": "https://github.com/anthropics/financial-services",
      "stars": 41760,
      "atualizadoEm": "2026-11-30",
      "licenca": "Apache-2.0",
      "linguagem": "Python",
      "categorias": [
        "pesquisa",
        "automacao"
      ],
      "tags": [
        "oficial",
        "financas",
        "cowork",
        "excel",
        "valuation",
        "agentes"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "facil",
      "paraQueServe": "Agentes, skills e conectores de dados oficiais da Anthropic para o mercado financeiro: banco de investimento, análise de ações, private equity e gestão de patrimônio. São 10 agentes prontos, como o Pitch Agent, o Market Researcher e o Model Builder.",
      "quandoUsar": "Quando você trabalha com finanças e quer o Claude preparando comparáveis, modelos de DCF e LBO, notas de resultado ou conciliações — sempre para revisão de um profissional.",
      "beneficios": [
        "10 agentes, do pitch deck à conciliação contábil e ao KYC",
        "Comandos como /comps, /dcf, /earnings e /ic-memo",
        "O Model Builder monta DCF, LBO e três demonstrativos direto no Excel",
        "No Cowork instala colando o link do repositório, sem terminal"
      ],
      "economiaTokens": "Cada agente traz só as skills de que precisa, e elas entram em ação apenas quando a tarefa pede.",
      "qualidadeRespostas": "Os agentes rascunham o trabalho de analista — modelos, memorandos, notas — no formato do mercado. O README é claro: nada ali é recomendação de investimento, e tudo deve ser revisado por um profissional.",
      "multiAgentes": "Os agentes também podem rodar pela API de Managed Agents, com subagentes para partes do trabalho (recurso em prévia).",
      "melhorias": {
        "analise": "Modelos e comparáveis prontos para revisão",
        "produtividade": "Rotinas de fechamento e conciliação mais rápidas"
      },
      "instalacao": "No Cowork: Settings > Plugins > Add plugin e cole https://github.com/anthropics/financial-services. No Claude Code: claude plugin marketplace add anthropics/financial-services e depois claude plugin install financial-analysis@claude-for-financial-services (instale esse primeiro).",
      "exemploUso": "Com o Market Researcher, peça uma visão de um setor: o agente monta o panorama, o cenário competitivo, os comparáveis e uma lista curta de ideias para você revisar.",
      "promptInicial": "Utilize a Skill Claude for Financial Services para executar esta análise financeira com os agentes e skills do plugin, deixando claras as premissas para revisão. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "negocios",
        "escritorio",
        "dados"
      ]
    },
    {
      "id": "academic-research-skills",
      "nome": "Academic Research Skills",
      "autor": "Imbad0202",
      "repo": "https://github.com/Imbad0202/academic-research-skills",
      "stars": 60228,
      "atualizadoEm": "2026-12-09",
      "licenca": "CC-BY-NC-4.0",
      "linguagem": "Python",
      "categorias": [
        "pesquisa",
        "escrita"
      ],
      "tags": [
        "academico",
        "artigo-cientifico",
        "revisao-de-literatura",
        "citacoes",
        "tcc"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Conjunto de skills para pesquisa acadêmica no Claude Code que cobre o caminho inteiro: pesquisar, escrever, revisar, ajustar e finalizar um artigo. A IA faz o trabalho braçal, e o processo para e pede a sua confirmação em cada etapa.",
      "quandoUsar": "Quando você está escrevendo um artigo, uma dissertação ou uma revisão de literatura e quer ajuda com estrutura, referências e revisão — sem terceirizar as decisões.",
      "beneficios": [
        "/ars-plan conversa com você (diálogo socrático) para montar a estrutura do trabalho",
        "/ars-lit-review faz uma revisão de literatura sobre um tema",
        "Cada citação aponta o trecho da fonte, e uma auditoria opcional confere se a fonte sustenta a afirmação",
        "Aprende o seu estilo a partir de textos anteriores"
      ],
      "economiaTokens": "O método acadêmico já vem nas skills, então você não precisa explicar normas e etapas a cada conversa.",
      "qualidadeRespostas": "Foi feito para combater citações inventadas: o README cita um estudo que estimou 146.932 referências alucinadas em artigos só em 2025, e o processo tem portões de integridade com uma checklist que barra o avanço.",
      "multiAgentes": "Tem verificação opcional com outro modelo (ARS_CROSS_MODEL), que confere o trabalho como uma segunda opinião.",
      "melhorias": {
        "escrita": "Textos acadêmicos estruturados e revisados",
        "analise": "Referências conferidas na fonte"
      },
      "instalacao": "No Claude Code: /plugin marketplace add Imbad0202/academic-research-skills e depois /plugin install academic-research-skills. Para gerar DOCX e PDF no padrão APA, instale também o Pandoc (opcional). Atenção à licença: CC BY-NC 4.0, só para uso não comercial.",
      "exemploUso": "Rode /ars-plan e descreva o artigo que você está escrevendo: o Claude faz perguntas para mapear capítulos e argumentos. Para um teste rápido, use /ars-lit-review \"seu tema\".",
      "promptInicial": "Utilize a Skill Academic Research Skills para executar esta etapa do meu trabalho acadêmico, verificando cada referência e pedindo minha confirmação antes de avançar. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "academico",
        "pesquisa",
        "conteudo"
      ]
    },
    {
      "id": "github-mcp-server",
      "nome": "GitHub MCP Server (oficial)",
      "autor": "github",
      "repo": "https://github.com/github/github-mcp-server",
      "stars": 35100,
      "atualizadoEm": "2026-12-07",
      "licenca": "MIT",
      "linguagem": "Go",
      "categorias": [
        "automacao",
        "programacao"
      ],
      "tags": [
        "oficial",
        "mcp",
        "github",
        "issues",
        "pull-requests",
        "actions"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "Servidor MCP oficial do GitHub: conecta o Claude à plataforma para ler repositórios e código, cuidar de issues e pull requests, acompanhar o GitHub Actions e analisar alertas de segurança — tudo em linguagem natural.",
      "quandoUsar": "Quando o seu código mora no GitHub e você quer que o Claude abra issues, revise PRs, investigue um build que falhou ou resuma a atividade do time sem sair da conversa.",
      "beneficios": [
        "Mantido pelo próprio GitHub",
        "Issues, pull requests, Actions, releases e alertas do Dependabot",
        "Versão remota: não precisa instalar nada, só criar um token",
        "Funciona no Claude Code e no Claude Desktop"
      ],
      "economiaTokens": "O Claude busca no GitHub só o que precisa — uma issue, um log de build, um arquivo — em vez de você copiar e colar páginas inteiras na conversa.",
      "qualidadeRespostas": "Com acesso direto ao GitHub, as respostas sobre o projeto se baseiam no estado real das issues, PRs e builds, não no que você lembrou de colar.",
      "multiAgentes": "Serve de base para fluxos com vários passos, como fazer a triagem de bugs e depois revisar as correções.",
      "melhorias": {
        "programacao": "Revisão de PRs e investigação de builds pela conversa",
        "produtividade": "Rotinas do GitHub sem trocar de janela"
      },
      "instalacao": "Crie um token pessoal no GitHub (github.com/settings/personal-access-tokens/new). No terminal, com o Claude Code 2.1.1 ou mais novo: claude mcp add-json github '{\"type\":\"http\",\"url\":\"https://api.githubcopilot.com/mcp\",\"headers\":{\"Authorization\":\"Bearer SEU_TOKEN\"}}' e reinicie o Claude Code. Guarde o token num arquivo .env, nunca no código.",
      "exemploUso": "Peça: \"Veja por que o último build do Actions falhou e abra uma issue com o resumo do erro\". O Claude lê o log e cria a issue.",
      "promptInicial": "Utilize a Skill GitHub MCP Server para executar esta tarefa no GitHub do projeto, lendo issues, PRs e builds antes de propor qualquer mudança. Analise o contexto completo do projeto antes de realizar alterações. Preserve as regras de negócio existentes, documente os problemas encontrados, explique as decisões tomadas e apresente o resultado de forma organizada. Não altere funcionalidades fora do escopo solicitado.",
      "recomendadoPara": [
        "devops",
        "ci",
        "automacao",
        "revisao"
      ]
    },
    {
      "id": "gstack",
      "nome": "GStack",
      "autor": "garrytan",
      "repo": "https://github.com/garrytan/gstack",
      "stars": 143039,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "programacao",
        "testes",
        "planejamento"
      ],
      "tags": [
        "code-review",
        "qa",
        "revisao-de-diff",
        "pull-request"
      ],
      "destaque": true,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Conjunto de skills para discutir uma proposta técnica, revisar um diff e fazer QA em uma aplicação no navegador.",
      "quandoUsar": "Quando uma mudança relevante precisa de revisão e evidências de que os principais fluxos continuam funcionando.",
      "beneficios": [
        "Discussão de escopo com /office-hours",
        "Revisão do diff com /review",
        "Validação de fluxos com /qa"
      ],
      "qualidadeRespostas": "A revisão combina leitura do diff com a possibilidade de reproduzir problemas em um ambiente de teste.",
      "melhorias": {
        "produtividade": "Revisão de mudanças e verificação de fluxos antes da entrega."
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add garrytan/gstack e depois /plugin install gstack@gstack. Consulte o README para os requisitos locais.",
      "exemploUso": "Revise este diff e faça QA do fluxo de cadastro no ambiente de teste.",
      "promptInicial": "Use o GStack para revisar o diff e validar o fluxo alterado em ambiente de teste. Aponte os riscos por ordem de prioridade, registre as evidências e apresente os próximos passos antes de alterar código ou abrir um PR.",
      "recomendadoPara": [
        "revisao",
        "testes",
        "planejamento"
      ]
    },
    {
      "id": "impeccable",
      "nome": "Impeccable",
      "autor": "pbakaus",
      "repo": "https://github.com/pbakaus/impeccable",
      "stars": 124498,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "Rust",
      "categorias": [
        "design",
        "programacao"
      ],
      "tags": [
        "critica-visual",
        "design-system",
        "acessibilidade",
        "tipografia"
      ],
      "destaque": true,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skill de design para criticar, auditar e refinar interfaces, com comandos para trabalhar hierarquia visual, densidade e acabamento.",
      "quandoUsar": "Quando uma interface já funciona e precisa de uma revisão visual com mudanças específicas e priorizadas.",
      "beneficios": [
        "Crítica visual guiada",
        "Revisão de tipografia e espaçamento",
        "Opção de rodar o detector do projeto em arquivos de interface"
      ],
      "qualidadeRespostas": "Dá critérios concretos para revisar legibilidade, hierarquia e consistência visual.",
      "melhorias": {
        "produtividade": "Crítica visual e refinamento de interfaces existentes."
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add pbakaus/impeccable. Depois abra /plugin e selecione Impeccable.",
      "exemploUso": "Faça uma crítica visual desta tela de configurações e proponha três ajustes de maior impacto.",
      "promptInicial": "Use Impeccable para revisar esta interface. Avalie hierarquia, contraste, legibilidade e consistência com o design existente. Priorize os problemas observados e proponha ajustes que preservem os fluxos atuais.",
      "recomendadoPara": [
        "design",
        "frontend",
        "revisao"
      ]
    },
    {
      "id": "vercel-agent-skills",
      "nome": "Vercel Agent Skills (oficial)",
      "autor": "vercel-labs",
      "repo": "https://github.com/vercel-labs/agent-skills",
      "stars": 35728,
      "atualizadoEm": "2026-11-20",
      "licenca": "Ver repositório",
      "linguagem": "JavaScript",
      "categorias": [
        "programacao",
        "design",
        "documentacao"
      ],
      "tags": [
        "oficial",
        "react",
        "nextjs",
        "react-native",
        "expo",
        "acessibilidade",
        "performance"
      ],
      "destaque": true,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Coleção oficial da Vercel com boas práticas para React, Next.js e React Native, revisão de acessibilidade e padrões de composição de componentes.",
      "quandoUsar": "Quando você precisa revisar desempenho em React ou Next.js, melhorar um app React Native ou checar a interface contra as diretrizes da Vercel.",
      "beneficios": [
        "Regras de desempenho para React e Next.js",
        "Orientações para React Native e Expo",
        "Diretrizes de acessibilidade e padrões de composição"
      ],
      "qualidadeRespostas": "Ajuda a distinguir gargalos relevantes, como cadeias de requisições e pacotes grandes, de ajustes de baixo impacto.",
      "melhorias": {
        "produtividade": "Revisões de desempenho e arquitetura de componentes."
      },
      "instalacao": "No terminal, na pasta do projeto, rode npx skills add vercel-labs/agent-skills -a claude-code e escolha as skills necessárias.",
      "exemploUso": "Revise este componente Next.js com react-best-practices e priorize as melhorias de carregamento.",
      "promptInicial": "Use a skill da Vercel compatível com a stack deste projeto. Revise os componentes indicados, explique o impacto de cada problema e sugira mudanças proporcionais, com uma forma de conferir o resultado.",
      "recomendadoPara": [
        "frontend",
        "mobile",
        "design",
        "qualidade"
      ]
    },
    {
      "id": "agent-browser",
      "nome": "Agent Browser (Vercel)",
      "autor": "vercel-labs",
      "repo": "https://github.com/vercel-labs/agent-browser",
      "stars": 55966,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "Rust",
      "categorias": [
        "testes",
        "automacao"
      ],
      "tags": [
        "navegador",
        "qa",
        "e2e",
        "acessibilidade",
        "capturas-de-tela"
      ],
      "destaque": true,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "CLI de automação no navegador com uma skill para agentes. Permite navegar, preencher formulários, ler estados da página e capturar evidências.",
      "quandoUsar": "Quando você precisa percorrer fluxos de um site seu, reproduzir um bug de interface ou documentar o resultado de QA.",
      "beneficios": [
        "Interação com formulários e navegação",
        "Snapshots por referências de elementos",
        "Capturas de tela para documentar o resultado"
      ],
      "economiaTokens": "Os snapshots textuais podem limitar o contexto aos elementos necessários para o próximo passo.",
      "qualidadeRespostas": "A recomendação pode se basear no estado observado da página, incluindo mensagens de validação.",
      "melhorias": {
        "produtividade": "Validação de fluxos web e coleta de evidências no navegador."
      },
      "instalacao": "No terminal, execute npm install -g agent-browser e depois agent-browser install para baixar o navegador. Na pasta do projeto, rode npx skills add vercel-labs/agent-browser -a claude-code.",
      "exemploUso": "No ambiente de teste, preencha o formulário com dados fictícios e capture a mensagem de validação.",
      "promptInicial": "Use Agent Browser para validar este fluxo no ambiente de teste com dados fictícios. Registre os passos executados, os resultados esperados e observados e as evidências relevantes.",
      "recomendadoPara": [
        "testes",
        "automacao",
        "frontend"
      ]
    },
    {
      "id": "emil-design-skills",
      "nome": "Emil Kowalski Skills",
      "autor": "emilkowalski",
      "repo": "https://github.com/emilkowalski/skills",
      "stars": 64071,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "Markdown",
      "categorias": [
        "design",
        "programacao"
      ],
      "tags": [
        "animacao",
        "microinteracoes",
        "gestos",
        "react-native",
        "expo"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Coleção focada em animações, microinterações e gestos para interfaces web e mobile.",
      "quandoUsar": "Quando menus, painéis ou transições estão abruptos ou quando uma interface precisa de feedback visual mais claro.",
      "beneficios": [
        "Revisão de tempos e curvas",
        "Orientações de gestos e animações no Expo",
        "Critérios para respeitar preferências de movimento reduzido"
      ],
      "qualidadeRespostas": "Os critérios ajudam a avaliar se duração, curva e movimento combinam com o tipo de interação.",
      "melhorias": {
        "produtividade": "Transições e gestos mais consistentes."
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add emilkowalski/skills e depois /plugin install emil@emilkowalski.",
      "exemploUso": "Use /emil:review-animations para revisar a abertura do menu e a transição do modal.",
      "promptInicial": "Use as skills de animação do Emil para revisar as interações indicadas. Avalie tempo, curva, desempenho e movimento reduzido. Sugira mudanças que tornem a interface mais clara.",
      "recomendadoPara": [
        "design",
        "frontend",
        "mobile",
        "animacao"
      ]
    },
    {
      "id": "hallmark",
      "nome": "Hallmark",
      "autor": "Nutlope",
      "repo": "https://github.com/Nutlope/hallmark",
      "stars": 68891,
      "atualizadoEm": "2026-11-11",
      "licenca": "MIT",
      "linguagem": "CSS",
      "categorias": [
        "design"
      ],
      "tags": [
        "direcao-de-arte",
        "landing-page",
        "tipografia",
        "critica-visual"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skill para criar interfaces web com direção visual consistente, com referências de temas e ferramentas de revisão do layout.",
      "quandoUsar": "Quando você quer construir uma landing page ou melhorar a identidade visual de uma página já existente.",
      "beneficios": [
        "Referências para explorar estilos web",
        "Revisão de tipografia e composição",
        "Ferramentas para conferir o resultado renderizado"
      ],
      "qualidadeRespostas": "Torna a direção visual revisável a partir de critérios como hierarquia, densidade e uso de imagens.",
      "melhorias": {
        "produtividade": "Direção visual para páginas e interfaces."
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add nutlope/hallmark e depois /plugin install hallmark@hallmark.",
      "exemploUso": "Crie a direção visual de uma página de portfólio, com foco no trabalho e leitura em telas pequenas.",
      "promptInicial": "Use Hallmark para propor uma direção visual para esta página. Defina hierarquia, tipografia e uso de imagens de acordo com o público. Preserve o conteúdo e verifique legibilidade e layout em telas pequenas.",
      "recomendadoPara": [
        "design",
        "frontend",
        "landing"
      ]
    },
    {
      "id": "frontend-slides",
      "nome": "Frontend Slides",
      "autor": "zarazhangrui",
      "repo": "https://github.com/zarazhangrui/frontend-slides",
      "stars": 34196,
      "atualizadoEm": "2026-06-23",
      "licenca": "MIT",
      "linguagem": "JavaScript",
      "categorias": [
        "escrita",
        "design"
      ],
      "tags": [
        "apresentacoes-web",
        "slides",
        "html",
        "pptx"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Cria apresentações em HTML que abrem no navegador ou converte uma apresentação PowerPoint para a web.",
      "quandoUsar": "Quando a apresentação precisa ser compartilhada como uma página HTML ou exibida diretamente no navegador.",
      "beneficios": [
        "Apresentações em HTML com CSS e JavaScript embutidos",
        "Prévia de estilos para escolher a direção visual",
        "Conversão de conteúdo existente em PowerPoint"
      ],
      "qualidadeRespostas": "A escolha visual pode ser avaliada em prévias antes de formatar todos os slides.",
      "melhorias": {
        "produtividade": "Apresentações em HTML a partir de um roteiro ou deck existente."
      },
      "instalacao": "No Claude Code, execute /plugin marketplace add https://github.com/zarazhangrui/frontend-slides e depois /plugin install frontend-slides@frontend-slides.",
      "exemploUso": "Transforme o roteiro desta apresentação em slides HTML para abrir no navegador.",
      "promptInicial": "Use Frontend Slides para montar uma apresentação HTML a partir deste material. Organize a narrativa em uma mensagem por slide, use um estilo consistente e confira o layout e a navegação por teclado.",
      "recomendadoPara": [
        "conteudo",
        "apresentacao-web"
      ]
    },
    {
      "id": "remotion-skills",
      "nome": "Remotion Agent Skills (oficial)",
      "autor": "remotion-dev",
      "repo": "https://github.com/remotion-dev/skills",
      "stars": 9064,
      "atualizadoEm": "2026-12-07",
      "licenca": "Ver repositório",
      "linguagem": "TypeScript",
      "categorias": [
        "design",
        "escrita",
        "programacao"
      ],
      "tags": [
        "oficial",
        "video",
        "remotion",
        "legendas",
        "react"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "medio",
      "paraQueServe": "Skills oficiais do Remotion para criar, editar e renderizar vídeos programáticos com React, incluindo composição, tipografia e legendas.",
      "quandoUsar": "Quando você precisa gerar vídeo a partir de código, como uma demonstração de produto com cenas reaproveitáveis.",
      "beneficios": [
        "Boas práticas para composições e animações",
        "Skills específicas para legendas e renderização",
        "Fluxo de prévia no Remotion Studio"
      ],
      "qualidadeRespostas": "Orientações por tarefa ajudam a manter duração, proporção e sincronização consistentes entre as cenas.",
      "melhorias": {
        "produtividade": "Composições de vídeo reutilizáveis com React."
      },
      "instalacao": "No terminal, na pasta do projeto, rode npx skills add remotion-dev/skills --skill remotion-best-practices -a claude-code.",
      "exemploUso": "Monte uma composição de 30 segundos para demonstrar o produto, com legendas e três cenas.",
      "promptInicial": "Use remotion-best-practices para estruturar este vídeo. Defina a duração das cenas, a proporção e os pontos de entrada de texto e mídia. Prepare a composição para ser revisada no Remotion Studio.",
      "recomendadoPara": [
        "video",
        "conteudo"
      ]
    },
    {
      "id": "find-skills",
      "nome": "Find Skills (Vercel)",
      "autor": "vercel-labs",
      "repo": "https://github.com/vercel-labs/skills",
      "stars": 42951,
      "atualizadoEm": "2026-12-09",
      "licenca": "MIT",
      "linguagem": "TypeScript",
      "categorias": [
        "pesquisa"
      ],
      "tags": [
        "oficial",
        "descoberta-de-skills",
        "skills-sh",
        "cli"
      ],
      "destaque": false,
      "tipo": "skill",
      "facilidade": "medio",
      "paraQueServe": "Skill do ecossistema skills.sh para procurar extensões de agentes adequadas a uma tarefa, com links para os repositórios de origem.",
      "quandoUsar": "Quando você tem uma tarefa específica e quer comparar as skills compatíveis antes de escolher uma.",
      "beneficios": [
        "Pesquisa por tarefa e domínio",
        "Busca pelo CLI do skills.sh",
        "Links para conferir a origem e a compatibilidade"
      ],
      "qualidadeRespostas": "Ajuda a comparar candidatos pelo escopo e pelo agente que você usa.",
      "melhorias": {
        "produtividade": "Descoberta de skills para tarefas específicas."
      },
      "instalacao": "No terminal, na pasta do projeto, rode npx skills add vercel-labs/skills --skill find-skills -a claude-code.",
      "exemploUso": "Encontre skills compatíveis com Claude Code para revisar acessibilidade em React.",
      "promptInicial": "Use Find Skills para localizar até três skills compatíveis com Claude Code para esta tarefa. Compare o escopo e a fonte de cada uma e aguarde minha escolha antes de instalar.",
      "recomendadoPara": [
        "descoberta-de-skills",
        "pesquisa"
      ]
    },
    {
      "id": "hyperframes",
      "nome": "HyperFrames (HeyGen)",
      "autor": "heygen-com",
      "repo": "https://github.com/heygen-com/hyperframes",
      "stars": 97887,
      "atualizadoEm": "2026-12-09",
      "licenca": "Apache-2.0",
      "linguagem": "TypeScript",
      "categorias": [
        "design",
        "escrita"
      ],
      "tags": [
        "hyperframes",
        "video",
        "video-html",
        "motion-graphics",
        "legendas",
        "ffmpeg"
      ],
      "destaque": true,
      "tipo": "colecao",
      "facilidade": "tecnico",
      "paraQueServe": "Conjunto de skills da HeyGen para criar e editar vídeos com cenas em HTML. O HyperFrames gera prévias no navegador e renderiza o resultado em MP4.",
      "quandoUsar": "Quando você quer montar uma demonstração de produto, uma sequência animada ou um vídeo com legendas a partir de materiais que já possui.",
      "beneficios": [
        "Cenas em HTML que podem ser editadas",
        "Prévia antes da renderização",
        "Componentes para títulos, transições e legendas"
      ],
      "qualidadeRespostas": "Permite conferir o ritmo, o posicionamento e a sincronização de cada cena na prévia.",
      "instalacao": "No terminal, execute claude plugin marketplace add heygen-com/hyperframes e depois claude plugin install hyperframes@hyperframes. A renderização local requer Node.js 22.19 ou mais recente e FFmpeg.",
      "exemploUso": "Monte um vídeo de 15 segundos com as capturas deste produto, títulos animados e uma cena final.",
      "promptInicial": "Use /hyperframes:hyperframes para transformar estes materiais em um vídeo curto. Proponha a sequência de cenas, use os arquivos fornecidos e gere uma prévia para revisar o tempo e a legibilidade.",
      "recomendadoPara": [
        "video",
        "video-html"
      ]
    },
    {
      "id": "stitch-design-skills",
      "nome": "Stitch Design Skills (Google Labs)",
      "autor": "google-labs-code",
      "repo": "https://github.com/google-labs-code/stitch-skills",
      "stars": 17540,
      "atualizadoEm": "2026-12-07",
      "licenca": "Apache-2.0",
      "linguagem": "TypeScript",
      "categorias": [
        "design",
        "programacao"
      ],
      "tags": [
        "google-stitch",
        "prototipo-de-interface",
        "design-md",
        "design-to-code",
        "mcp"
      ],
      "destaque": false,
      "tipo": "colecao",
      "facilidade": "tecnico",
      "paraQueServe": "Coleção do Google Labs para criar e revisar telas no Google Stitch, transferir referências entre design e código e manter as decisões visuais em DESIGN.md.",
      "quandoUsar": "Quando você usa o Stitch para prototipar interfaces ou precisa levar telas e regras visuais do Stitch para o projeto.",
      "beneficios": [
        "Criação e refinamento de telas",
        "Conversão entre telas e código em fluxos compatíveis",
        "Registro de decisões visuais em DESIGN.md"
      ],
      "qualidadeRespostas": "Ajuda a manter as escolhas de cor, tipografia e componentes consistentes entre telas.",
      "instalacao": "Configure o Stitch MCP no Claude Code conforme https://stitch.withgoogle.com/docs/mcp/setup. No terminal, instale os pacotes com npx plugins add google-labs-code/stitch-skills --target claude-code.",
      "exemploUso": "Use a tela de login no Stitch como referência para criar o fluxo de recuperação de senha e registrar os componentes compartilhados.",
      "promptInicial": "Use Stitch Design Skills para prototipar este fluxo. Parta das telas existentes, explique as decisões de layout e atualize o DESIGN.md com os padrões que devem se repetir.",
      "recomendadoPara": [
        "design",
        "stitch",
        "prototipo-de-interface"
      ]
    },
    {
      "id": "agent-reach",
      "nome": "Agent Reach",
      "autor": "Panniantong",
      "repo": "https://github.com/Panniantong/Agent-Reach",
      "stars": 119020,
      "atualizadoEm": "2026-12-04",
      "licenca": "MIT",
      "linguagem": "Python",
      "categorias": [
        "pesquisa"
      ],
      "tags": [
        "pesquisa-web",
        "transcricoes",
        "youtube",
        "rss",
        "cli"
      ],
      "destaque": false,
      "tipo": "ferramenta",
      "facilidade": "tecnico",
      "paraQueServe": "Ferramenta de pesquisa com uma skill que reúne acesso de leitura a páginas, repositórios, vídeos e outras fontes por uma linha de comando.",
      "quandoUsar": "Quando a pesquisa depende de links de várias plataformas ou das legendas disponíveis em vídeos públicos.",
      "beneficios": [
        "Busca e leitura de fontes em um só fluxo",
        "Acesso a metadados e legendas disponíveis de vídeos",
        "Diagnóstico dos canais configurados com agent-reach doctor"
      ],
      "qualidadeRespostas": "Permite resumir a partir das fontes consultadas e anexar os links usados.",
      "instalacao": "Com o uv instalado, execute uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip e depois agent-reach setup. O guia oficial está em https://github.com/Panniantong/Agent-Reach/blob/main/docs/install.md. Alguns canais opcionais dependem de login.",
      "exemploUso": "Resuma as legendas disponíveis nestes vídeos públicos e inclua o link de cada fonte.",
      "promptInicial": "Use o Agent Reach para consultar apenas conteúdo público sobre este tema. Cite o link de cada fonte e indique o que você não conseguiu verificar.",
      "recomendadoPara": [
        "pesquisa",
        "pesquisa-web"
      ]
    }
  ],
  "tipos": {
    "skill": "Skill",
    "ferramenta": "Ferramenta",
    "colecao": "Coleção",
    "curso": "Curso"
  },
  "facilidades": {
    "facil": {
      "rotulo": "Sem terminal",
      "ajuda": "Dá para usar no app do Claude ou só navegando — nada para instalar no terminal."
    },
    "medio": {
      "rotulo": "Um comando",
      "ajuda": "Precisa colar um comando pronto (no Claude Code ou no terminal)."
    },
    "tecnico": {
      "rotulo": "Técnico",
      "ajuda": "Precisa configurar ambiente, chaves de API ou integração contínua."
    }
  },
  "linksVerificadosEm": "2026-12-09"
};
