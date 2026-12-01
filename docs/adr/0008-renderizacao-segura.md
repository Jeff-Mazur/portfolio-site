# ADR-0008: Renderização segura do conteúdo (anti-XSS)

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0002, ADR-0005

## Contexto

O conteúdo pode vir de três origens: o arquivo publicado, o rascunho local e arquivos importados no
Modo de Edição. Um texto ou link malicioso (ex.: `<script>` num título, `javascript:` num link) não
pode ser executado na página.

## Decisão

- Todo o HTML é criado pelo construtor `JM.h()` (`assets/js/core.js`), que insere textos via
  `textContent` e atributos via `setAttribute`. **Nunca** se usa `innerHTML` com dados de conteúdo;
  ele é usado apenas para o conjunto fechado de ícones SVG do próprio código.
- URLs passam por `JM.safeUrl()`: permitidos apenas `https:`, `http:`, `mailto:` e caminhos relativos;
  `data:image/...` só para pré-visualização de imagens do rascunho. Qualquer outro esquema
  (`javascript:`, `vbscript:`, `file:`) é descartado.
- Links externos abrem com `target="_blank" rel="noopener noreferrer"`.
- Importação usa `JSON.parse` sobre o objeto extraído do arquivo: código nunca é executado.
- O Modo de Edição valida links antes de salvar e marca o campo inválido.

## Alternativas consideradas

- **Templates com `innerHTML` + função de escape** — funciona, mas basta esquecer um escape para abrir
  uma brecha. Construir o DOM por elementos elimina a classe inteira de erro.
- **Biblioteca de sanitização (DOMPurify)** — dependência externa desnecessária, já que não aceitamos
  HTML rico no conteúdo.

## Consequências

- **Positivas:** conteúdo importado ou digitado não executa código; testado com `<script>` no título
  e `javascript:` em link na v1.0.0.
- **Negativas:** não é possível usar formatação HTML (negrito, links) dentro dos textos dos cases.
  Listas são obtidas com arrays (uma linha por item).
- **Quando revisitar:** se for preciso texto rico, adotar um subconjunto de Markdown com renderizador
  que gere elementos, não HTML bruto.
