# Módulo: Asesoría Corporativa
## Open Legal — Documentación Técnica y Funcional

> **Versión:** 1.0  
> **Branch:** `claude/open-legal-adjustments-Mib1n`  
> **Fecha:** Mayo 2026  
> **Autor:** Dr. Juan Padilla — Open Legal  

---

## 1. Descripción General

**Asesoría Corporativa** es un sub-módulo del perfil de **Abogado Litigante** dentro de Open Legal. Está concebido no como un simple repositorio de archivos, sino como un **Hub de Gestión Legal Multi-Cliente** con capacidades de inteligencia artificial de agente autónomo.

El módulo permite al abogado gestionar de forma centralizada y aislada todos los clientes corporativos que asesora en materia administrativa: empresas, sociedades y personas naturales con obligaciones ante Cámara de Comercio, DIAN, Superintendencias y demás entidades.

---

## 2. Arquitectura del Sistema

### 2.1 Modelo Multitenancy (Jerarquía de niveles)

```
Nivel 0 — Abogado suscriptor (Dr. Juan Padilla)
│
├── Nivel 1 — Cliente A (TechPyme Colombia S.A.S)
│   └── Nivel 2 — Workspace aislado
│       ├── Documentos propios
│       ├── Tareas (Kanban)
│       ├── Obligaciones de cumplimiento
│       └── IA personalizada con contexto del cliente
│
├── Nivel 1 — Cliente B (Constructora Andina S.A.S)
│   └── Nivel 2 — Workspace aislado
│       └── ...
│
└── Nivel 1 — Cliente N
    └── Nivel 2 — Workspace aislado
        └── ...
```

Cada **Workspace de Cliente (Nivel 2)** opera de forma completamente aislada: sus documentos, tareas y contexto de IA no se mezclan con los de otros clientes.

### 2.2 Archivos del Módulo

| Archivo | Tipo | Descripción |
|---|---|---|
| `asesoria-corporativa.html` | HTML | Interfaz principal — SPA completa |
| `assets/css/asesoria.css` | CSS | Sistema de diseño del módulo (app shell) |
| `assets/js/asesoria.js` | JavaScript | Lógica de interacción, datos y IA simulada |
| `index.html` | HTML (mod.) | Se añadió CTA de acceso al módulo en sección Servicios |

---

## 3. Vistas y Componentes

### 3.1 Sidebar de Navegación

Barra lateral fija con las siguientes secciones:

| Ítem | Vista | Indicador |
|---|---|---|
| Dashboard | Vista general consolidada | — |
| Panel de Clientes | CRM de clientes | Contador de clientes activos |
| Legal-AI Core | Chat IA global | Badge "IA" |
| Repositorio | Todos los documentos | — |
| Cumplimiento | Agenda de obligaciones | Badge con alertas urgentes |

La sidebar es **colapsable** para ganar espacio en pantalla.

---

### 3.2 Panel de Clientes (CRM)

Vista principal al entrar al módulo. Muestra todas las empresas asesoradas como tarjetas con:

- **Avatar** con iniciales y color identificador por empresa
- **Estado** del contrato de iguala: `Activo` / `Por renovar`
- NIT, email de contacto, fecha de renovación de iguala
- Conteo de tareas pendientes y documentos cargados
- Acciones rápidas: **Abrir workspace** y **Consultar IA**

**Filtros disponibles:** Todos · Activos · Por renovar

**Clientes precargados (demo):**

| Cliente | Tipo | Sector | Estado |
|---|---|---|---|
| TechPyme Colombia | S.A.S | Tecnología | Activo |
| Constructora Andina S.A.S | S.A.S | Construcción | Por renovar |
| Clínica Salud Integral | S.A.S | Salud | Activo |
| Distribuidora El Pino | Ltda. | Comercio | Activo |

---

### 3.3 Dashboard General

Vista consolidada de toda la práctica corporativa. Incluye:

**Métricas rápidas (4 tarjetas):**
- Clientes activos
- Alertas de cumplimiento urgentes
- Tareas pendientes totales
- Consultas IA realizadas el mes

**Widgets:**
- **Alertas de Cumplimiento:** listado priorizado con semáforo (rojo/ámbar/verde)
- **Actividad Reciente:** feed cronológico de acciones (documentos cargados, consultas IA, tareas completadas)
- **Próximas Reuniones:** agenda con fecha, cliente, título y modalidad (virtual/presencial)

---

### 3.4 Workspace por Cliente

Al seleccionar un cliente se abre su espacio aislado con cabecera identificadora y **4 pestañas**:

#### Pestaña 1 — Resumen

| Sección | Contenido |
|---|---|
| Información del Cliente | Razón social, tipo, NIT, email, objeto social, fecha iguala |
| Documentos Críticos | Vista rápida de los últimos docs cargados |
| Próximas Obligaciones | Listado con semáforo de urgencia |
| Consultas IA Recientes | Historial de últimas preguntas al asistente |

#### Pestaña 2 — Documentos

- **Galería** de documentos con ícono por tipo, nombre, etiquetas IA y fecha
- **Barra de búsqueda** y filtro por tipo (Estatutos, Contratos, Actas, RUT, Registros, Poderes)
- **Carga de archivos:** botón + zona de drag-and-drop
- **Formatos aceptados:** PDF, DOCX, XLSX (hasta 50 MB)
- **Etiquetado automático simulado:** al cargar un documento, la IA lo "indexa" y asigna etiquetas de contexto
- Acciones por documento: Ver · Descargar · Eliminar

#### Pestaña 3 — Tareas (Kanban)

Tablero Kanban con **4 columnas:**

```
[ Por Hacer ] → [ En Progreso ] → [ En Revisión ] → [ Completado ]
```

**Funcionalidades:**
- **Drag & Drop** real entre columnas
- **Botones de movimiento** (◀ ▶) por tarjeta como alternativa al drag
- **Prioridades** con código de color: 🔴 Urgente · 🟠 Alta · 🔵 Media · ⚪ Normal
- **Vinculación a documentos:** cada tarea puede asociarse a un documento del cliente
- **Fecha de vencimiento** visible en cada tarjeta
- **Filtros:** Todas · Urgente · Esta semana
- **Nueva tarea** vía modal con título, prioridad, vencimiento, documento vinculado y descripción

#### Pestaña 4 — Consulta IA

Interfaz de chat con el asistente legal personalizado del cliente.

**Panel de contexto activo (izquierda):**

| Capa | Contenido | Estado |
|---|---|---|
| Corpus Open Legal | CST · CGP · Ley 2452/2025 · Constitución | ON |
| Documentos del Cliente | N documentos indexados del workspace | ON |

**Consultas sugeridas precargadas:**
- Obligaciones ante Cámara de Comercio
- Reforma estatutaria Ley 2452/2025
- Checklist cumplimiento DIAN
- Análisis de riesgos del objeto social
- Asamblea ordinaria

**Envío:** botón "Consultar" o `Enter` en el campo de texto.

---

### 3.5 Legal-AI Core (Global)

Chat de IA independiente del workspace, con:

- **Modo General:** consultas sin contexto de cliente específico
- **Modo Cliente:** selecciona un cliente del listado lateral para activar su base de conocimiento
- **Base normativa configurable:** checkboxes para activar/desactivar: CST, CGP, Ley 2452/2025, Constitución, Código de Comercio, NIIF Colombia

---

### 3.6 Repositorio Inteligente

Tabla consolidada de **todos los documentos de todos los clientes** con:

| Columna | Descripción |
|---|---|
| Documento | Nombre con ícono de tipo |
| Cliente | Empresa propietaria del documento |
| Tipo | Categoría del documento |
| Etiquetas IA | Tags asignados automáticamente |
| Fecha | Fecha de carga |
| Acciones | Ver · Descargar |

**Filtros:** por cliente, tipo de documento y rango de fecha.

---

### 3.7 Agenda de Cumplimiento

Obligaciones administrativas clasificadas en tres grupos:

| Grupo | Color | Criterio |
|---|---|---|
| Urgente | 🔴 Rojo | Próximos 15 días |
| Próximamente | 🟡 Ámbar | 15 a 60 días |
| Completado | 🟢 Verde | Ejecutado este mes |

**Obligaciones precargadas en demo:**

| Obligación | Cliente | Vencimiento | Estado |
|---|---|---|---|
| Renovación Matrícula Mercantil | Constructora Andina | 31 Dic 2025 | Urgente |
| Asamblea Ordinaria | TechPyme Colombia | 31 Mar 2025 | Urgente |
| Declaración Renta | Clínica Salud Integral | 18 Abr 2025 | Urgente |
| Declaración Renta | TechPyme Colombia | 18 Abr 2025 | Próximamente |
| Renovación habilitación IPS | Clínica Salud Integral | 01 Ago 2025 | Próximamente |
| Actas anuales | Constructora Andina | 31 Mar 2026 | Próximamente |
| Actualización RUT | Distribuidora El Pino | — | Completado |
| ICA Q1 2025 | TechPyme Colombia | — | Completado |

---

## 4. Flujo de Creación de Cliente (Modal 3 pasos)

### Paso 1 — Datos básicos
- Razón Social / Nombre *
- Tipo de sociedad (S.A.S, S.A., Ltda., E.U., Persona Natural, ESAL)
- Sector económico
- Objeto social (contexto principal para la IA) *
- NIT
- Fecha inicio de iguala
- Email de contacto

### Paso 2 — Carga de 5 documentos críticos
| # | Documento | Uso |
|---|---|---|
| 1 | Estatutos Sociales | Contexto constitutivo + objeto social |
| 2 | RUT Empresa | Identificación tributaria |
| 3 | Últimas Actas | Estado societario reciente |
| 4 | Contrato de Iguala | Formalización de la relación jurídica |
| 5 | Poderes / Representación | Validación del representante legal |

### Paso 3 — Confirmación
El sistema confirma:
- ✅ Workspace aislado creado
- ⏳ Documentos indexados por IA
- ✅ Alertas de cumplimiento activadas
- ✅ Kanban de tareas inicializado
- ✅ Repositorio de cliente listo

---

## 5. Motor de IA — Respuestas Especializadas

El asistente detecta la temática de la consulta y responde con contenido jurídico colombiano real:

| Tema detectado | Palabras clave | Respuesta |
|---|---|---|
| Asamblea ordinaria | asamblea, junta | Requisitos, plazos, quórum, documentos (Código de Comercio Art. 420–422) |
| Reforma estatutaria | reforma, estatut, 2452 | Requisitos Ley 2452/2025, mayorías, formalización, novedad firma digital |
| Cumplimiento DIAN | DIAN, renta, tributar, checklist | Checklist completo IVA, retención, renta, información exógena |
| Riesgos legales | riesgo, objeto social | Análisis riesgos: desactualización estatutaria, objeto restrictivo, representación |
| Matrícula mercantil | matrícula, cámara | Proceso de renovación, plazos, tarifas 2025, consecuencias del incumplimiento |
| Otras consultas | — | Respuesta general orientativa con sugerencias de precisión |

**Modelo de capas RAG simulado:**
```
Prompt = Sistema base + Corpus Open Legal + Objeto social del cliente + Documentos cargados + Consulta del usuario
```

---

## 6. Especificaciones Técnicas

### 6.1 Stack actual (frontend estático)

| Elemento | Tecnología |
|---|---|
| Estructura | HTML5 semántico |
| Estilos | CSS3 con custom properties (design tokens) |
| Lógica | JavaScript ES6+ vanilla (sin dependencias) |
| Tipografía | Playfair Display + Inter (Google Fonts) |
| Íconos | Emojis Unicode (sin librería adicional) |
| Persistencia | En memoria (sesión actual — sin backend) |

### 6.2 Funcionalidades interactivas implementadas

- [x] Navegación SPA entre vistas (sin recarga de página)
- [x] Sidebar colapsable
- [x] Filtros de clientes (todos / activos / por renovar)
- [x] Apertura de workspace por cliente
- [x] Cambio entre 4 pestañas del workspace
- [x] Kanban drag & drop entre columnas
- [x] Botones de movimiento de tarjetas (◀ ▶)
- [x] Filtros Kanban (todas / urgente / esta semana)
- [x] Modal creación de cliente (3 pasos con validación)
- [x] Modal creación de tarea con todos los campos
- [x] Carga de archivos (clic + drag & drop)
- [x] Chat IA con indicador de escritura animado
- [x] Consultas sugeridas en sidebar del chat
- [x] Selección de cliente en modo IA global
- [x] Toast de notificaciones
- [x] Diseño responsive (desktop, tablet, móvil)

### 6.3 Diseño — Tokens heredados de Open Legal

| Token | Valor | Uso |
|---|---|---|
| `--col-primary` | `#1a3a2a` | Verde oscuro — fondo sidebar, headers |
| `--col-accent` | `#c8b882` | Dorado — CTAs, badges, acentos |
| `--col-bg` | `#f5f0e8` | Crema — fondo general |
| `--col-border` | `#d4cdb8` | Bordes de cards y separadores |

---

## 7. Hoja de Ruta — Próximas Versiones

### Versión 1.1 — Backend y persistencia
- [ ] Base de datos real (PostgreSQL / Supabase)
- [ ] Autenticación de usuarios
- [ ] Persistencia de clientes, tareas y documentos entre sesiones
- [ ] API REST para gestión de workspaces

### Versión 1.2 — IA real con RAG
- [ ] Integración con API de Claude (Anthropic)
- [ ] Implementar LangChain o LlamaIndex para índices vectoriales por cliente
- [ ] Upload real de PDFs con extracción de texto y vectorización
- [ ] Base vectorial segmentada por cliente (ChromaDB / Pinecone)
- [ ] Prompt engineering con objeto social como contexto fijo

### Versión 1.3 — Integraciones externas
- [ ] Webhooks para alertas por email (SendGrid / Resend)
- [ ] Integración con Google Calendar / Outlook para reuniones
- [ ] Exportación de documentos a PDF
- [ ] Notificaciones push de vencimientos
- [ ] Conexión con RUES (Registro Único Empresarial) para datos automáticos

### Versión 2.0 — Flujo de trabajo autónomo
- [ ] Agente IA que genera checklists automáticamente al crear un cliente
- [ ] Predicción de obligaciones futuras según tipo de sociedad y sector
- [ ] Generación de borradores de actas, convocatorias y minutas
- [ ] Dashboard ejecutivo con métricas de riesgo por portafolio de clientes

---

## 8. Acceso al Módulo

**URL directa:**
```
/asesoria-corporativa.html
```

**Desde el sitio principal:**  
Sección **Servicios** → Banner "🏢 Asesoría Corporativa" → botón **Abrir módulo →**

---

## 9. Consideraciones para Producción

Antes de llevar este módulo a producción real se recomienda:

1. **Reemplazar datos demo** por conexión a base de datos real
2. **Conectar la IA** a la API de Claude con prompts del sistema por cliente
3. **Implementar autenticación** para aislar los datos del abogado
4. **Revisar HABEAS DATA** — los documentos de clientes son datos sensibles y deben estar cifrados en reposo
5. **Configurar CORS** si el frontend consume APIs externas
6. **Pruebas de carga** antes de agregar múltiples usuarios concurrentes

---

*Documento generado para Open Legal — Módulo Asesoría Corporativa v1.0*
