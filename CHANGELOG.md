# Changelog

Histórico cronológico das versões do portfólio. Formato baseado em
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento
[SemVer](https://semver.org/lang/pt-BR/) adaptado a um site de conteúdo:

| Parte | Quando sobe | Exemplos |
|---|---|---|
| **MAIOR** (`2.0.0`) | Mudança que quebra o esquema de `data/projects.js` ou a estrutura do site | Renomear campos do case, trocar o roteamento, nova arquitetura |
| **MENOR** (`1.1.0`) | Conteúdo ou funcionalidade nova, compatível | Novo case, novos prints anonimizados, nova aba, novo componente |
| **CORREÇÃO** (`1.0.1`) | Ajustes sem conteúdo novo | Correção de texto, troca de imagem, ajuste de CSS, bug |

Categorias de cada entrada: **Adicionado**, **Alterado**, **Corrigido**, **Removido**, **Segurança**.
Decisões técnicas por trás das mudanças ficam em [`docs/adr/`](docs/adr/README.md).

---

## [Não lançado]

### Adicionado
- `CHANGELOG.md` com convenção de versionamento.
- `docs/adr/`: registro das decisões técnicas e de design (ADR-0001 a ADR-0009) e modelo para novas decisões.

<!--
Como registrar a próxima versão:
1. Mova os itens de "Não lançado" para um novo título "## [x.y.z] - AAAA-MM-DD — Resumo".
2. Escolha x.y.z pela tabela acima.
3. Crie a tag no Git:  git tag -a vx.y.z -m "vx.y.z — Resumo"  &&  git push origin vx.y.z

Exemplo planejado (ainda não lançado):
## [1.1.0] - AAAA-MM-DD — Prints anonimizados do Agente Copilot e ajustes de texto
### Adicionado
- Prints higienizados do agente no Teams e diagrama de arquitetura real (substituindo as ilustrações).
### Alterado
- Revisão dos textos do case "Agente Copilot analítico-consultivo".
-->

---

## [1.0.0] - 2026-11-30 — Lançamento inicial

Primeira versão pública do site de portfólio executivo.

### Adicionado
- **Estrutura de navegação** em abas sem recarregar a página (roteamento por hash `#/categoria/case`):
  Visão Geral & Métricas, IA • Agentes & Copilot Studio, Power Platform & Azure DevOps,
  IA • Machine Learning & Deep Learning (P&D) e Projetos Pessoais (SOH & Engenharia de Conhecimento).
- **Visão Geral** com banner executivo, credenciais (PL-900 e trilha AI-103, AB-100, AI-500),
  formação (USP e UTFPR), pilares do diferencial e métricas reais de impacto:
  8+ funcionalidades no Agente Copilot, 24+ apps ativos, 166 fluxos governados e 48.4k+ execuções com sucesso.
- **Estudos de Caso Executivos** no formato Desafio → Arquitetura → Governança → Impacto,
  com métricas, tecnologias, links (GitHub, Colab, Docs) e galeria por case.
- **7 cases iniciais**, sendo 2 de ML/DL como modelo para preenchimento.
- **Filtros por tecnologia** dentro de cada aba, gerados a partir das tags dos cases.
- **Lightbox** com carrossel, contador, miniaturas, zoom em alta resolução com arrastar,
  navegação por teclado (← → Z Esc) e gesto de deslizar no celular.
- **Modo de Edição** (Ctrl+Shift+E, `?admin=1` ou botão no rodapé): criar, editar, duplicar,
  reordenar e excluir cases; upload de imagens com pré-visualização; rascunho no `localStorage`;
  exportação de `projects.js` / `data.json` e importação de arquivos.
- **Conteúdo separado do layout** em `data/projects.js`, com esquema documentado.
- **Design System** dark corporativo (Slate/Navy, Inter): `tokens.css`, `base.css`, `components.css`.
- **Aviso de Compliance/NDA** no rodapé.
- **7 diagramas ilustrativos** em SVG (`assets/img/cases/`), a serem substituídos por prints reais higienizados.
- `README.md` com arquitetura de pastas e guia de atualização.

### Segurança
- Todo conteúdo inserido via `textContent` (sem `innerHTML` com dados) e lista de URLs permitidas
  (`https:`, `http:`, `mailto:`, caminhos relativos).

[Não lançado]: https://github.com/Jeff-Mazur/portfolio-site/compare/a0601f26dcf8103fe2bdcccdb0cdb90788e0aaf9...main
[1.0.0]: https://github.com/Jeff-Mazur/portfolio-site/commit/a0601f26dcf8103fe2bdcccdb0cdb90788e0aaf9
