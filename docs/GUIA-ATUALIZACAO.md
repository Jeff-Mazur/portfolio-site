# Guia de Atualização do Portfólio

Regras práticas para alterar textos, subir imagens e ajustar o código sem quebrar o site,
sem violar NDA e mantendo um histórico de versões limpo.
Motivação de cada regra: [`docs/adr/`](adr/README.md) (em especial ADR-0004, anonimização).

---

## 1. Fluxo de uma atualização

1. **Edite o conteúdo:** pelo Modo de Edição (Ctrl+Shift+E → "Exportar projects.js") ou direto em `data/projects.js`.
2. **Adicione as imagens** em `assets/img/cases/` com o nome padrão (seção 2), depois de passar pelo checklist de anonimização (seção 3).
3. **Teste localmente:** abra `index.html` e confira a aba, a galeria e o Lightbox (zoom em 100%).
4. **Atualize o `CHANGELOG.md`:** nova seção com a versão (seção 4).
5. **Faça o commit, a tag e o push** (seção 5).

---

## 2. Nomenclatura de imagens em `assets/`

### Estrutura de pastas

```
assets/img/
├── favicon.svg
├── cases/        # diagramas e prints dos estudos de caso
└── perfil/       # (futuro) foto, logos de certificação
```

### Padrão de nome

```
<id-do-case>-<tipo>-<descricao>[-NN].<ext>
```

| Parte | Regra | Exemplos |
|---|---|---|
| `id-do-case` | Igual ao campo `id` em `data/projects.js` | `agente-copilot-analitico` |
| `tipo` | Um destes: `arquitetura`, `print`, `painel`, `fluxo`, `roadmap`, `lamina`, `grafico`, `diagrama` | `print` |
| `descricao` | 1 a 4 palavras sobre o que a imagem mostra | `teams-resposta-fontes` |
| `NN` | Opcional, 2 dígitos, quando houver uma sequência | `01`, `02` |
| `ext` | `svg` para diagramas; `png` ou `webp` para prints; `jpg` só para fotos | `png` |

**Regras gerais**
- Somente letras minúsculas, números e hífen. Sem acentos, espaços, `_` ou maiúsculas.
- **Nunca** use no nome: empresa, cliente, pessoa, tenant, sistema interno ou data que identifique um evento.
- O nome descreve o conteúdo, não a origem: `print-teams-resposta.png`, não `print-tela-cliente-x.png`.
- Prints com pelo menos **1600px** de largura; proporção recomendada **16:10**; até ~1 MB (prefira WebP).

**Exemplos**

| ✅ Correto | ❌ Evitar |
|---|---|
| `agente-copilot-analitico-arquitetura-visao-geral.svg` | `Arquitetura Final v3.svg` |
| `agente-copilot-analitico-print-teams-resposta-01.png` | `print_teams_joao.png` |
| `ecossistema-power-platform-painel-execucoes.webp` | `dashboard-empresa-x-2025.png` |
| `esteira-azure-devops-fluxo-alm.svg` | `IMG_20251104.jpg` |

No `data/projects.js`, cada imagem precisa de `src` (o caminho), `alt` (o que ela comprova) e `caption`
(legenda, indicando "print higienizado" ou "diagrama higienizado").

---

## 3. Regras de anonimização (NDA)

**Princípio:** se um detalhe permitir identificar a empresa, um cliente, uma pessoa ou um sistema interno, ele não entra.
Na dúvida, não publique: transforme em diagrama conceitual.

### Checklist obrigatório antes de salvar a imagem

- [ ] Nomes, fotos, iniciais e avatares de pessoas → "Usuário", "Analista A" ou avatar genérico.
- [ ] E-mails, telefones, matrículas → removidos.
- [ ] Nome da empresa, logos e marcas de clientes → removidos ("Empresa", "Cliente A").
- [ ] Tenant, domínio, URLs internas, IDs de ambiente/app/fluxo → removidos ou `[ambiente]`.
- [ ] Nomes de sistemas, listas, bibliotecas e fluxos internos → genéricos ("Lista de solicitações").
- [ ] Valores financeiros, volumes de negócio e dados de clientes → `[valor]`.
- [ ] Datas que identifiquem eventos internos → mês/ano ou removidas.
- [ ] Documentos citados como fonte → `[doc-001]`.
- [ ] Barra de endereço, abas do navegador, notificações e barra de tarefas → recortadas.
- [ ] Metadados (EXIF, autor, caminho) → removidos ao salvar como PNG/WebP novo.
- [ ] Revisão final em 100% de zoom no Lightbox, procurando textos pequenos esquecidos.

### Como cobrir

- **Prefira recriar** a tela ou o diagrama com dados fictícios.
- Para cobrir num print, use **retângulos sólidos e opacos**. Nunca use desfoque, pixelização ou
  transparência: podem ser revertidos.
- **Recorte** para mostrar só o que prova o ponto.

### Textos e métricas

- Apenas métricas **agregadas e já aprovadas** para divulgação (ex.: "166 fluxos governados").
- Nenhum código-fonte proprietário, nome de cliente ou detalhe contratual nos textos dos cases.

---

## 4. Versionamento (`CHANGELOG.md`)

Toda alteração no site gera uma nova versão no `CHANGELOG.md`, seguindo SemVer:

| Mudança | Versão | Exemplo |
|---|---|---|
| Corrigir texto, trocar uma imagem existente, ajuste de CSS, correção de bug | **CORREÇÃO** `1.0.0 → 1.0.1` | Revisão de texto do case Copilot |
| Novo case, novos prints, nova aba, nova funcionalidade compatível | **MENOR** `1.0.1 → 1.1.0` | Prints anonimizados do Agente Copilot |
| Mudança que quebra o esquema de `data/projects.js` ou a estrutura do site | **MAIOR** `1.1.0 → 2.0.0` | Renomear campos dos cases |

Mudanças só de documentação (`docs/`, `README.md`) não geram versão: entram em "Não lançado" e
saem na próxima versão do site.

### Formato de uma entrada

```markdown
## [1.1.0] - AAAA-MM-DD — Resumo em uma linha

### Adicionado
- Prints anonimizados do agente no Teams (`agente-copilot-analitico-print-teams-resposta-01.png`).

### Alterado
- Revisão dos textos do case "Agente Copilot analítico-consultivo".

### Corrigido
- …
```

Categorias: **Adicionado**, **Alterado**, **Corrigido**, **Removido**, **Segurança**.
Atualize também os links de comparação no fim do arquivo (`[1.1.0]: …/releases/tag/v1.1.0`).

---

## 5. Padrão de mensagens de commit

Adotamos [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/) em português:

```
<tipo>(<escopo>): <descrição no presente, minúscula, sem ponto final>

[corpo opcional: o quê e por quê, em tópicos]

[rodapé opcional: Refs: ADR-0004 · BREAKING CHANGE: …]
```

### Tipos

| Tipo | Quando usar | Versão |
|---|---|---|
| `feat` | Funcionalidade nova no site (componente, aba, recurso do Lightbox ou do painel) | MENOR |
| `content` | Conteúdo novo: case, métricas, textos novos | MENOR |
| `assets` | Imagens novas ou substituídas | MENOR (nova) · CORREÇÃO (troca) |
| `fix` | Correção de bug, texto errado ou layout quebrado | CORREÇÃO |
| `style` | Ajuste visual em CSS sem mudar comportamento | CORREÇÃO |
| `refactor` | Reorganização de código sem mudança visível | CORREÇÃO |
| `docs` | Somente documentação (`docs/`, `README.md`, ADRs) | — |
| `chore` | Manutenção (configuração, arquivos auxiliares) | — |
| `release` | Commit que fecha a versão no `CHANGELOG.md` | — |

Mudança que quebra compatibilidade: `!` após o tipo (`feat!:`) e rodapé `BREAKING CHANGE:` → **MAIOR**.

### Escopos sugeridos

`ia-agentes`, `power-platform`, `ml-dl`, `projetos-pessoais`, `visao-geral`, `lightbox`, `admin`,
`layout`, `dados`, `design-system`.

### Exemplos

```
content(ia-agentes): adiciona etapas entregues ao case do Agente Copilot
assets(ia-agentes): adiciona prints anonimizados do agente no Teams
fix(lightbox): corrige zoom em imagens SVG no Safari
style(layout): aumenta contraste das legendas da galeria
docs(adr): registra ADR-0010 sobre miniaturas otimizadas
release: v1.1.0
```

---

## 6. Commit, tag e push

Uma versão = um commit (ou vários) + uma **tag anotada** `vX.Y.Z` no commit que fecha o `CHANGELOG.md`.

```powershell
git add -A
git commit -m "assets(ia-agentes): adiciona prints anonimizados do agente no Teams" -m "Refs: CHANGELOG v1.1.0"
git tag -a v1.1.0 -m "v1.1.0 — Prints anonimizados do Agente Copilot"
git push origin main --follow-tags
```

- Confira antes com `git status` e `git diff --staged` que nenhum arquivo sensível entrou.
- Nunca reescreva uma tag já publicada; se errar, lance uma nova versão de correção.
- Opcional: no GitHub, em **Releases → Draft a new release**, escolha a tag e cole a seção do CHANGELOG.

---

## 7. Atualizações com o assistente (Claude)

Ao pedir para alterar textos, subir imagens ou ajustar o código, o assistente:

1. Faz a alteração.
2. Atualiza o `CHANGELOG.md` com a próxima versão pela tabela da seção 4.
3. Faz o commit no padrão da seção 5 e cria a tag `vX.Y.Z`, ou entrega os comandos prontos para você rodar.
4. Deixa o `git push` para você confirmar.
