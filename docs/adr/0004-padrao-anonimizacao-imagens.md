# ADR-0004: Padrão de anonimização (higienização) de imagens

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0003, ADR-0009

## Contexto

Prints do agente no Teams, painéis do Power Platform e quadros do Azure DevOps são a melhor evidência
do trabalho, mas contêm dados protegidos por NDA e pela LGPD (nomes, e-mails, fotos, tenants, URLs
internas, valores). Uma imagem publicada na internet pode ser copiada e indexada para sempre.

## Decisão

Toda imagem passa pelo checklist abaixo **antes** de entrar em `assets/img/cases/`.

### 1. Remover ou substituir

| Elemento | Tratamento |
|---|---|
| Nomes, fotos e iniciais de pessoas | Substituir por "Usuário", "Analista A" ou avatar genérico |
| E-mails, telefones, matrículas | Remover |
| Nome da empresa, logos, marcas de clientes | Remover; usar "Empresa", "Cliente A" |
| Tenant, domínio, URLs internas, IDs de ambiente | Remover ou substituir por `[ambiente]` |
| Nomes de sistemas, listas, bibliotecas e fluxos internos | Generalizar ("Lista de solicitações") |
| Valores financeiros, volumes de negócio, dados de clientes | Substituir por `[valor]` |
| Datas que identifiquem eventos internos | Generalizar para mês/ano ou remover |
| Conteúdo de documentos internos citados como fonte | Substituir por `[doc-001]` |

### 2. Como higienizar

- **Recriar em vez de borrar:** prefira redesenhar o diagrama (SVG) ou montar a tela com dados
  fictícios. Desfoque e pixelização podem ser revertidos; use **retângulos sólidos opacos** quando
  for preciso cobrir algo num print.
- **Recortar** para mostrar só o que comprova o ponto (a resposta do agente, não a janela inteira).
- **Remover metadados** (EXIF, autor, caminho do arquivo) ao exportar: salvar como PNG/WebP novo.
- **Métricas** somente agregadas e já aprovadas para divulgação (ex.: "166 fluxos governados").

### 3. Como publicar

- Nome de arquivo descritivo e neutro: `copilot-teams.png`, nunca `print-empresa-x-2025.png`.
- `alt` descreve o que a imagem comprova; `caption` indica "print higienizado" ou "diagrama higienizado".
- Revisão final em tela cheia (Lightbox com zoom), procurando textos pequenos esquecidos.
- Na dúvida, não publique: substitua por um diagrama conceitual.

## Alternativas consideradas

- **Publicar prints originais com borrão** — risco de reversão e de esquecer detalhes pequenos.
- **Não usar imagens** — enfraquece o portfólio; recrutadores querem ver a solução funcionando.

## Consequências

- **Positivas:** evidência visual sem violar NDA/LGPD; padrão repetível para cada novo print.
- **Negativas:** higienizar leva tempo; algumas telas não valem o esforço e viram diagramas.
- **Observação:** os SVGs da v1.0.0 em `assets/img/cases/` são ilustrações conceituais criadas do
  zero e seguem este padrão; substitua-os pelos prints reais higienizados.
