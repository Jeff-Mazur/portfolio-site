# ADR-0005: Modo de Edição no navegador com rascunho local e exportação

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0001, ADR-0002, ADR-0008

## Contexto

Mesmo com o conteúdo em JSON (ADR-0002), editar o arquivo à mão traz risco de erro de sintaxe e é
pouco prático para subir imagens. Ao mesmo tempo, o site é estático (ADR-0001): não há servidor,
banco de dados nem login.

## Decisão

- Um **drawer oculto de edição** (`assets/js/admin.js`), aberto por Ctrl/⌘+Shift+E, `?admin=1` ou
  pelo botão discreto "Editar" no rodapé (desativável em `settings.showAdminButton`).
- Alterações são salvas como **rascunho no `localStorage`** e re-renderizam o site na hora, apenas
  no navegador de quem edita. Um aviso no topo indica quando há rascunho ativo.
- **Publicar = exportar** `projects.js` (ou `data.json`) e substituir o arquivo no repositório.
- Imagens enviadas viram **pré-visualização em base64** só no rascunho, com um **caminho sugerido**
  (`assets/img/cases/<case>-<arquivo>`). A exportação remove o base64 e lista os arquivos a copiar;
  incorporar base64 é opcional, para testes. Fotos grandes são reduzidas apenas na pré-visualização.
- Importação aceita `projects.js` ou `data.json` e usa `JSON.parse`, nunca executa código.

## Alternativas consideradas

- **Escrever direto no repositório pela API do GitHub** — exigiria token no navegador, um risco de
  segurança desproporcional para um site pessoal.
- **CMS com login (Decap/Netlify CMS)** — dependência de serviço e configuração de autenticação.
- **Sem editor visual** — mantém o risco de quebrar o JSON e torna o upload de imagens manual.

## Consequências

- **Positivas:** edição segura sem tocar em HTML/CSS; pré-visualização imediata; nada sai do navegador.
- **Negativas:** o rascunho vive só naquele navegador (limpar dados do site o apaga); o
  `localStorage` tem ~5 MB, insuficiente para muitas imagens em base64; publicar exige um passo
  manual (substituir arquivo + copiar imagens).
- **Segurança:** visitantes também podem abrir o editor, mas ele só altera a cópia local deles e
  nunca o site publicado.
