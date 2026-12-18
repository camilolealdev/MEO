# Auditoría editorial MEO — 14/12/2026

Base: `camilolealdev/MEO`, `main@bedec42`, 120 frameworks antes del cambio. Resultado editorial propuesto: 125 frameworks en seis rutas.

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

## QA antes de merge

Ejecutar `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test`, `npx tsx scripts/check-mdx.mts`, `npm run build`. Esta revisión no ejecuta Docker ni entornos sandbox de Stripe, Mercado Pago o PayPal; no modificar despliegues. Coordinar con rama técnica `ci/postgres-integration-20261125`.

## Referencias oficiales

- https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
- https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- https://developers.google.com/meridian/geox/implementation-of-geo-testing
- https://support.google.com/google-ads/answer/14791574
- https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- https://www.nist.gov/itl/ai-risk-management-framework
- https://ads.mercadolibre.com.co/l/soluciones
