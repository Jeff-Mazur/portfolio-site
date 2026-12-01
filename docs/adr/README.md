# Registro de Decisões de Arquitetura (ADR)

Cada arquivo desta pasta registra **uma** decisão técnica ou de design do site: o contexto,
o que foi decidido, as alternativas descartadas e as consequências. O objetivo é que qualquer
pessoa (ou eu mesmo daqui a um ano) entenda *por que* o site é como é antes de mudá-lo.

## Índice

| Nº | Decisão | Status | Data |
|---|---|---|---|
| [0001](0001-site-estatico-sem-build.md) | Site estático, sem framework e sem etapa de build | Aceita | 2026-11-30 |
| [0002](0002-conteudo-em-json-estatico.md) | Conteúdo em JSON estático (`data/projects.js`) separado do layout | Aceita | 2026-11-30 |
| [0003](0003-estudos-de-caso-executivos-nda.md) | Estudos de Caso Executivos como formato padrão sob NDA | Aceita | 2026-11-30 |
| [0004](0004-padrao-anonimizacao-imagens.md) | Padrão de anonimização (higienização) de imagens | Aceita | 2026-11-30 |
| [0005](0005-modo-edicao-client-side.md) | Modo de Edição no navegador com rascunho local e exportação | Aceita | 2026-11-30 |
| [0006](0006-roteamento-por-hash.md) | Navegação por abas com roteamento por hash | Aceita | 2026-11-30 |
| [0007](0007-design-tokens-dark-mode.md) | Design tokens e Dark Mode corporativo único | Aceita | 2026-11-30 |
| [0008](0008-renderizacao-segura.md) | Renderização segura do conteúdo (anti-XSS) | Aceita | 2026-11-30 |
| [0009](0009-formatos-imagem-lightbox.md) | Formatos de imagem e Lightbox com zoom | Aceita | 2026-11-30 |

## Como registrar uma nova decisão

1. Copie [`0000-modelo.md`](0000-modelo.md) para `NNNN-titulo-curto.md` (próximo número livre).
2. Preencha as seções. Seja breve: uma decisão por arquivo.
3. Adicione a linha no índice acima e cite o ADR na entrada correspondente do [`CHANGELOG.md`](../../CHANGELOG.md).
4. Decisões não são apagadas: se mudar de ideia, crie um novo ADR e marque o antigo como
   **Substituída por ADR-NNNN**.

**Status possíveis:** Proposta · Aceita · Substituída por ADR-NNNN · Descontinuada.
