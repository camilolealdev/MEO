# MEO — operación, QA y seguridad

Actualización: 18/12/2026 (America/Bogota). Baseline funcional [3212f5b](https://github.com/camilolealdev/MEO/commit/3212f5bff6b018e252d72827686ec7a2099eb7d5). Esta guía describe controles recomendados y evidencia disponible; no declara que se hayan ejecutado pruebas pendientes.

## 1. Entornos y secretos

| Entorno | Datos | Pagos | Acceso |
|---|---|---|---|
| Local | BD de desarrollo aislada | Sandbox | Variables locales ignoradas por Git |
| CI | URL de prueba ficticio en meo-quality; sin servicio PostgreSQL | Ningún cobro externo | Secrets de prueba no productivos |
| Preview / staging | BD aislada y usuarios sintéticos | Sandbox y webhooks de prueba | Variables independientes en Vercel |
| Producción | Neon productivo | Live solo tras validación y aprobación | Acceso limitado, secretos gestionados en Vercel |

Usar .env.example como inventario de variables, sin rellenar archivos versionados con valores reales. Generar AUTH_SECRET independiente por entorno. Configurar OAuth/Resend solo si corresponde. Revisar los secretos de webhook en los tres proveedores y no mezclar IDs/test/live. No copiar logs con credenciales, identificadores de sesión ni datos personales al repositorio.

### Administración y exposición

- Retirar referencias a credenciales predeterminadas de la documentación corriente no las revoca ni elimina del historial. Rotar o deshabilitar dichas credenciales antes de confiar en operaciones administrativas y revisar scripts de seed/reset. No ejecutar seeds heredados en producción. Crear administradores mediante un procedimiento autorizado de aprovisionamiento, auditar sus privilegios y probar acceso con cuenta no administrativa.
- El repositorio es público y contiene MDX propietario premium. Antes de comercializar como contenido exclusivo, decidir distribución en repositorio/almacenamiento privado, revisar el historial y copias ya distribuidas, permisos de despliegue y licencia. No cambiar la visibilidad del repo sin aprobación del propietario.
- El proxy y tier de sesión no son la única barrera: validar a nivel de servidor para cada operación sensible. El JWT se actualiza aproximadamente cada 5 minutos en el callback de lib/auth.ts; P0/P1: revocación explícita y comprobación de usuario/rol en BD donde corresponda.
- Rate limit actual en memoria, por instancia; falta un store distribuido para operación serverless. Revisar normalización de identidad y restricciones de IP sin bloquear usuarios legítimos.

## 2. Matriz de QA reproducible

### Gates de CI

En una copia limpia con Node 24:

```bash
npm ci --legacy-peer-deps
npm run lint
npm run typecheck
npm run test
npx tsx scripts/check-mdx.mts
npm run build
```

Workflow: [meo-quality.yml](../.github/workflows/meo-quality.yml). Evidencia del baseline: [50200082565](https://github.com/camilolealdev/MEO/actions/runs/50200082565).

| Comprobación | Resultado observado |
|---|---|
| Instalación, lint y TypeScript | success |
| Vitest | 42/42 tests, 9/9 suites |
| Compilación MDX | 125 archivos, 0 fallos |
| Build | success; 41/41 páginas estáticas durante la generación |
| Git / deploy | PR #2 y PR #1 integrados; Vercel success para 3212f5b |

Suites del baseline: competitive-scan (3), template-access (5), content (12), meo-os (3), tiers (6), framework-tools (3), mp-signature (4), rate-limit (4), diagnostic (2). Son pruebas unitarias/estructurales; no sustituyen smoke de navegador, seguridad o integración real.

### Pruebas manuales / E2E pendientes

Ejecutar en staging con cuentas de prueba anónimo, free, pro, agency y admin. Conservar fecha, commit, entorno, casos ejecutados, esperado/obtenido y evidencia redactada.

| Caso | Esperado |
|---|---|
| Anónimo: catálogo, lección free, preview premium | Renderizar sin sesión; no entregar cuerpo premium en HTML/React payload de preview |
| Anónimo: descarga free / premium | 200 / 401; respuesta permitida o denegada sin caché pública |
| Free → Pro/Agency, Pro → Agency | API de plantilla y cuerpo premium no accesibles; 403 en plantilla si autenticado sin tier |
| Pro / Agency con acceso válido | Descarga y lección correctas; verificar MDX y archivo Markdown |
| Slug inexistente | 404 |
| APIs protegidas sin sesión | 401 JSON (no redirección HTML); páginas protegidas → login |
| Login/registro/recuperación | Validaciones, errores, callback interno seguro y rate limit; sin enumeración indebida |
| Admin no autorizado | Rechazo en servidor/proxy; no datos privados |
| Progress | No registrar slug inexistente o sin tier; persistencia de progreso y acumulación de tiempo |
| Pricing | Cantidades iguales a filtros del catálogo; CTA free no cobra; checkout por tier y proveedor, error recuperable |
| Intelligence | Perfil inválido rechazado; reglas sin slug/presupuesto/sector adecuados excluidas; bloqueos por prerrequisito visibles |
| Evidence | Todas las afirmaciones sin revisión quedan unverified, fechas ausentes/futuras como unknown; no presentar HTTPS como verificación |
| Execution | 12 herramientas: ejemplos positivos, cero/denominador inválido, límites, unidades y archivo JSON |
| SEO / UX | Sitemap solo con frameworks free; rutas existentes, responsive, teclado, errores y estados vacíos |

No probar cobros live para verificar un cambio editorial.

### Auditoría de dependencias (P0)

La última instalación reportó 28 vulnerabilidades (6 críticas, 7 altas, 15 moderadas). No se ha clasificado cuáles afectan runtime, cuáles son transitivas o exclusivas de desarrollo. Ejecutar en entorno aislado con acceso autorizado al registry:

```bash
npm audit --json
npm audit --omit=dev --json
npm outdated
```

Clasificar las alertas por componente, versión afectada, alcance runtime/dev y explotabilidad en MEO. Actualizar en conjunto compatible con Next/React/MDX/auth; revisar lockfile y repetir gates. No usar npm audit fix --force indiscriminadamente. Registrar excepciones justificadas y fecha de revisión; activar un umbral CI acorde al análisis de riesgo.

## 3. Base de datos y migraciones (P0)

La app utiliza Drizzle con neon-http (lib/db.ts). El esquema declarado incluye users (tier/role, password_hash), accounts/sessions/verification_tokens, subscriptions (provider + campos legados), progress, path_enrollments y webhook_events. El esquema declarado no prueba que Neon productivo tenga todas las columnas o índices.

En main existen comandos db:generate, db:migrate, db:studio y db:seed. La rama `ci/postgres-integration-20261125` contiene trabajo de migraciones y sincronización transaccional que **no fue integrado** al release. No asumir que el historial de migraciones en main esté completo o que el driver HTTP soporte las transacciones usadas por los handlers actuales.

Procedimiento recomendado:
1. Obtener la versión exacta del esquema de destino y backup protegido; preparar una BD vacía y otra con datos legados sintéticos o anonimizados.
2. Comparar schema y migraciones de la rama técnica con main incluyendo cambios posteriores; confirmar journal, snapshots y SQL.
3. Probar migraciones/constraints en ambas BD, preservar registros, ejecutar migración de nuevo conforme al journal y comprobar índices únicos.
4. Conectar un cliente transaccional compatible, implementar reintentos/idempotencia atómica y comprobar restauración/reconciliación de tiers.
5. Solo después de aceptación en staging, planificar backup, ventana, rollback y aplicar migración aprobada a producción.

No ejecutar automáticamente drizzle-kit push, db:seed, scripts de asignación de contraseña ni migraciones sobre producción. No se ejecutaron migraciones en la entrega del 17/12.

## 4. Facturación y webhooks

Los checkout requieren sesión y aceptan tier pro o agency. El cliente manda el tier; Stripe resuelve su price ID desde variables del servidor y admite el contrato legado priceId solo si está en la allowlist. PayPal/Mercado Pago requieren plan y credenciales válidos según su implementación. Verificar correspondencia real de precio, moneda, periodicidad y tier de cada plan en sandbox.

| Proveedor | Endpoint | Verificación actual / eventos manejados |
|---|---|---|
| Stripe | `/api/stripe/webhook` | Firma stripe con STRIPE_WEBHOOK_SECRET; checkout.session.completed, customer.subscription.updated, customer.subscription.deleted |
| Mercado Pago | `/api/mercadopago/webhook` | Manifest HMAC x-signature, x-request-id y data.id; coincidencia de recurso firmado/cuerpo; handler filtra type preapproval |
| PayPal | `/api/paypal/webhook` | Verificación de firma vía API del proveedor con PAYPAL_WEBHOOK_ID; ACTIVATED, CANCELLED, SUSPENDED, EXPIRED bajo BILLING.SUBSCRIPTION |

Estos son contratos implementados, no certificación de conformidad con las APIs vigentes. Durante sandbox contrastar tipos de eventos notificados (especialmente suscripciones Mercado Pago), firma, reenvíos, estados, monedas e IDs de planes con documentación y panel actual del proveedor. En producción Mercado Pago/PayPal rechazan notificaciones si faltan secreto/ID.

### Casos de aceptación (repetir para cada proveedor)
- Alta, renovación, actualización de plan y cancelación/suspensión/expiración.
- Firma ausente/incorrecta, ID del recurso distinto, evento irrelevante.
- Evento duplicado, evento legítimo distinto del mismo recurso, fallo transitorio y reintento.
- Eventos desordenados y simultáneos, dos proveedores activos para el mismo usuario, expiración de una suscripción mientras otra sigue activa.
- La sesión refleja los derechos correctos y no concede tier por redirección de checkout ni por datos del cliente.

**Brecha actual:** isNewWebhookEvent registra IDs antes de terminar el procesamiento y degrada a permitir si falla el registro. Los handlers de suscripciones usan transacciones con el driver HTTP de la app; por ello no se ha demostrado idempotencia transaccional ni que un evento fallido pueda reintentarse. Adaptar y probar syncSubscription de la rama técnica: claim/dedupe y actualización atómicos, verificación de propiedad, reconciliación por máximo tier válido, conservación de privilegios admin según política y procesamiento de reintentos. No habilitar facturación comercial nueva sin esos casos.

## 5. Publicación y recuperación

1. Registrar alcance y commit base; separar cambios de contenido, código, dependencias y schema en revisiones claras.
2. Ejecutar CI sobre el candidato de merge. Para cambios de auth/pagos/datos, añadir pruebas de integración y smoke con cuenta de staging.
3. Merge aprobado → main → despliegue automático Vercel. Confirmar SHA del commit y resultado de Actions, y estado del deployment en Vercel. Que el deployment esté success no garantiza disponibilidad funcional.
4. Hacer smoke en el dominio de producción tras publicación (sin cobros, sin datos sensibles ni mutaciones de prueba). Revisar logs y errores de auth/webhooks con controles de privacidad.
5. Si hay regresión, evaluar revert de los commits o promoción del último deployment sano desde Vercel. Si hubo cambios de schema/datos, no revertir ciegamente: plan de compatibilidad/backup/restauración y aprobación responsables.
6. Actualizar CHANGELOG, resultados de pruebas y estado de brechas. Mantener enlaces de CI y commit, evitar valores secretos.

**Control faltante:** confirmar y configurar branch protection con quality gates obligatorios (no se hizo en el release). Prioridades y criterios detallados: [Sprint 0](MEO-sprint-0-2026-12-17.md).
