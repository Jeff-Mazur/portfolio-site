# ADR-0001: Site estático, sem framework e sem etapa de build

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0002, ADR-0005, v1.0.0

## Contexto

O portfólio é mantido por uma pessoa, com atualizações esporádicas (novos cases, prints, links).
Precisa abrir direto no navegador, ser hospedado de graça (GitHub Pages ou similar) e continuar
funcionando daqui a anos sem atualizar dependências. Recrutadores acessam em desktop e celular.

## Decisão

- HTML, CSS e JavaScript puros (ES5/ES2015 sem módulos), sem npm, bundler ou framework.
- Scripts clássicos carregados em ordem fixa no `index.html`, compartilhando o namespace `window.JM`.
- CSS em três camadas: `tokens.css` → `base.css` → `components.css`.
- Única dependência externa: fontes Inter e JetBrains Mono do Google Fonts, com fallback de sistema.

## Alternativas consideradas

- **React/Next.js ou Astro** — melhor DX e componentização, mas exige Node, build e manutenção
  de dependências para um site de poucas páginas. Custo maior que o benefício.
- **ES Modules (`type="module"`)** — mais organizados, porém bloqueados pelo navegador ao abrir
  o arquivo via `file://`, o que quebraria o uso local sem servidor.
- **Gerador estático (Jekyll/Hugo)** — exige toolchain e templates próprios; o Modo de Edição
  visual (ADR-0005) ficaria mais complexo.

## Consequências

- **Positivas:** zero instalação; abre com duplo clique; hospedagem estática trivial; nada a atualizar.
- **Negativas:** sem tipagem nem testes automatizados; componentes são funções JS e classes CSS
  (BEM leve), não componentes de framework.
- **Quando revisitar:** se o site precisar de múltiplos idiomas, blog, CMS com login ou mais de
  ~50 cases, avaliar um gerador estático.
