# Auditoría editorial MEO — 14/12/2026

Base: `camilolealdev/MEO`, `main@bedec42`, 120 frameworks antes del cambio. Resultado editorial integrado: 125 frameworks en seis rutas. PR #1 y #2 fusionados a main el 17/12/2026 (Bogotá), commit [3212f5b](https://github.com/camilolealdev/MEO/commit/3212f5bff6b018e252d72827686ec7a2099eb7d5).

## Brechas y correcciones

- P0: portada con reclamos no sustentados (+250% de ROI, 981+ páginas y 'el más completo del mundo'); retirar o sustituir por cifras verificables.
- P1: #119 necesita recoger el lanzamiento de métricas de clics, CTR, query groups y property groups de Search Console del 01/12/2026, y el API `scope=generativeAi` publicado 09/12/2026.
- P1: #118 debe distinguir feeds de producto de UCP, ACP y MCP, sin presentar protocolos como requisitos universales.
- P1: #77 MMM no sustituye experimento causal: nuevo #122.
- P1: atribución y crecimiento no garantizan margen: nuevo #123.
- P1: los agentes operativos requieren permisos y evaluaciones: nuevo #124.
- P2: búsqueda social (#121) y retail media LATAM (#125).

## Nuevos frameworks

| # | Título | Dimensión |
| --- | --- | --- |
| 121 | Social Search Optimization | Descubrimiento y búsqueda audiovisual |
| 122 | Causal Incrementality & Geo Experiments | Experimentos y lift |
| 123 | Profit & Lifetime Value Optimization | Margen, LTV y valor |
| 124 | Agentic Marketing Governance & Evaluation | Seguridad operativa y evals |
| 125 | Retail Media Network Optimization | Marketplace, SKUs y rentabilidad |

## Norma editorial MEO

Cada ficha debe incluir decisión, pasos, KPI con denominador, ejemplo contextual, límites, evaluación y fuentes primarias. Evitar cifras de ROI sin método, afirmar que una impresión equivale a visita, o confundir correlación con causalidad. Las APIs, los protocolos y las reglas por jurisdicción se revisan antes de implementar.

## QA de integración

El workflow [post-push a main](https://github.com/camilolealdev/MEO/actions/runs/50200082565) aprobó instalación (npm ci --legacy-peer-deps), lint, typecheck, 42 tests en 9 suites, 125 MDX compilados sin errores y build. Los tests verifican estructura, unicidad de slug/número y referencias de las rutas. No verifican la exactitud de cada afirmación, disponibilidad de enlaces ni pertinencia de las fuentes. La auditoría editorial completa, revisión de enlaces y actualización por framework siguen pendientes; las referencias que se enumeran abajo corresponden a la auditoría original y no se revalidaron en la actualización documental del 18/12/2026. No se ejecutaron Docker, pagos sandbox ni migraciones. Coordinar con la rama técnica ci/postgres-integration-20261125.

## Referencias de la auditoría original

- https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
- https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- https://developers.google.com/meridian/geox/implementation-of-geo-testing
- https://support.google.com/google-ads/answer/14791574
- https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- https://www.nist.gov/itl/ai-risk-management-framework
- https://ads.mercadolibre.com.co/l/soluciones
