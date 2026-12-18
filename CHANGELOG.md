# Changelog — MEO

El número de versión en package.json permanece en 0.1.0; las fechas siguientes documentan entregas, no versiones semánticas nuevas. Fechas: America/Bogota.

## 2026-12-18 — documentación operativa

- README alineado con la implementación de main: planes, API, módulos MEO OS, stack, variables, rutas, seguridad y pruebas.
- Changelog, guía de operación/QA y actualización de roadmap.
- Retirada de credenciales administrativas del README actual; queda pendiente rotar credenciales y revisar historial/utilidades de seed. No se cambia autenticación, datos ni código.

## 2026-12-17 — contenido + MEO OS + Sprint 0

Referencia: [3212f5b](https://github.com/camilolealdev/MEO/commit/3212f5bff6b018e252d72827686ec7a2099eb7d5). PR [#1](https://github.com/camilolealdev/MEO/pull/1) y [#2](https://github.com/camilolealdev/MEO/pull/2), ambos integrados.

### Añadido
- Frameworks #121 Social Search, #122 Causal Incrementality & Geo Experiments, #123 Profit & LTV, #124 Agentic Marketing Governance & Evaluation y #125 Retail Media Network Optimization.
- Intelligence: 10 dimensiones, 16 reglas candidatas, filtros de presupuesto/sector y prerrequisitos.
- Evidence: inventario de referencias HTTPS y vigencia declarada; afirmaciones sin verificar.
- Execution Lab: 12 calculadoras y exportación JSON.
- Workflow MEO quality gates y tests de autorización de plantillas y firma Mercado Pago.

### Cambiado
- Catálogo 120 → 125 y seis rutas; revisión de #118 y #119.
- Pricing dinámico por tier, CTA free, selección de proveedor, errores visibles y checkout Stripe con price ID resuelto/validado en servidor.
- Lecciones free y previews públicas; descarga de plantillas autorizada por tier y caché privada.
- Progreso del dashboard relativo al contenido accesible y recomendación de pendientes.
- Sitemap restringido a frameworks free, fechas editoriales y fallo explícito del comprobador MDX ante errores.
- Retirados reclamos comerciales no sustentados de landing/pricing.

### Validación y limitaciones
- CI [antes del merge final](https://github.com/camilolealdev/MEO/actions/runs/50199842139) y [después del push a main](https://github.com/camilolealdev/MEO/actions/runs/50200082565): instalación, lint, typecheck, 42/42 tests en 9 suites, 125/125 MDX, build (41/41 páginas estáticas).
- Vercel reportó success para el commit de integración al comprobar el 18/12/2026.
- npm informó 28 vulnerabilidades (6 críticas, 7 altas, 15 moderadas); manifest y lockfile no cambiaron en la entrega.
- No se ejecutaron cobros, migraciones productivas, pruebas sandbox ni E2E contra PostgreSQL. No considerar facturación ni seguridad cerradas.
- [Pendientes y criterios de aceptación](docs/MEO-sprint-0-2026-12-17.md).
