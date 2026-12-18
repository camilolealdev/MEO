# MEO — Marketing Engine Optimization Platform

Creado y curado por [easy-marketing.xyz](https://easy-marketing.xyz). Licencia propietaria: [LICENSE](LICENSE).

Plataforma de aprendizaje y aplicación de metodologías de marketing: **125 frameworks, 6 rutas de aprendizaje y 3 niveles de acceso**. Incluye los MVP de Intelligence, Evidence y Execution Lab.

- Producción: https://meo-steel.vercel.app
- Repositorio: https://github.com/camilolealdev/MEO
- Estado de referencia: integración de PR [#1](https://github.com/camilolealdev/MEO/pull/1) y [#2](https://github.com/camilolealdev/MEO/pull/2), commit [3212f5b](https://github.com/camilolealdev/MEO/commit/3212f5bff6b018e252d72827686ec7a2099eb7d5), 17/12/2026 (Bogotá).
- CI de referencia: [ejecución 50200082565](https://github.com/camilolealdev/MEO/actions/runs/50200082565) aprobada; Vercel [despliegue](https://vercel.com/camilos-projects-0f9fb2ee/meo/H7rThqV3iDyZh1cnsHhCvxjAfyyj) reportó success al verificar el 18/12/2026.

> El build y las pruebas unitarias pasaron; esto no equivale a una certificación de seguridad, exactitud de fuentes o validación end-to-end de pagos y PostgreSQL. Ver [brechas y operación](docs/OPERACION-Y-QA.md).

## Documentación

| Documento | Contenido |
|---|---|
| [CHANGELOG](CHANGELOG.md) | Historial de versiones y cambios integrados |
| [Operación y QA](docs/OPERACION-Y-QA.md) | Entornos, migraciones, pruebas, pagos, seguridad, despliegue y rollback |
| [Sprint 0](docs/MEO-sprint-0-2026-12-17.md) | Estabilización, resultados y pendientes |
| [Revisión editorial](docs/MEO-revision-contenido-2026-12-14.md) | Cinco frameworks añadidos, fuentes y norma editorial |
| [MEO OS 2027](docs/MEO-OS-2027.md) | MVP funcional, limitaciones y roadmap |

## Capacidades actuales

| Módulo | URL | Implementación actual |
|---|---|---|
| Library / Academy | `/curso`, `/learn/[slug]`, `/aprender` | Catálogo MDX, lecciones por tier, 6 rutas y progreso |
| Intelligence | `/intelligence` | Diagnóstico determinístico de 10 dimensiones, 16 reglas candidatas; recomendaciones por objetivo, madurez, sector y presupuesto |
| Evidence | `/evidence` | Inventario de fechas y referencias HTTPS; no verifica afirmaciones ni enlaces |
| Execution Lab | `/execution` | 12 calculadoras determinísticas con exportación JSON; plantillas Markdown por framework |
| Billing | `/precios` | Selección de plan y proveedor (Stripe, Mercado Pago, PayPal), checkout y webhooks implementados; sandbox pendiente |
| Administración | `/admin` | Panel protegido por rol `admin` |

No se anuncian certificaciones, quizzes generales, PDFs especializados, marketplace, automatización autónoma ni resultados garantizados como funcionalidades terminadas.

## Niveles de acceso

| Tier | Etiqueta | Precio mensual mostrado | Acceso |
|---|---|---:|---|
| `free` | Explorer | $0 | Frameworks gratuitos; rutas y progreso con cuenta |
| `pro` | Practitioner | $29 | Free + Pro, rutas, plantillas Markdown y progreso |
| `agency` | Orchestrator | $79 | Free + Pro + Agency, frameworks avanzados y plantillas |

Los precios son los mostrados por el componente de pricing; la configuración de cada proveedor determina los importes/monedas de checkout y aún debe verificarse en sandbox. Las cantidades de cada tier se calculan en servidor con `getAllFrameworks()` y `hasAccess()`. No se fija un rango numérico como regla de autorización: manda el atributo `tier` del frontmatter MDX. `lib/tiers.ts` contiene la jerarquía canónica.

El endpoint de plantillas y el renderizado de lecciones verifican acceso en servidor. **El repositorio público sigue exponiendo los archivos fuente MDX premium**; el paywall de la aplicación no protege copias de GitHub.

## Stack

| Capa | Tecnología |
|---|---|
| Runtime utilizado en CI | Node.js 24; npm y lockfile del repositorio |
| Aplicación | Next.js 16.2.6 (App Router, Turbopack), React 19, TypeScript 5 |
| Estilos | Tailwind CSS 4, Framer Motion 12 |
| Auth | NextAuth 5 beta.31, JWT, Credentials, Google/Resend opcionales |
| Datos | Neon PostgreSQL, Drizzle ORM, driver neon-http |
| Contenido | MDX + JSON, gray-matter, next-mdx-remote-client |
| Cobros | Stripe, Mercado Pago, PayPal |
| Calidad | Vitest, ESLint, TypeScript, compilador MDX, GitHub Actions |
| Hosting | Vercel, región `iad1` |

## Desarrollo local

Utilizar una base de datos separada para desarrollo o pruebas; nunca el URL de producción para pruebas de integración.

```bash
git clone https://github.com/camilolealdev/MEO.git
cd MEO
npm ci --legacy-peer-deps
cp .env.example .env.local
# Configurar DATABASE_URL de desarrollo, AUTH_SECRET y las variables necesarias.
# Revisar la guía de migración antes de preparar la BD.
npm run dev
```

Abrir http://localhost:3000. Para comandos que no carguen `.env.local` automáticamente, proporcionar las variables mediante el entorno del proceso con el mecanismo seguro del equipo. No guardar secretos en el repositorio.

### Variables

Usar [`.env.example`](.env.example) como inventario de nombres. Mantener secretos en configuración local ignorada por Git o en Vercel.

| Área | Variables |
|---|---|
| Base/Auth | `DATABASE_URL`, `AUTH_SECRET`, `NEXTAUTH_URL` |
| OAuth opcional | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| Email opcional | `RESEND_API_KEY`, `EMAIL_FROM` |
| Stripe | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO`, `STRIPE_PRICE_AGENCY` |
| Mercado Pago | `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_WEBHOOK_SECRET`, `MERCADOPAGO_PLAN_PRO`, `MERCADOPAGO_PLAN_AGENCY` |
| PayPal | `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_ID`, `PAYPAL_PLAN_PRO`, `PAYPAL_PLAN_AGENCY`, `PAYPAL_MODE` |
| Sitio/otros | `NEXT_PUBLIC_SITE_URL`, otras variables de compatibilidad y cron en .env.example |

`NEXT_PUBLIC_*` es visible al cliente: nunca usar ese prefijo para claves secretas. Stripe resuelve el price ID del tier en servidor (los IDs públicos de compatibilidad no son la autoridad de precio). En PayPal, usar `sandbox` para pruebas.

### Calidad

```bash
npm ci --legacy-peer-deps
npm run lint
npm run typecheck
npm run test
npx tsx scripts/check-mdx.mts
npm run build
```

El workflow [meo-quality.yml](.github/workflows/meo-quality.yml) ejecuta esos pasos con Node 24. El script MDX falla si encuentra errores de compilación o no hay archivos. El test de contenido verifica los 125 frameworks, unicidad de slugs/números y referencias a las seis rutas. Si cambia el catálogo, actualizar las expectativas justificadamente.

## Mapa de código

```text
app/
  (auth)/                 login, registro y onboarding
  (marketing)/            landing, catálogo y precios
  (dashboard)/            dashboard, aprender, mi-ruta, progreso
                          intelligence, evidence, execution
  learn/                  lecciones y rutas
  admin/                  administración
  api/                    auth, progreso, plantillas y 3 proveedores de pago
  sitemap.ts / robots.ts  SEO
components/
  marketing/              PricingClient, PricingCard, Hero
  dashboard/              navegación del panel
  meo/                    Intelligence, Execution
  ui/                     renderizadores MDX y controles
lib/
  content.ts              metadatos, caché, carga MDX/paths
  tiers.ts                autorización jerárquica
  framework-tools.ts      plantillas
  meo-intelligence.ts     reglas determinísticas
  meo-evidence.ts         inventario documental
  meo-calculators.ts      calculadoras
  auth.ts / db.ts / schema.ts
  stripe.ts / mercadopago.ts / paypal.ts
  mp-signature.ts / webhook-events.ts
content/
  frameworks/             125 archivos MDX
  paths/                  6 archivos JSON
scripts/                   check-mdx.mts y utilidades
tests/                     suites Vitest
docs/                      bitácora y operación
.github/workflows/         gates automatizados
proxy.ts / auth.config.ts  control de acceso y configuración JWT
```

## Rutas y contratos HTTP

| Ruta | Acceso / función |
|---|---|
| `/`, `/curso`, `/precios` | Públicas |
| `/login`, `/register`, `/forgot-password`, `/reset-password` | Públicas |
| `/learn/[slug]`, `/learn/ruta/[slug]` | Lectura free y previews; contenido completo sujeto a tier |
| `/dashboard`, `/aprender`, `/mi-ruta`, `/progreso`, `/onboarding` | Sesión |
| `/intelligence`, `/evidence`, `/execution` | Sesión |
| `/admin` | Rol admin, proxy y layout |
| `POST /api/auth/register` | Email, contraseña de mínimo 8 caracteres y nombre opcional; rate limit |
| `GET /api/progress` | Progreso de la cuenta autenticada |
| `POST /api/progress` | `{"frameworkSlug":"seo-search-engine-optimization","timeSpentSeconds":120}`; valida sesión, existencia y tier; upsert |
| `GET /api/frameworks/[slug]/template` | Markdown; 200 permitido, 401 anónimo sin acceso, 403 tier insuficiente, 404 slug inexistente; caché privada para 200/401/403 del handler |
| `POST /api/{stripe,mercadopago,paypal}/checkout` | Sesión + `{"tier":"pro"}` o `{"tier":"agency"}`; devuelve `{"url":"..."}` cuando se crea checkout |
| `POST /api/{stripe,mercadopago,paypal}/webhook` | Notificación del proveedor; autenticar firma, no sesión de usuario |
| `/sitemap.xml`, `/robots.txt` | SEO |

El proxy devuelve JSON 401 en APIs protegidas sin sesión y redirige páginas protegidas a login. `lib/auth.ts` revalida tier/rol al iniciar sesión, al actualizar y periódicamente (ventana de cinco minutos); aún se debe reforzar revocación inmediata en operaciones sensibles. El rate limiter actual es por instancia, no distribuido. Registro y login no constituyen por sí solos verificación efectiva de correo del titular.

## Datos y migraciones

`lib/schema.ts` es el modelo declarado: `users`, `accounts`, `sessions`, `verification_tokens`, `subscriptions`, `progress`, `path_enrollments`, `webhook_events`. En `subscriptions` se conserva el nombre legado `stripe_subscription_id` para IDs nativos de varios proveedores y se añade `provider`. Los índices únicos deduplican progreso usuario/framework, inscripciones usuario/ruta y eventos proveedor/ID.

La rama `ci/postgres-integration-20261125` mantiene trabajo de integridad separado; su migración y conexión de handlers no se han integrado en este release. No ejecutar `db:seed`, `drizzle-kit push` ni utilidades de migración contra producción sin revisión y plan de rollback. Véase [Operación y QA](docs/OPERACION-Y-QA.md).

## Contenido y SEO

Agregar frameworks en `content/frameworks/` siguiendo el frontmatter existente:

```yaml
---
title: "Título del framework"
number: 126
slug: "slug-unico"
category: "especializado"
tier: "agency"
estimatedMinutes: 45
paths: ["agencias"]
updatedAt: "2026-12-18"
resources:
  - title: "Fuente primaria (ejemplo de formato)"
    url: "https://example.org/"
---
```

El ejemplo no agrega un framework real ni certifica una fuente. Debe existir correspondencia entre MDX y rutas JSON: `seo-total`, `agencias`, `enterprise`, `ecommerce`, `startups`, `ia-futuro`. Citar fuentes verificadas en contexto, diferenciar hipótesis de evidencia y actualizar fechas solo después de revisión. La clasificación automática por cantidad/dominio de referencias es una heurística, no una auditoría científica.

El sitemap incluye las páginas públicas principales, las seis rutas y solo los frameworks free; usa fecha editorial declarada si existe. No es una barrera de seguridad. El conversor de contenido histórico `scripts/convert-content.ts` no es el catálogo vigente; no regenerar el catálogo completo sin revisar entradas y evitar sobrescrituras.

## Despliegue y operación

Vercel tiene integración Git: los cambios a `main` disparan despliegue. Antes de publicar, revisar CI, estado de datos, ambiente y variables; para cambios de facturación, exigir además sandbox e integración PostgreSQL. El éxito de Vercel indica despliegue, no que los pagos estén verificados.

**Seguridad de administración:** no existe una contraseña administrativa que deba compartirse en este README. Rotar o deshabilitar credenciales predeterminadas previamente publicadas, revisar las utilidades de seed y auditar el historial/repositorio. No reutilizar valores históricos.
