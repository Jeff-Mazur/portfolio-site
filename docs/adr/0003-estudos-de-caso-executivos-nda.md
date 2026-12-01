# ADR-0003: Estudos de Caso Executivos como formato padrão sob NDA

- **Status:** Aceita
- **Data:** 2026-11-30
- **Relacionados:** ADR-0004, v1.0.0

## Contexto

O trabalho principal é feito em ambiente corporativo sob acordo de confidencialidade. Não é possível
publicar código-fonte proprietário, nomes de clientes, dados internos ou telas reais. Mesmo assim,
recrutadores e gestores precisam avaliar profundidade técnica e impacto de negócio em poucos minutos.

## Decisão

- Todo projeto é apresentado como **Estudo de Caso Executivo** em quatro etapas fixas:
  **01 Desafio → 02 Arquitetura → 03 Governança → 04 Impacto/Métricas**.
- A evidência vem de **diagramas e prints higienizados** (ADR-0004) e de **métricas agregadas reais**
  (ex.: 24+ apps, 166 fluxos, 48.4k+ execuções). Nenhuma métrica é estimada ou inventada.
- Um **aviso discreto de Compliance/NDA** aparece uma única vez, no rodapé de todas as abas
  (texto em `settings.ndaNotice`).
- Experimentos acadêmicos e projetos pessoais, sem restrição de NDA, podem linkar código
  (GitHub, Google Colab) no mesmo formato.

## Alternativas consideradas

- **Repositórios de código como portfólio** — inviável para o trabalho corporativo (NDA).
- **Lista de projetos com descrição livre** — cada case ficaria com uma estrutura diferente,
  dificultando a leitura comparativa e escondendo governança e impacto.
- **Aviso de NDA em cada case** — repetitivo e ruidoso; o rodapé atende ao requisito com elegância.

## Consequências

- **Positivas:** leitura rápida e comparável; evidencia governança (diferencial do perfil); seguro
  para compliance.
- **Negativas:** exige disciplina para higienizar cada artefato e revisar textos antes de publicar.
- **Regra prática:** se um detalhe permitir identificar a empresa, um cliente, uma pessoa ou um
  sistema interno, ele não entra no case.
