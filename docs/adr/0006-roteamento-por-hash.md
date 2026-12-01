# ADR-0006: Navegação por abas com roteamento por hash

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0001

## Contexto

O site tem cinco seções (Visão Geral e quatro áreas). A troca entre elas não pode recarregar a página,
mas cada seção e cada case precisam de um link próprio para compartilhar no LinkedIn ou num e-mail.
A hospedagem é estática, sem regras de reescrita de URL.

## Decisão

- Rotas por **hash**: `#/visao-geral`, `#/<categoria>` e `#/<categoria>/<id-do-case>`.
- Abas seguem o padrão WAI-ARIA de *tabs* (`role="tablist"`, `aria-selected`, setas ← → Home End).
- Um link para um case abre a aba, rola até ele e o destaca (`.case.is-highlight`).
- Filtros por tecnologia dentro da aba são estado local (não alteram a URL).
- Novas abas surgem automaticamente ao adicionar uma categoria em `data/projects.js`.

## Alternativas consideradas

- **History API (`/ia-agentes`)** — URLs mais limpas, mas exigem que o servidor devolva `index.html`
  para qualquer caminho; no GitHub Pages isso pede gambiarras (página 404 customizada).
- **Páginas HTML separadas** — duplicaria header e rodapé e quebraria a regra de conteúdo único.

## Consequências

- **Positivas:** funciona em `file://` e em qualquer hospedagem; links diretos para cases; voltar e
  avançar do navegador funcionam.
- **Negativas:** URLs com `#`; buscadores indexam a página como um todo, não cada aba.
- **Quando revisitar:** se SEO por case ficar importante, gerar páginas estáticas por case.
