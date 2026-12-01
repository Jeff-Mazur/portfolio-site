# ADR-0007: Design tokens e Dark Mode corporativo único

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0001

## Contexto

O posicionamento é de liderança técnica em arquitetura Microsoft e IA. O visual precisa transmitir
sobriedade corporativa, alto contraste e consistência, sem que cada ajuste de CSS gere cores ou
espaçamentos soltos.

## Decisão

- **Dark Mode único** em tons de Slate/Navy (`--bg-900` #0b1120 a `--surface-600` #1a2540), um único
  acento azul (`--accent` #60a5fa) e cores de significado: `teal` = impacto, `amber` = compliance/P&D,
  `rose` = somente erro.
- **Tipografia Inter** (400–700) e JetBrains Mono para códigos e contadores.
- **Tokens como fonte única** em `assets/css/tokens.css` (cores, espaçamento em grade de 4px, raios,
  sombras). Componentes nunca usam hexadecimais soltos: sempre `var(--token)`.
- Componentes em `components.css` com nomenclatura BEM leve, espelhados no Design System publicado
  ("Portfólio Jefferson Mazur — Design System", arquivo `components/bundle.css`).
- **Acessibilidade:** texto com contraste ≥ 4.5:1 em todas as superfícies indicadas, anel de foco
  sólido de 2px, alvos de toque ≥ 40px, `prefers-reduced-motion` respeitado. Profundidade por
  escada de superfícies e bordas, sem gradientes.

## Alternativas consideradas

- **Tema claro + escuro com alternância** — dobra o trabalho de contraste e de prints (diagramas
  teriam de funcionar nos dois fundos) sem ganho para o público-alvo.
- **Framework de CSS (Tailwind, Bootstrap)** — exigiria build (Tailwind) ou traria visual genérico
  e CSS não utilizado (Bootstrap).

## Consequências

- **Positivas:** identidade consistente; mudar uma cor é mudar um token; Design System documentado
  serve de guia para novos componentes.
- **Negativas:** `components.css` e o `bundle.css` do Design System precisam ser mantidos em sincronia
  manualmente.
- **Quando revisitar:** se surgir demanda de impressão/PDF do portfólio, criar um tema claro como
  tema adicional (novo ADR).
