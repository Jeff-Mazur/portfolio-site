/* ==========================================================================
   data/projects.js — CONTEÚDO DO PORTFÓLIO (único arquivo que você edita)
   ==========================================================================

   Como funciona
   -------------
   • O site lê este objeto (window.PORTFOLIO_DATA) e gera todo o HTML sozinho.
   • Para adicionar um case, copie um objeto de `projects` e altere os campos.
   • Prefere não editar código? Abra o site, pressione Ctrl+Shift+E (ou ⌘+Shift+E
     no Mac, ou acesse index.html?admin=1), edite visualmente e clique em
     "Exportar projects.js". Substitua este arquivo pelo exportado.
   • Por que .js e não .json? Para o site funcionar abrindo index.html direto
     do disco (file://), onde navegadores bloqueiam fetch() de JSON. O admin
     também exporta data.json para quem preferir uma API/CMS no futuro.

   Esquema de um case (projects[])
   -------------------------------
   {
     id:        "slug-unico",              // obrigatório · vira a âncora #/categoria/slug-unico
     category:  "ia-agentes",              // obrigatório · um dos ids em `categories`
     title:     "Título do case",          // obrigatório
     subtitle:  "Uma frase de contexto",   // opcional
     status:    "Em produção",             // opcional · "Em produção" | "Concluído" | "Em andamento" | "Experimento"
     year:      "2025",                    // opcional
     featured:  true,                      // opcional · aparece nos destaques da Visão Geral
     tags:      ["Copilot Studio", "RAG"], // opcional · geram os filtros da aba
     summary:   "Resumo curto (até ~180 caracteres) para o card de destaque.",

     // As quatro etapas do Estudo de Caso Executivo.
     // Cada uma aceita uma string (parágrafo) ou um array de strings (lista).
     challenge:    "…",   // 01 · Desafio
     architecture: [ … ], // 02 · Arquitetura
     governance:   [ … ], // 03 · Governança
     impact:       [ … ], // 04 · Impacto / Métricas

     metrics: [ { value: "8+", label: "Funcionalidades" } ],      // opcional
     images:  [ { src: "assets/img/cases/arquivo.svg",            // caminho relativo ou URL https
                  alt: "Descrição para leitores de tela",
                  caption: "Legenda exibida abaixo da miniatura" } ],
     links:   [ { type: "github", label: "Repositório", url: "https://…" } ]
                // type: "github" | "colab" | "docs" | "slides" | "video" | "external"
   }

   Regras de NDA: nunca inclua código proprietário, nomes de clientes,
   tenants, URLs internas ou valores financeiros. Use prints higienizados.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  "schemaVersion": 1,

  "profile": {
    "name": "Jefferson Mazur de Oliveira",
    "initials": "JM",
    "role": "Arquiteto de Soluções Digitais",
    "focus": "Power Platform & IA Aplicada",
    "seniority": "Liderança Técnica",
    "summary": "Combino Biblioteconomia e Ciência da Informação (USP), pós-graduação em Inteligência Artificial (UTFPR) e mais de 14 anos em processos e qualidade para arquitetar ecossistemas Microsoft, curar conhecimento para RAG e entregar agentes corporativos orientados a ROI.",
    "pillars": [
      {
        "icon": "book",
        "title": "Ciência da Informação",
        "text": "Graduação em Biblioteconomia e Ciência da Informação (USP): taxonomia, arquitetura da informação e curadoria aplicadas a bases de conhecimento corporativas."
      },
      {
        "icon": "cpu",
        "title": "Inteligência Artificial",
        "text": "Pós-graduação em IA (UTFPR): fundamentos de Machine Learning e Deep Learning que sustentam decisões de arquitetura em agentes e RAG."
      },
      {
        "icon": "check",
        "title": "Processos & Qualidade",
        "text": "Mais de 14 anos em processos e qualidade: governança, padronização e métricas de impacto orientadas a ROI."
      }
    ],
    "credentials": [
      { "code": "PL-900", "title": "Microsoft Certified: Power Platform Fundamentals", "status": "Certificado" },
      { "code": "AI-103", "title": "Trilha de certificação Microsoft em IA", "status": "Em trilha" },
      { "code": "AB-100", "title": "Trilha de certificação Microsoft em IA", "status": "Em trilha" },
      { "code": "AI-500", "title": "Trilha de certificação Microsoft em IA", "status": "Em trilha" }
    ],
    "education": [
      { "title": "Pós-graduação em Inteligência Artificial", "org": "UTFPR" },
      { "title": "Biblioteconomia e Ciência da Informação", "org": "USP" }
    ],
    "links": [
      { "type": "linkedin", "label": "LinkedIn", "url": "https://linkedin.com" },
      { "type": "email", "label": "E-mail", "url": "mailto:jefferson.mazur@gmail.com" }
    ]
  },

  "metrics": [
    { "index": "Copilot", "value": "8+", "label": "Funcionalidades analíticas e consultivas", "detail": "em Agente Copilot em produção", "tone": "accent" },
    { "index": "Power Apps", "value": "24+", "label": "Apps ativos", "detail": "em uso no ambiente corporativo", "tone": "teal" },
    { "index": "Power Automate", "value": "166", "label": "Fluxos governados", "detail": "sob governança técnica", "tone": "teal" },
    { "index": "Execuções", "value": "48.4k+", "label": "Execuções com sucesso", "detail": "em fluxos automatizados", "tone": "teal" }
  ],

  "categories": [
    {
      "id": "ia-agentes",
      "label": "IA • Agentes & Copilot Studio",
      "short": "IA • Agentes & Copilot",
      "tone": "accent",
      "description": "Lâminas executivas, diagramas de arquitetura, prints higienizados do agente no Teams, etapas entregues e o portal interno de AI Engineering."
    },
    {
      "id": "power-platform",
      "label": "Power Platform & Azure DevOps",
      "short": "Power Platform & DevOps",
      "tone": "teal",
      "description": "Métricas de uso de Power Apps e Power Automate, governança técnica (ADRs e frameworks) e a esteira ágil no Azure DevOps."
    },
    {
      "id": "ml-dl",
      "label": "IA • Machine Learning & Deep Learning (P&D)",
      "short": "IA • ML & DL (P&D)",
      "tone": "amber",
      "description": "Experimentos acadêmicos da pós-graduação em Inteligência Artificial na UTFPR, com notebooks no Google Colab e código no GitHub."
    },
    {
      "id": "projetos-pessoais",
      "label": "Projetos Pessoais (SOH & Engenharia de Conhecimento)",
      "short": "Projetos Pessoais",
      "tone": "neutral",
      "description": "Iniciativas autorais que unem taxonomia, arquitetura da informação e Inteligência Artificial."
    }
  ],

  "projects": [
    {
      "id": "agente-copilot-analitico",
      "category": "ia-agentes",
      "title": "Agente Copilot analítico-consultivo",
      "subtitle": "Assistente corporativo no Microsoft Teams que responde com base em conhecimento curado e executa consultas analíticas governadas.",
      "status": "Em produção",
      "year": "2025",
      "featured": true,
      "tags": ["Copilot Studio", "RAG", "Power Automate", "Teams"],
      "summary": "Agente corporativo no Teams com 8+ funcionalidades analíticas e consultivas, apoiado em uma base de conhecimento curada para RAG.",
      "challenge": "Conhecimento operacional disperso em documentos, planilhas e e-mails; respostas dependentes de poucos especialistas e sem rastreabilidade das fontes.",
      "architecture": [
        "Agente no Copilot Studio publicado no Microsoft Teams como canal único de atendimento.",
        "Base de conhecimento curada (taxonomia e metadados) como fonte de RAG.",
        "Ações via Power Automate para consultas analíticas e integrações com dados corporativos.",
        "Diagrama executivo de arquitetura para alinhamento com áreas de negócio e segurança."
      ],
      "governance": [
        "Ambientes segregados (desenvolvimento, homologação e produção) e políticas de DLP.",
        "Curadoria contínua da base: ciclo de revisão, versionamento e descarte de conteúdo obsoleto.",
        "Entregas por etapas com critérios de aceite e registro de decisões."
      ],
      "impact": [
        "8+ funcionalidades analíticas e consultivas em produção.",
        "Atendimento centralizado no Teams, com respostas apoiadas em fontes curadas."
      ],
      "metrics": [
        { "value": "8+", "label": "Funcionalidades em produção" },
        { "value": "Teams", "label": "Canal de uso" }
      ],
      "images": [
        { "src": "assets/img/cases/copilot-arquitetura.svg", "alt": "Diagrama de arquitetura executiva do agente: usuários no Teams, Copilot Studio, base de conhecimento curada, Power Automate e fontes de dados.", "caption": "Arquitetura executiva — diagrama higienizado" },
        { "src": "assets/img/cases/copilot-teams.svg", "alt": "Conversa anonimizada com o agente no Microsoft Teams mostrando pergunta, resposta e fontes citadas.", "caption": "Agente no Teams — print higienizado" },
        { "src": "assets/img/cases/copilot-etapas.svg", "alt": "Linha do tempo com as etapas entregues do agente, da descoberta à operação assistida.", "caption": "Etapas entregues" }
      ],
      "links": []
    },
    {
      "id": "portal-ai-engineering",
      "category": "ia-agentes",
      "title": "Portal interno de AI Engineering",
      "subtitle": "Ponto único de padrões, guias e decisões para quem constrói agentes e soluções de IA na empresa.",
      "status": "Em produção",
      "year": "2025",
      "featured": false,
      "tags": ["Governança de IA", "Engenharia de Conhecimento"],
      "summary": "Portal que reúne padrões, guias de construção de agentes e registros de decisão para escalar IA com consistência.",
      "challenge": "Iniciativas de IA nascendo isoladas, com padrões diferentes de prompt, fontes de conhecimento e critérios de qualidade.",
      "architecture": [
        "Estrutura de navegação baseada em taxonomia (arquitetura da informação).",
        "Guias de construção de agentes, modelos de documentação e checklists de publicação.",
        "Integração com o processo de registro de decisões (ADRs)."
      ],
      "governance": "Conteúdo com responsável, data de revisão e status de maturidade; mudanças relevantes passam por registro de decisão.",
      "impact": "Referência única para novos projetos de IA, reduzindo retrabalho e divergência de padrões.",
      "metrics": [],
      "images": [],
      "links": []
    },
    {
      "id": "ecossistema-power-platform",
      "category": "power-platform",
      "title": "Ecossistema Power Platform governado",
      "subtitle": "Portfólio corporativo de Power Apps e Power Automate sob governança técnica, com métricas de uso e confiabilidade.",
      "status": "Em produção",
      "year": "2025",
      "featured": true,
      "tags": ["Power Apps", "Power Automate", "Dataverse", "Governança"],
      "summary": "24+ apps ativos, 166 fluxos governados e 48.4k+ execuções com sucesso, sustentados por padrões técnicos e ADRs.",
      "challenge": "Crescimento orgânico de apps e fluxos sem padrão comum, dificultando suporte, auditoria e evolução.",
      "architecture": [
        "Catálogo de apps e fluxos com responsáveis, ambiente e criticidade.",
        "Padrões de nomenclatura, componentes reutilizáveis e conexões de serviço.",
        "Painel de métricas de uso de Power Apps e de execução de Power Automate."
      ],
      "governance": [
        "Registros de Decisão de Arquitetura (ADRs) para escolhas estruturais.",
        "Framework de desenvolvimento com checklist de qualidade antes de produção.",
        "Políticas de DLP e segregação de ambientes."
      ],
      "impact": [
        "24+ apps ativos em uso corporativo.",
        "166 fluxos sob governança técnica.",
        "48.4k+ execuções com sucesso."
      ],
      "metrics": [
        { "value": "24+", "label": "Apps ativos" },
        { "value": "166", "label": "Fluxos governados" },
        { "value": "48.4k+", "label": "Execuções com sucesso" }
      ],
      "images": [
        { "src": "assets/img/cases/power-platform-metricas.svg", "alt": "Painel com indicadores de apps ativos, fluxos governados e execuções com sucesso.", "caption": "Métricas de uso — valores agregados" }
      ],
      "links": []
    },
    {
      "id": "esteira-azure-devops",
      "category": "power-platform",
      "title": "Esteira ágil no Azure DevOps",
      "subtitle": "Do backlog à produção: quadros, critérios de aceite e ALM para soluções Power Platform.",
      "status": "Em produção",
      "year": "2025",
      "featured": false,
      "tags": ["Azure DevOps", "ALM", "Ágil"],
      "summary": "Fluxo de trabalho ágil no Azure DevOps conectando backlog, desenvolvimento, homologação e publicação de soluções.",
      "challenge": "Demandas chegando por canais diversos, sem priorização visível nem rastreabilidade até a entrega.",
      "architecture": [
        "Backlog estruturado em épicos, features e itens com critérios de aceite.",
        "Quadros por time com políticas de WIP e definição de pronto.",
        "Esteira de ALM: desenvolvimento → homologação → produção para soluções gerenciadas."
      ],
      "governance": "Revisão técnica e validação de negócio como portas obrigatórias antes da publicação.",
      "impact": "Visibilidade ponta a ponta das entregas e histórico rastreável de decisões e mudanças.",
      "metrics": [],
      "images": [
        { "src": "assets/img/cases/devops-esteira.svg", "alt": "Esteira em quatro estágios: backlog, desenvolvimento, homologação e produção, com portas de qualidade.", "caption": "Esteira ágil e ALM" }
      ],
      "links": []
    },
    {
      "id": "experimento-cnn-classificacao",
      "category": "ml-dl",
      "title": "Classificação de imagens com redes convolucionais",
      "subtitle": "Experimento acadêmico da pós-graduação em IA (UTFPR) comparando arquiteturas e técnicas de regularização.",
      "status": "Experimento",
      "year": "2024",
      "featured": false,
      "tags": ["Deep Learning", "CNN", "Python"],
      "summary": "Exemplo de estrutura para experimentos de P&D: substitua pelo seu experimento real e aponte os links do Colab e do GitHub.",
      "challenge": "Descreva a pergunta de pesquisa e o conjunto de dados utilizado.",
      "architecture": [
        "Pipeline de dados e pré-processamento.",
        "Arquiteturas comparadas e hiperparâmetros principais.",
        "Protocolo de validação."
      ],
      "governance": "Reprodutibilidade: seeds fixas, versões de bibliotecas e notebook executável no Colab.",
      "impact": "Resultados e aprendizados (acurácia, F1, matriz de confusão) — preencha com os números reais do experimento.",
      "metrics": [],
      "images": [
        { "src": "assets/img/cases/ml-curvas.svg", "alt": "Gráfico ilustrativo de curvas de treino e validação ao longo das épocas.", "caption": "Curvas de treino e validação (ilustrativo)" }
      ],
      "links": [
        { "type": "colab", "label": "Notebook no Google Colab", "url": "https://colab.research.google.com/" },
        { "type": "github", "label": "Código no GitHub", "url": "https://github.com/" }
      ]
    },
    {
      "id": "experimento-ml-supervisionado",
      "category": "ml-dl",
      "title": "Benchmark de modelos supervisionados",
      "subtitle": "Experimento acadêmico comparando algoritmos clássicos de Machine Learning em um mesmo problema.",
      "status": "Experimento",
      "year": "2024",
      "featured": false,
      "tags": ["Machine Learning", "scikit-learn", "Python"],
      "summary": "Exemplo de case sem imagens: substitua pelo experimento real e adicione gráficos pelo modo de edição.",
      "challenge": "Descreva o problema, o conjunto de dados e a métrica de sucesso escolhida.",
      "architecture": "Modelos comparados, engenharia de atributos e validação cruzada.",
      "governance": "Notebook versionado e documentação das decisões de modelagem.",
      "impact": "Modelo vencedor, métricas obtidas e limitações identificadas.",
      "metrics": [],
      "images": [],
      "links": [
        { "type": "colab", "label": "Notebook no Google Colab", "url": "https://colab.research.google.com/" }
      ]
    },
    {
      "id": "soh-engenharia-conhecimento",
      "category": "projetos-pessoais",
      "title": "SOH — Engenharia de Conhecimento",
      "subtitle": "Iniciativa autoral que une taxonomia, arquitetura da informação e IA para organizar conhecimento consultável por agentes.",
      "status": "Em andamento",
      "year": "2025",
      "featured": true,
      "tags": ["Taxonomia", "Arquitetura da Informação", "RAG"],
      "summary": "Modelo autoral de organização do conhecimento — da taxonomia aos metadados — pensado para alimentar agentes e RAG com qualidade.",
      "challenge": "Bases de conhecimento sem estrutura levam agentes a respostas imprecisas, mesmo com bons modelos de linguagem.",
      "architecture": [
        "Taxonomia em níveis com vocabulário controlado.",
        "Esquema de metadados por documento (assunto, público, validade, responsável).",
        "Estratégia de segmentação de conteúdo orientada à recuperação (RAG)."
      ],
      "governance": "Princípios da Ciência da Informação aplicados: autoridade, controle de vocabulário e ciclo de vida do conteúdo.",
      "impact": "Framework reutilizável para projetos de agentes corporativos e pessoais.",
      "metrics": [],
      "images": [
        { "src": "assets/img/cases/soh-taxonomia.svg", "alt": "Diagrama de taxonomia em árvore conectada a metadados e a um índice para recuperação.", "caption": "Da taxonomia ao índice de recuperação" }
      ],
      "links": []
    }
  ],

  "settings": {
    "showAdminButton": true,
    "ndaTitle": "Compliance & Confidencialidade",
    "ndaNotice": "Os estudos de caso respeitam acordos de confidencialidade (NDA) e políticas de propriedade intelectual. Nenhum código-fonte proprietário ou dado sensível é exibido: diagramas e prints foram higienizados e anonimizados, e as métricas são apresentadas em nível agregado."
  }
};
