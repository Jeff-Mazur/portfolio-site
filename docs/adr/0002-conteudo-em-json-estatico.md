# ADR-0002: Conteúdo em JSON estático (`data/projects.js`) separado do layout

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0001, ADR-0005, ADR-0008, v1.0.0

## Contexto

Adicionar um print, diagrama ou link não pode exigir edição de HTML, com risco de quebrar o layout.
O conteúdo precisa ser legível, versionável no Git e editável tanto à mão quanto pelo Modo de Edição.

## Decisão

- Todo o conteúdo (perfil, métricas, categorias, cases, aviso de NDA) vive em **um único objeto
  JSON** atribuído a `window.PORTFOLIO_DATA` no arquivo `data/projects.js`.
- O arquivo usa sintaxe **JSON estrita** (chaves e textos entre aspas duplas, sem funções), para ser
  convertível 1:1 em `data.json` e importável com `JSON.parse` sem executar código.
- `render.js` gera todo o HTML a partir desse objeto; `store.js` normaliza o esquema (campos ausentes,
  ids duplicados, categorias inválidas) antes de renderizar.
- O esquema é documentado no cabeçalho do próprio arquivo e no `README.md`.

## Alternativas consideradas

- **`data.json` carregado via `fetch()`** — formato mais "puro", mas navegadores bloqueiam `fetch`
  de arquivos locais (`file://`), impedindo abrir o site sem servidor. Mantido apenas como formato
  de **exportação** para integrações futuras.
- **Conteúdo direto no HTML** — exatamente o que se queria evitar: cada novo case exigiria editar
  marcação e repetir estrutura.
- **CMS headless (Contentful, Sanity)** — conta externa, login e dependência de serviço para poucas
  atualizações por ano.

## Consequências

- **Positivas:** um arquivo para revisar em pull requests; layout protegido; migração futura para
  API/CMS trivial (o JSON já existe).
- **Negativas:** um erro de sintaxe no arquivo impede o site de carregar. Mitigação: preferir o Modo
  de Edição, que sempre exporta JSON válido.
- **Quando revisitar:** se houver necessidade de conteúdo editado por várias pessoas ao mesmo tempo.
