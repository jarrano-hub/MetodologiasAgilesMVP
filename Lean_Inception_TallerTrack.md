# Lean Inception — TallerTrack (MVP)

**Proyecto:** Mini Proyecto 3 — Gestión Ágil de Proyectos  
**Tema:** TallerTrack — Trazabilidad en 3 pasos y aprobación de presupuestos extra con evidencia fotográfica para talleres mecánicos automotrices Pyme.  
**Rol:** Consultoría Ágil para la detección y definición del MVP.

---

## 1. Visión del Producto

> **Para** talleres mecánicos automotrices Pyme y sus clientes,  
> **cuyo** problema es la falta de visibilidad del estado del vehículo y la desconfianza o demora al aprobar presupuestos adicionales por teléfono,  
> **TallerTrack** es una aplicación web ligera de trazabilidad en 3 pasos y aprobación con evidencia fotográfica,  
> **que** permite al taller gestionar órdenes en tiempo real y al cliente seguir su vehículo y aprobar/rechazar trabajos extra desde un enlace único sin registro ni descargas.  
> **A diferencia de** los ERPs automotrices complejos o la comunicación informal por WhatsApp/llamadas,  
> **nuestro producto** ofrece transparencia inmediata con 1 toque, evidencia visual de hallazgos y trazabilidad clara de punta a punta.

---

## 2. El Producto: Es / No Es / Hace / No Hace

| **ES** | **NO ES** |
| :--- | :--- |
| Una aplicación web ligera y responsiva (mobile-first). | Un ERP automotriz completo ni un sistema contable. |
| Una herramienta de trazabilidad en 3 estados (`Diagnóstico` → `Reparación` → `Listo`). | Una app nativa que requiera descarga en App Store / Play Store. |
| Un canal transparente para aprobar presupuestos adicionales con foto. | Una plataforma de pagos en línea o facturación electrónica. |
| Un tablero operativo en tiempo real para talleres Pyme. | Un marketplace para buscar talleres mecánicos. |

| **HACE** | **NO HACE** |
| :--- | :--- |
| Registra ingresos rápidos de vehículos (patente, cliente, teléfono, motivo). | No gestiona inventario de repuestos ni órdenes de compra a proveedores. |
| Muestra un tablero Kanban y KPIs operativos en tiempo real para la Jefa de Taller. | No lleva contabilidad, remuneraciones ni emisión de boletas/facturas (SII). |
| Permite al mecánico cambiar el estado en 1 toque y subir fotos de hallazgos. | No requiere que el cliente cree usuario o contraseña para ver su vehículo. |
| Genera un enlace único para que el cliente apruebe o rechace cotizaciones extra. | No agenda citas automáticas ni integra pasarelas de pago. |

---

## 3. Objetivos del Negocio

1. **Reducir llamadas y consultas de seguimiento:** Disminuir en al menos un **50%** las llamadas de clientes preguntando *"¿cómo va mi auto?"* mediante el enlace único de seguimiento.
2. **Acelerar la aprobación de trabajos adicionales:** Reducir el tiempo de respuesta del cliente ante hallazgos imprevistos usando evidencia fotográfica clara.
3. **Aumentar la confianza y retención del cliente:** Eliminar la percepción de cobros opacos mostrando foto + descripción + monto antes de ejecutar cualquier trabajo extra.
4. **Visibilidad operativa inmediata:** Dar a la Jefa de Taller control en tiempo real de vehículos activos, listos para retiro, cotizaciones pendientes y presupuestos aprobados.

---

## 4. Personas

### 1. Andrea — Jefa de Taller (Administradora / Recepcionista)
* **Perfil:** 38 años, administra un taller Pyme con 4–6 mecánicos. Usa computador en recepción y celular en el patio.
* **Necesidades:** Saber qué autos están en qué etapa sin caminar por todo el taller; cotizar hallazgos rápido y tener respaldo de lo que el cliente aprobó.
* **Dolores:** Pierde tiempo respondiendo WhatsApps/llamadas de clientes y persiguiendo aprobaciones verbales.

### 2. Luis — Maestro Mecánico
* **Perfil:** 42 años, trabaja con las manos sucias/con guantes en el foso o elevador. Usa su teléfono personal.
* **Necesidades:** Reportar un problema adicional en segundos sin llenar formularios largos ni ir a la oficina.
* **Dolores:** Se detiene la reparación esperando que alguien llame al cliente y le explique qué pieza falló.

### 3. Carlos — Cliente (Dueño del vehículo)
* **Perfil:** 34 años, trabaja en oficina. Dejó su auto en el taller por mantención o falla.
* **Necesidades:** Saber cuándo estará listo su auto y entender exactamente por qué le cobran un extra antes de decir que sí.
* **Dolores:** Desconfía de presupuestos por teléfono sin ver el daño real; no quiere instalar apps ni crear cuentas.

---

## 5. Jornadas de Usuario (User Journeys)

### Jornada A: Ingreso y seguimiento operativo (Andrea)
1. Llega el cliente con su vehículo → Andrea ingresa patente, nombre, teléfono y motivo en **Ingreso Rápido**.
2. El vehículo aparece automáticamente en la columna **Diagnóstico** del tablero Kanban y actualiza los **KPIs**.
3. Cuando Luis reporta un hallazgo, Andrea revisa la foto, ingresa el monto de la cotización y la envía al cliente.
4. Andrea ve en el tablero cuando el cliente aprueba y cuando el auto pasa a **Listo**.

### Jornada B: Diagnóstico y reporte de hallazgo (Luis)
1. Luis revisa el vehículo asignado en su vista móvil.
2. Con **1 toque** cambia el estado de `Diagnóstico` → `Reparación` (o `Listo` al terminar).
3. Si detecta una falla adicional (ej. pastillas de freno gastadas), toma/carga una **foto de evidencia**, escribe una breve descripción y la envía a cotización.

### Jornada C: Seguimiento y aprobación transparente (Carlos)
1. Carlos abre el **enlace único** (sin registro ni descarga).
2. Ve en qué paso de los 3 estados está su vehículo (`Diagnóstico` / `Reparación` / `Listo`).
3. Si hay un presupuesto adicional, revisa la **foto del hallazgo + descripción + monto** y presiona **Aprobar** o **Rechazar** en 1 clic.

---

## 6. Brainstorming de Funcionalidades

| ID | Funcionalidad | Descripción |
| :--- | :--- | :--- |
| **F1** | **Ingreso Rápido de Vehículo** | Formulario ágil (patente, cliente, teléfono, motivo) para crear la orden. |
| **F2** | **Tablero Kanban en Tiempo Real** | Visualización de órdenes en 3 columnas: `Diagnóstico`, `Reparación`, `Listo`. |
| **F3** | **KPIs Operativos en Tiempo Real** | Tarjetas con métricas clave: vehículos en taller, listos para retiro, cotizaciones pendientes, presupuestos aprobados. |
| **F4** | **Cambio de Estado en 1 Toque** | Botones grandes para que el mecánico avance el estado sin fricción. |
| **F5** | **Reporte de Hallazgo con Evidencia Fotográfica** | Carga de imagen + descripción del problema detectado por el mecánico. |
| **F6** | **Cotización de Hallazgos** | La Jefa de Taller asigna el monto al hallazgo reportado para enviarlo al cliente. |
| **F7** | **Vista Cliente por Enlace Único (Sin Registro)** | Acceso directo al estado del vehículo sin login ni descarga. |
| **F8** | **Aprobación / Rechazo de Presupuesto Extra** | Botones de decisión transparente para el cliente sobre el hallazgo cotizado. |
| **F9** | *Notificaciones automáticas por WhatsApp/SMS* | *Envío automático del enlace al crear orden o cotizar (post-MVP).* |
| **F10** | *Historial de mantenciones por patente* | *Consulta de órdenes pasadas del vehículo (post-MVP).* |

---

## 7. Revisión Técnica, de Negocio y UX

Escala: **B** (Bajo), **M** (Medio), **A** (Alto).

| ID | Funcionalidad | Esfuerzo | Valor Negocio | Valor UX | Confianza | ¿Entra al MVP? |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **F1** | Ingreso Rápido de Vehículo | B | A | A | Alta | **Sí** |
| **F2** | Tablero Kanban en Tiempo Real | M | A | A | Alta | **Sí** |
| **F3** | KPIs Operativos en Tiempo Real | B | M | A | Alta | **Sí** |
| **F4** | Cambio de Estado en 1 Toque | B | A | A | Alta | **Sí** |
| **F5** | Reporte de Hallazgo con Foto | M | A | A | Alta | **Sí** |
| **F6** | Cotización de Hallazgos | B | A | M | Alta | **Sí** |
| **F7** | Vista Cliente por Enlace Único | B | A | A | Alta | **Sí** |
| **F8** | Aprobación / Rechazo Presupuesto | B | A | A | Alta | **Sí** |
| **F9** | Notificaciones WhatsApp/SMS API | A | M | M | Media | No (Ola 2) |
| **F10** | Historial por patente / Reportes PDF | A | M | B | Media | No (Ola 3) |

---

## 8. Secuenciador de Funcionalidades

* **Ola 1 — MVP (Validación Core):**  
  `F1` (Ingreso rápido) + `F2` (Kanban 3 estados) + `F3` (KPIs operativos) + `F4` (Cambio 1 toque) + `F5` (Hallazgo con foto) + `F6` (Cotización) + `F7` (Vista cliente sin registro) + `F8` (Aprobación/Rechazo).  
  *Objetivo:* Validar que el taller y el cliente completan el flujo de trazabilidad y aprobación con evidencia sin fricción.

* **Ola 2 — Automatización de Comunicación:**  
  `F9` (Integración WhatsApp/SMS para envío automático de enlaces y alertas).

* **Ola 3 — Retención e Inteligencia:**  
  `F10` (Historial de mantenciones por patente, exportación de reportes y métricas mensuales).

---

## 9. Canvas MVP

| Bloque | Definición |
| :--- | :--- |
| **Propuesta de Valor del MVP** | Trazabilidad en 3 pasos y aprobación de presupuestos adicionales con evidencia fotográfica, sin registros ni descargas. |
| **Segmentos** | Talleres mecánicos automotrices Pyme (Jefa de Taller y Mecánicos) + Dueños de vehículos (Clientes). |
| **Jornadas Clave** | 1) Ingreso rápido y seguimiento Kanban; 2) Cambio de estado en 1 toque + foto de hallazgo; 3) Revisión y aprobación por enlace único. |
| **Funcionalidades del MVP** | F1, F2, F3, F4, F5, F6, F7, F8 (implementadas en la demo funcional `TallerTrack MVP`). |
| **Costo y Tiempo** | Prototipo web estático (HTML5/CSS3/JS + `localStorage`), desarrollo ágil de bajo costo y despliegue inmediato en GitHub Pages. |
| **Métricas para Validar Hipótesis** | • % de presupuestos extra aprobados vs. rechazados.<br>• Tiempo promedio desde cotización hasta aprobación del cliente.<br>• Reducción de llamadas de consulta de estado por vehículo. |
| **Resultado Esperado** | Confirmar que la evidencia fotográfica + enlace único aumentan la confianza del cliente y agilizan la operación del taller. |
