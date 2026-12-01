# Changelog

Histórico cronológico das versões do portfólio. Formato baseado em
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [SemVer](https://semver.org/lang/pt-BR/).
Regras de versão, nomes de imagens e mensagens de commit: [`docs/GUIA-ATUALIZACAO.md`](docs/GUIA-ATUALIZACAO.md).
Decisões técnicas: [`docs/adr/`](docs/adr/README.md).

| Parte | Quando sobe | Exemplos |
|---|---|---|
| **MAIOR** (`2.0.0`) | Quebra o esquema de `data/projects.js` ou a estrutura do site | Renomear campos do case, trocar o roteamento |
| **MENOR** (`1.1.0`) | Conteúdo ou funcionalidade nova, compatível | Novo case, novos prints anonimizados, nova aba, novo componente |
| **CORREÇÃO** (`1.0.1`) | Ajuste sem conteúdo novo | Correção de texto, troca de uma imagem, ajuste de CSS, bug |

---

## [Não lançado]

_Nada pendente._

---

## [1.0.0] - 2026-11-30 — Lançamento inicial

Primeira versão pública do site de portfólio executivo, com documentação do projeto.

### Adicionado

#### Estrutura inicial
- Site estático sem build nem dependências: `index.html` + `assets/css` (tokens, base, componentes)
  + `assets/js` (core, store, render, lightbox, admin, app).
- Conteúdo separado do layout em `data/projects.js` (perfil, métricas, categorias e cases), com esquema documentado.
- Design System dark corporativo (Slate/Navy, tipografia Inter), responsivo de 375px a desktop.
- Visão Geral com banner executivo, credenciais (PL-900; trilha AI-103, AB-100, AI-500), formação (USP e UTFPR),
  pilares do diferencial e métricas reais: 8+ funcionalidades no Agente Copilot, 24+ apps ativos,
  166 fluxos governados e 48.4k+ execuções com sucesso.
- Estudos de Caso Executivos (Desafio → Arquitetura → Governança → Impacto) com métricas, tecnologias,
  links (GitHub, Colab, Docs) e galeria; 7 cases iniciais, 2 de ML/DL como modelo.
- 7 diagramas ilustrativos em SVG em `assets/img/cases/`, a substituir por prints reais anonimizados.
- Aviso de Compliance/NDA no rodapé.

#### Abas setorizadas
- Navegação por abas sem recarregar a página (`#/categoria` e `#/categoria/case`), com teclado (← → Home End):
  Visão Geral & Métricas · IA • Agentes & Copilot Studio · Power Platform & Azure DevOps ·
  IA • Machine Learning & Deep Learning (P&D) · Projetos Pessoais (SOH & Engenharia de Conhecimento).
- Contador de cases por aba e filtros por tecnologia gerados a partir das tags.
- Link direto para um case, com rolagem e destaque.

#### Lightbox
- Modal de zoom com carrossel por case, contador, miniaturas e legenda.
- Zoom em alta resolução com arrastar para mover; atalhos ← → Z Esc; deslizar no celular.
- Foco preso no modal e devolvido ao fechar; botão para abrir o original.

#### Painel de gestão (Modo de Edição)
- Acesso por Ctrl/⌘+Shift+E, `?admin=1` ou botão "Editar" no rodapé.
- Criar, editar, duplicar, reordenar e excluir cases; métricas e links por case.
- Upload de imagens por arrastar e soltar, com pré-visualização e caminho sugerido em `assets/img/cases/`.
- Rascunho no `localStorage` com pré-visualização imediata e aviso de rascunho ativo.
- Exportação de `projects.js` / `data.json` (com lista de imagens a copiar) e importação de arquivos.

#### Documentação
- `README.md` com arquitetura de pastas e guia de uso.
- `CHANGELOG.md` (este arquivo).
- `docs/adr/`: registros de decisão ADR-0001 a ADR-0009 e modelo.
- `docs/GUIA-ATUALIZACAO.md`: nomenclatura de imagens, regras de anonimização (NDA) e padrão de commits.

### Segurança
- Conteúdo inserido via `textContent` (sem `innerHTML` com dados) e lista de URLs permitidas
  (`https:`, `http:`, `mailto:`, caminhos relativos); importação via `JSON.parse`, sem executar código.

[Não lançado]: https://github.com/Jeff-Mazur/portfolio-site/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Jeff-Mazur/portfolio-site/releases/tag/v1.0.0
