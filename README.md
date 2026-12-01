# Portfólio — Jefferson Mazur de Oliveira

Site estático de portfólio executivo (Dark Mode corporativo) com **Estudos de Caso** no formato
Desafio → Arquitetura → Governança → Impacto, **Lightbox** com carrossel e zoom, e um
**Modo de Edição** visual que exporta o conteúdo sem tocar em HTML ou CSS.

Sem build, sem dependências, sem framework: abra `index.html` e funciona.

---

## 1. Arquitetura de pastas

```
portfolio/
├── index.html                  # Casca estática (header, <main>, footer). Não contém conteúdo.
├── README.md
├── data/
│   └── projects.js             # ★ ÚNICO arquivo de conteúdo: perfil, métricas, categorias, cases
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Design tokens (cores, tipografia, espaços, raios, sombras)
│   │   ├── base.css            # Reset, tipografia, layout (header, hero, seções, rodapé)
│   │   └── components.css      # Componentes do Design System (BEM leve, sem dependências)
│   ├── js/
│   │   ├── core.js             # JM.h() (DOM seguro), ícones, safeUrl, toast, foco
│   │   ├── store.js            # Lê/normaliza dados, rascunho no localStorage, exportação
│   │   ├── render.js           # Gera abas, Visão Geral, cases, galeria e rodapé
│   │   ├── lightbox.js         # Modal de zoom com carrossel, teclado, toque e arrastar
│   │   ├── admin.js            # Modo de Edição (drawer) com upload e exportação
│   │   └── app.js              # Inicialização + roteamento por hash
│   └── img/
│       ├── favicon.svg
│       └── cases/              # Diagramas e prints higienizados (SVG, PNG, WebP…)
```

**Fluxo de dados:** `data/projects.js` → `store.js` (normaliza + aplica rascunho local) →
`render.js` (HTML) → `lightbox.js` / `admin.js` (interação). Os módulos se comunicam pelo
namespace `window.JM`; nenhum arquivo de layout contém texto de case.

**Por que `projects.js` e não `data.json`?** Navegadores bloqueiam `fetch()` de arquivos locais
(`file://`). Um `.js` com `window.PORTFOLIO_DATA = {…}` funciona tanto abrindo o arquivo direto
quanto hospedado. O Modo de Edição também exporta `data.json` para quem migrar para um CMS/API.

---

## 2. Como rodar

Abra `index.html` no navegador (duplo clique) **ou** sirva a pasta:

```powershell
python -m http.server 5510 --directory portfolio
```

Depois acesse http://localhost:5510.

**Publicação:** qualquer hospedagem estática (GitHub Pages, Azure Static Web Apps, Netlify).
No GitHub Pages, publique a pasta `portfolio/` (ou mova o conteúdo dela para a raiz).

---

## 3. Atualizar conteúdo

### Opção A — Modo de Edição (sem código)

1. Abra o site e pressione **Ctrl+Shift+E** (⌘+Shift+E no Mac), acesse `index.html?admin=1`
   ou clique em **Editar** no rodapé.
2. **Novo case** / **Editar**: preencha título, categoria, as quatro etapas (uma linha por item
   vira lista), métricas, links (GitHub, Colab, Docs…) e **arraste os prints** para a área de upload.
3. **Salvar case** grava um rascunho no `localStorage` e o site se atualiza na hora
   (só no seu navegador; um aviso no topo indica o rascunho ativo).
4. **Exportar projects.js** → substitua `data/projects.js` pelo arquivo baixado.
5. Copie as imagens novas para `assets/img/cases/` **com o nome indicado** em cada imagem
   (o admin lista os arquivos pendentes após exportar).

> "Incorporar imagens (base64)" coloca as imagens dentro do arquivo exportado — útil para testes,
> mas deixa o arquivo pesado. Para produção, prefira copiar os arquivos.

Outras ações: duplicar, reordenar (↑ ↓), excluir, **Importar arquivo** (`projects.js` ou `data.json`)
e **Descartar rascunho**.

### Opção B — Editar `data/projects.js`

Copie um objeto de `projects` e altere os campos. Esquema:

| Campo | Tipo | Observação |
|---|---|---|
| `id` | string | Único; vira a URL `#/categoria/id` |
| `category` | string | `ia-agentes`, `power-platform`, `ml-dl`, `projetos-pessoais` |
| `title`, `subtitle`, `summary` | string | `summary` aparece no card de destaque |
| `status`, `year` | string | Ex.: "Em produção", "2025" |
| `featured` | boolean | Mostra nos destaques da Visão Geral |
| `tags` | string[] | Geram os filtros da aba |
| `challenge`, `architecture`, `governance`, `impact` | string \| string[] | Array vira lista |
| `metrics` | `{value, label}[]` | Somente números reais |
| `images` | `{src, alt, caption}[]` | Caminho relativo ou URL https |
| `links` | `{type, label, url}[]` | `type`: github, colab, docs, slides, video, external |

Para criar uma **nova categoria/aba**, adicione um objeto em `categories`
(`id`, `label`, `short`, `tone`: accent | teal | amber | neutral, `description`).
Métricas da Visão Geral ficam em `metrics`; o texto de NDA em `settings.ndaNotice`;
`settings.showAdminButton: false` esconde o botão "Editar" do rodapé (o atalho continua ativo).

---

## 4. Lightbox

Clique em qualquer miniatura ou na capa de um card. **← →** navegam, **Z** ou clique alterna o
zoom em alta resolução (arraste para mover), **Esc** fecha, deslizar troca de imagem no celular.
Diagramas em **SVG** ficam nítidos em qualquer zoom; para prints use PNG/WebP com ≥ 1600px.

---

## 5. Segurança e NDA

- Todo conteúdo é inserido via `textContent` (sem `innerHTML` com dados) → sem XSS, mesmo com
  arquivos importados.
- Links aceitam apenas `https://`, `http://`, `mailto:` e caminhos relativos.
- O Modo de Edição roda só no navegador de quem edita; nada é enviado a servidores.
- Os diagramas em `assets/img/cases/` são **ilustrações de exemplo**: substitua pelos seus prints
  higienizados (sem nomes de pessoas, tenants, URLs internas ou valores financeiros).

---

## 6. Histórico e decisões

- [`CHANGELOG.md`](CHANGELOG.md): versões do site (SemVer adaptado: MAIOR = quebra o esquema,
  MENOR = conteúdo ou funcionalidade nova, CORREÇÃO = ajustes).
- [`docs/GUIA-ATUALIZACAO.md`](docs/GUIA-ATUALIZACAO.md): nomenclatura de imagens, regras de
  anonimização (NDA), versionamento e padrão de mensagens de commit.
- [`docs/adr/`](docs/adr/README.md): Registros de Decisão de Arquitetura (por que JSON estático,
  padrão de anonimização de imagens, Modo de Edição, segurança etc.).

---

## 7. Design System

Cores, tipografia, componentes e regras de uso estão documentados no Design System
"Portfólio Jefferson Mazur — Design System". `assets/css/components.css` é o mesmo arquivo publicado
como `components/bundle.css` lá: mantenha os dois sincronizados ao criar novos componentes.
