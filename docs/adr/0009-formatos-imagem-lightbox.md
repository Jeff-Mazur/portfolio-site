# ADR-0009: Formatos de imagem e Lightbox com zoom

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0004, ADR-0005

## Contexto

Recrutadores precisam ler detalhes de diagramas de arquitetura e prints, inclusive no celular.
Miniaturas pequenas não bastam, e imagens quebradas ou de tamanhos variados não podem desalinhar o layout.

## Decisão

- **Diagramas em SVG** (nítidos em qualquer zoom, leves, editáveis); **prints em PNG ou WebP** com
  pelo menos 1600px de largura. Proporção recomendada 16:10.
- Arquivos em `assets/img/cases/`, nomeados `<id-do-case>-<descricao>.<ext>`.
- Miniaturas com proporção fixa (16:10 na galeria, 16:9 no card) e `object-fit: cover`;
  `loading="lazy"` em todas, exceto quando necessário.
- Imagem que falha ao carregar vira o estado **"Imagem não encontrada"** sem alterar a grade.
- **Lightbox próprio** (`assets/js/lightbox.js`): carrossel com todas as imagens do case, contador,
  miniaturas, zoom em alta resolução (tamanho natural ou 2× o encaixe, o que for maior) com arrastar
  para mover, teclado (← → Z Esc Home End), deslizar no toque, foco preso no modal e devolvido ao
  fechar, botão para abrir o original em nova aba.

## Alternativas consideradas

- **Biblioteca de lightbox (PhotoSwipe, GLightbox)** — boas, mas adicionam dependência externa e CSS
  próprio que precisaria ser adaptado aos tokens (ADR-0001, ADR-0007).
- **Abrir a imagem em nova aba** — perde o contexto do case e a navegação entre imagens.
- **JPEG para diagramas** — artefatos de compressão em texto e linhas finas.

## Consequências

- **Positivas:** leitura de detalhes em qualquer tela; layout estável; nenhuma dependência.
- **Negativas:** zoom de gesto de pinça é o nativo do navegador; o Lightbox não implementa
  pinch-zoom próprio.
- **Quando revisitar:** se houver muitos prints grandes, gerar versões reduzidas para miniaturas
  (ex.: `arquivo.thumb.webp`) para acelerar o carregamento.
