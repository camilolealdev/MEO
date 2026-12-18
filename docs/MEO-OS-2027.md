# MEO OS — primera entrega incremental y roadmap 2027

**Estado:** MVP integrado en `main` el 17/12/2026 (Bogotá), [3212f5b](https://github.com/camilolealdev/MEO/commit/3212f5bff6b018e252d72827686ec7a2099eb7d5). CI [post-merge 50200082565](https://github.com/camilolealdev/MEO/actions/runs/50200082565) exitoso. Los módulos viven en el dashboard autenticado y no envían el perfil a un modelo externo ni guardan los resultados en una base de datos.

## Arquitectura funcional actual

| Módulo | Ruta / archivo | Qué implementa | Límites |
|---|---|---|---|
| Library / Academy base | `/curso`, `/learn/[slug]`, `lib/content.ts` | 125 frameworks MDX, 6 rutas JSON, metadatos y progreso | Sin auditoría factual de todo el catálogo ni sistema general de evaluación/certificación |
| Intelligence MVP | `/intelligence`, `lib/meo-intelligence.ts` | 10 dimensiones, 16 reglas candidatas; madurez de 0–5 por dimensión; sector, objetivo, presupuesto y prerrequisitos | No cubre las 125 fichas con reglas específicas; los pesos y mínimos son parámetros provisionales; no predice resultados |
| Evidence MVP | `/evidence`, `lib/meo-evidence.ts` | Inventario de fecha declarada, referencias HTTPS y revisión por ventana: 30 días emergentes, 365 otras categorías | Sin verificación automática de enlaces ni afirmaciones; todos los claims quedan unverified; sin revisión humana persistente |
| Execution Lab MVP | `/execution`, `lib/meo-calculators.ts` | CAC, ROAS, iROAS, margen, LTV, payback, RICE, ICE, WSJF, conversión, churn y punto de equilibrio; exportación JSON | Sin persistencia, workflow de equipo, importación de datos ni ejercicios especializados; no son pronósticos |
| Plantillas | `/api/frameworks/[slug]/template`, `lib/framework-tools.ts` | Descarga Markdown por framework y autorización de tier | Plantillas genéricas; especialización pendiente |

Intelligence filtra reglas sin slug existente en el catálogo o que incumplen presupuesto/sector; los prerrequisitos de madurez insuficiente se marcan bloqueados. La recomendación debe respetar el tier al abrir una lección; no confiere derechos de acceso. Evidence distingue inventario de verificación; el nivel de evidencia de `lib/content.ts` es una heurística de referencias, no calidad factual demostrada. Las calculadoras validan números y denominadores; los usuarios deben mantener periodos, monedas y cohortes comparables.

## QA

La suite `tests/meo-os.test.ts` contiene tres tests: fórmulas/valores inválidos seleccionados, filtro de presupuesto/prerrequisitos y estado unverified en Evidence. Está incluida en los 42 tests del release. No es cobertura exhaustiva de todas las reglas, herramientas o UI. Para criterios funcionales completos: [Operación y QA](OPERACION-Y-QA.md).

## Roadmap propuesto (no compromisos de fecha ni funcionalidades entregadas)

| Prioridad | Frente | Entregables y criterio |
|---|---|---|
| P0 | Estabilización | [Sprint 0](MEO-sprint-0-2026-12-17.md): auditoría de dependencias, autenticación, PostgreSQL y sandbox 3/3 |
| P1 | Library / Evidence Engine v2 | Inventario por ficha; registro de afirmación, URL, cita contextual, fecha, estado y revisor; links válidos y trazabilidad explícita |
| P1 | Intelligence v2 | Mapeo de las 125 fichas a objetivos y dimensiones; pesos versionados, restricciones por presupuesto/tier, plan priorizado y pruebas de monotonicidad/prerrequisitos |
| P1 | Execution Lab v2 | Plantillas especializadas por framework, ejercicios, casos, validación de fórmulas, artefactos reutilizables |
| P2 | Academy | Evaluaciones por objetivo, rúbricas, feedback y eventual certificación tras validación pedagógica; nuevas rutas según auditoría |
| P2 | Workspace / Strategy | Clientes, proyectos, permisos multiempresa, resultados persistentes, planes y reportes exportables |
| P2 | Analytics / Research | Integraciones de datos opt-in, métricas definidas, benchmarks con fuentes y privacidad |
| P3 | Creative / Automation / Agents / Governance | Automatización supervisada, evaluaciones, permisos granulares, audit trail, reversión y aprobación humana; no activar escritura autónoma prematuramente |
| P3 | Integrations / Marketplace | API de integraciones y distribución de recursos/licencias con modelo comercial validado |

Metas exploratorias a largo plazo: 50 herramientas, 18 rutas, 200 frameworks. Antes de ampliar, inventariar duplicados, brechas temáticas y profundidad del contenido. No contabilizar una propuesta como implementada. No hay fechas aprobadas ni garantía de cobertura.

Ecosistema objetivo: Library, Evidence, Intelligence, Execution Lab, Academy, Analytics, Strategy, Workspace, Automation, Creative, Agents, Research, Governance, Integrations y Marketplace.
