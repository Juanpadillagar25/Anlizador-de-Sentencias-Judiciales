/* ===========================
   OPEN LEGAL — ASESORÍA CORPORATIVA
   Hub de Gestión Legal Multi-Cliente
   =========================== */

/* ─── DATA ─── */
const CLIENTS = [
  {
    id: 'tech-pyme',
    name: 'TechPyme Colombia',
    type: 'S.A.S', sector: 'Tecnología',
    nit: '901.234.567-8', status: 'active',
    renewal: '2026-12-31',
    email: 'legal@techpyme.co',
    color: '#1a3a2a',
    objeto: 'Desarrollo de software, consultoría tecnológica y comercialización de soluciones digitales para el sector empresarial colombiano.',
    tasks: [
      { id: 1, title: 'Preparar reforma de estatutos', col: 'inprogress', priority: 'high', due: '2025-06-15', doc: 'Estatutos Sociales' },
      { id: 2, title: 'Convocar asamblea ordinaria', col: 'todo', priority: 'urgent', due: '2025-03-31', doc: null },
      { id: 3, title: 'Actualizar composición accionaria', col: 'todo', priority: 'medium', due: '2025-07-01', doc: 'Actas' },
      { id: 4, title: 'Revisar contratos con proveedores', col: 'review', priority: 'low', due: '2025-06-30', doc: null },
      { id: 5, title: 'Renovar registro de marca EUIPO', col: 'done', priority: 'medium', due: '2025-05-01', doc: null },
    ],
    documents: [
      { name: 'Estatutos Sociales 2023', type: 'Estatutos', date: '2023-03-15', tags: ['constitutivo', 'vigente', 'objeto social'] },
      { name: 'RUT TechPyme Colombia', type: 'RUT', date: '2024-01-10', tags: ['tributario', 'DIAN'] },
      { name: 'Acta Asamblea Dic 2024', type: 'Actas', date: '2024-12-20', tags: ['asamblea', 'estados financieros'] },
      { name: 'Contrato Iguala 2025', type: 'Contratos', date: '2025-01-01', tags: ['iguala', 'asesoría legal'] },
    ],
    obligations: [
      { title: 'Asamblea Ordinaria', due: '2025-03-31', status: 'urgent' },
      { title: 'Declaración de Renta', due: '2025-04-18', status: 'urgent' },
      { title: 'Renovación Matrícula Mercantil', due: '2025-12-31', status: 'ok' },
    ],
    aiQueries: [
      { q: '¿Requisitos para reforma estatutaria según Ley 2452/2025?', date: 'Hoy, 10:30 AM' },
      { q: 'Checklist asamblea ordinaria SAS Colombia', date: 'Ayer, 3:15 PM' },
    ]
  },
  {
    id: 'constructora',
    name: 'Constructora Andina S.A.S',
    type: 'S.A.S', sector: 'Construcción',
    nit: '800.456.789-2', status: 'renewal',
    renewal: '2025-12-31',
    email: 'gerencia@constructoraandina.com',
    color: '#7c3a1a',
    objeto: 'Construcción, diseño y remodelación de obras civiles, vivienda y proyectos de infraestructura en el territorio colombiano.',
    tasks: [
      { id: 6, title: 'Renovar matrícula mercantil', col: 'todo', priority: 'urgent', due: '2025-12-31', doc: 'Matrícula Mercantil' },
      { id: 7, title: 'Preparar convocatoria asamblea', col: 'inprogress', priority: 'high', due: '2026-03-31', doc: null },
      { id: 8, title: 'Revisar contratos de obra vigentes', col: 'done', priority: 'medium', due: '2025-05-15', doc: null },
    ],
    documents: [
      { name: 'Estatutos Constructora Andina', type: 'Estatutos', date: '2020-06-10', tags: ['constitutivo', 'construcción'] },
      { name: 'RUT Constructora Andina', type: 'RUT', date: '2024-02-01', tags: ['tributario'] },
      { name: 'Matrícula Mercantil 2024', type: 'Registros', date: '2024-01-15', tags: ['cámara de comercio', 'renovación'] },
    ],
    obligations: [
      { title: 'Renovación Matrícula Mercantil', due: '2025-12-31', status: 'urgent' },
      { title: 'Actas anuales obligatorias', due: '2026-03-31', status: 'soon' },
    ],
    aiQueries: [
      { q: 'Requisitos renovación matrícula mercantil 2025', date: 'Hace 3 días' },
    ]
  },
  {
    id: 'clinica',
    name: 'Clínica Salud Integral',
    type: 'S.A.S', sector: 'Salud',
    nit: '900.789.012-5', status: 'active',
    renewal: '2026-06-30',
    email: 'admin@clinicasalud.co',
    color: '#1a2a5a',
    objeto: 'Prestación de servicios de salud, consulta médica especializada, laboratorio clínico y procedimientos ambulatorios habilitados ante la Secretaría de Salud.',
    tasks: [
      { id: 9,  title: 'Renovar habilitación Secretaría de Salud', col: 'todo', priority: 'high', due: '2025-08-01', doc: null },
      { id: 10, title: 'Declaración renta personas jurídicas', col: 'inprogress', priority: 'urgent', due: '2025-04-18', doc: null },
      { id: 11, title: 'Actualizar manual de calidad IPS', col: 'review', priority: 'medium', due: '2025-07-01', doc: null },
    ],
    documents: [
      { name: 'Estatutos Clínica Salud Integral', type: 'Estatutos', date: '2019-09-01', tags: ['salud', 'habilitación IPS'] },
      { name: 'Resolución de Habilitación', type: 'Registros', date: '2023-08-15', tags: ['Secretaría Salud', 'habilitación'] },
      { name: 'RUT Clínica', type: 'RUT', date: '2024-01-20', tags: ['tributario'] },
    ],
    obligations: [
      { title: 'Declaración de Renta', due: '2025-04-18', status: 'urgent' },
      { title: 'Renovación habilitación IPS', due: '2025-08-01', status: 'soon' },
    ],
    aiQueries: []
  },
  {
    id: 'distribuidora',
    name: 'Distribuidora El Pino',
    type: 'Ltda.', sector: 'Comercio',
    nit: '700.234.567-1', status: 'active',
    renewal: '2026-03-31',
    email: 'info@elpino.com.co',
    color: '#2d5a1a',
    objeto: 'Distribución y comercialización de productos de consumo masivo, abarrotes y artículos del hogar a nivel regional.',
    tasks: [
      { id: 12, title: 'Redactar acuerdo de socios actualizado', col: 'todo', priority: 'medium', due: '2025-07-15', doc: null },
      { id: 13, title: 'Verificar obligaciones ICA municipio', col: 'done', priority: 'low', due: '2025-05-20', doc: null },
    ],
    documents: [
      { name: 'Estatutos El Pino Ltda.', type: 'Estatutos', date: '2015-03-10', tags: ['constitutivo', 'comercio'] },
      { name: 'Acta Modificación 2022', type: 'Actas', date: '2022-11-15', tags: ['modificación estatutos', 'socios'] },
      { name: 'RUT El Pino', type: 'RUT', date: '2024-01-05', tags: ['tributario', 'actualizado'] },
      { name: 'Contrato Distribución Alpina', type: 'Contratos', date: '2024-06-01', tags: ['comercial', 'distribución'] },
    ],
    obligations: [
      { title: 'ICA trimestral Q2', due: '2025-07-31', status: 'ok' },
      { title: 'Renovación matrícula mercantil', due: '2025-12-31', status: 'ok' },
    ],
    aiQueries: [
      { q: '¿Cómo modificar el acuerdo de socios en sociedad Ltda.?', date: 'Hace 1 semana' },
    ]
  }
];

/* AI mock responses */
const AI_RESPONSES = {
  asamblea: `**Requisitos para Asamblea Ordinaria — SAS Colombia**\n\nSegún el Código de Comercio (Art. 420–422) y la Ley 1258 de 2008:\n\n**1. Convocatoria:**\n- Mínimo 15 días hábiles de anticipación\n- Aviso en el domicilio social o por correo certificado a cada accionista\n- Debe indicar: fecha, hora, lugar y orden del día\n\n**2. Quórum deliberatorio:**\n- La asamblea puede deliberar con cualquier número plural de accionistas (salvo restricción estatutaria)\n\n**3. Documentos a preparar:**\n- Estados financieros con notas (certificados por contador o revisor fiscal)\n- Informe de gestión del representante legal\n- Proyecto de distribución de utilidades\n- Acta de asamblea del año anterior para referencia\n\n**4. Obligación legal:**\nDebe celebrarse **dentro de los 3 primeros meses del año**. Incumplirlo puede generar sanciones de la Superintendencia de Sociedades.\n\n**⚠️ Acción recomendada:** Generar convocatoria inmediata dado el vencimiento próximo.`,

  reforma: `**Reforma Estatutaria — Requisitos según Ley 2452 de 2025**\n\nLa Ley 2452/2025 (Reforma al Código de Comercio) establece los siguientes pasos:\n\n**1. Aprobación en Asamblea/Junta:**\n- Mayoría cualificada: mínimo 70% de las acciones suscritas\n- Debe figurar en el orden del día convocado\n\n**2. Documentación requerida:**\n- Acta de la reunión donde se aprobó la reforma\n- Texto comparativo del estatuto (artículos antes y después)\n- Certificado de existencia y representación legal vigente\n\n**3. Formalización notarial y registro:**\n- Escritura pública ante notaría (reforma de S.A.) o documento privado (SAS)\n- Registro en Cámara de Comercio dentro de los **30 días** siguientes\n- Tarifa de registro según cuantía de capital reformado\n\n**4. Novedad Ley 2452/2025:**\nSe habilita la **firma digital de documentos societarios** reconocida ante Cámara de Comercio, agilizando el proceso de inscripción.\n\n**Checklist generado automáticamente para este cliente →** *(ver pestaña Tareas)*`,

  dian: `**Checklist de Cumplimiento DIAN — Colombia 2025**\n\nObligaciones tributarias según el tipo de contribuyente:\n\n**📋 Obligaciones periódicas:**\n- [ ] IVA bimestral/cuatrimestral (según ventas del año anterior)\n- [ ] Retención en la fuente mensual (si aplica como agente retenedor)\n- [ ] Industria y Comercio (ICA) ante el municipio\n- [ ] Declaración de activos en el exterior (si aplica)\n\n**📅 Obligaciones anuales:**\n- [ ] **Renta personas jurídicas** — vence según dígito del NIT (Abril–Mayo)\n- [ ] Información Exógena (Reporte de Medios Magnéticos)\n- [ ] Declaración de patrimonio (si supera el umbral)\n\n**🔴 Riesgo identificado para este cliente:**\nSe detecta que la fecha de vencimiento de renta se aproxima. Recomiendo iniciar la preparación de estados financieros con el contador designado a la brevedad.\n\n**Referencia normativa:** ET Art. 240, Resolución DIAN 000124/2021`,

  riesgos: `**Análisis de Riesgos Legales — Objeto Social**\n\nBas ado en el objeto social y documentos indexados:\n\n**🔴 Riesgos Altos:**\n1. **Desactualización estatutaria:** Si los estatutos datan de más de 3 años sin reforma, pueden no reflejar la actividad real, generando vulnerabilidad ante demandas de socios o terceros.\n2. **Ausencia de pacto de socios formalizado:** Sin acuerdo de accionistas, cualquier conflicto societario se resuelve únicamente por estatutos, limitando la autonomía privada.\n\n**🟡 Riesgos Medios:**\n3. **Objeto social restrictivo:** Un objeto social muy específico limita operaciones fuera del giro ordinario, exponiendo a la empresa a responsabilidades por actos ultra vires.\n4. **Representación legal no actualizada:** Si el representante legal ha cambiado sin actualizar el certificado de existencia, los contratos firmados pueden ser cuestionados.\n\n**🟢 Buenas prácticas detectadas:**\n- Documentación tributaria (RUT) al día\n- Contrato de iguala formalizado\n\n**Recomendación inmediata:** Auditoría estatutaria integral + revisión de poderes vigentes.`,

  matricula: `**Renovación Matrícula Mercantil — Proceso 2025**\n\nSegún la Ley 1727 de 2014 y Decreto 1074 de 2015:\n\n**📅 Plazo:**\nEnero 1 – Marzo 31 de cada año. Después del 31 de marzo genera **multas** por tarifa vigente.\n\n**📋 Pasos:**\n1. Ingresar a **www.ccb.org.co** (u otras cámaras según domicilio)\n2. Autenticarse con usuario y contraseña del representante legal\n3. Diligenciar el formulario RUES de renovación\n4. Adjuntar estados financieros del año anterior (para grandes empresas)\n5. Liquidar y pagar la tarifa según activos declarados\n\n**💰 Tarifas 2025 (CCB):**\n- Microempresa (activos hasta 500 SMLMV): ~$104.000\n- Pequeña empresa (500–5.000 SMLMV): ~$379.000 – $892.000\n- Mediana empresa: desde $1.200.000\n\n**⚠️ Consecuencia del no renovar:**\nCancelación de la matrícula y restricciones para contratar con el Estado (SECOP) ni participar en licitaciones.\n\n**Fecha límite crítica identificada para este cliente.** ¿Genero la tarea de recordatorio en el Kanban?`,

  default: `**Consulta recibida — Procesando con base normativa Open Legal**\n\nHe analizado tu consulta utilizando el corpus jurídico colombiano disponible (CST, CGP, Código de Comercio, Ley 2452/2025) y los documentos específicos de este cliente.\n\n**Observaciones generales:**\nPara brindarte una respuesta más precisa, considera especificar:\n- El acto jurídico específico que necesitas formalizar\n- Las partes involucradas (personas naturales/jurídicas)\n- El plazo o urgencia de la actuación\n\nPuedo ayudarte con: contratos, actas, certificaciones, obligaciones ante Cámara de Comercio, DIAN, Superintendencias, Registros Públicos, y procesos laborales y comerciales.\n\n¿Deseas que profundice en algún aspecto en particular?`
};

/* ─── STATE ─── */
let currentView = 'clients';
let activeClient = null;
let activeWsTab = 'overview';
let modalStep = 0;
let taskNextId = 20;
let draggedTask = null;
let selectedGaiClient = null;

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  setTodayChip();
  renderClientCards();
  renderRepository();
  renderCompliance();
  renderGaiClientList();
  initNavigation();
  initSidebar();
  initModal();
  initGlobalAI();
  initFileUpload();
});

/* ─── DATE CHIP ─── */
function setTodayChip() {
  const chip = document.getElementById('today-chip');
  if (chip) chip.textContent = new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/* ─── NAVIGATION ─── */
function initNavigation() {
  document.querySelectorAll('.sidebar-link[data-view]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const view = link.dataset.view;
      switchView(view);
    });
  });
}

function switchView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const target = document.getElementById('view-' + view);
  if (target) target.classList.add('active');
  const link = document.querySelector(`.sidebar-link[data-view="${view}"]`);
  if (link) link.classList.add('active');
  const labels = { clients: 'Panel de Clientes', dashboard: 'Dashboard', ai: 'Legal-AI Core', repository: 'Repositorio Inteligente', compliance: 'Agenda de Cumplimiento', workspace: 'Workspace Cliente' };
  const bc = document.getElementById('bc-current');
  if (bc) bc.textContent = labels[view] || view;
  currentView = view;
}

/* ─── SIDEBAR TOGGLE ─── */
function initSidebar() {
  const btn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const main = document.getElementById('app-main');
  if (!btn) return;
  btn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    main.classList.toggle('shifted');
    btn.textContent = sidebar.classList.contains('collapsed') ? '›' : '‹';
  });
}

/* ─── CLIENT CARDS ─── */
function renderClientCards(filter = 'all') {
  const grid = document.getElementById('clients-grid');
  if (!grid) return;
  const filtered = filter === 'all' ? CLIENTS : CLIENTS.filter(c => c.status === filter || (filter === 'renewal' && c.status === 'renewal'));
  grid.innerHTML = filtered.map(client => `
    <div class="client-card" data-id="${client.id}">
      <span class="cc-status status-${client.status}">${client.status === 'active' ? 'Activo' : 'Por renovar'}</span>
      <div class="cc-header">
        <div class="cc-avatar" style="background:${client.color}">${client.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
        <div><div class="cc-title">${client.name}</div><div class="cc-type">${client.type} · ${client.sector}</div></div>
      </div>
      <div class="cc-meta">
        <div class="cc-meta-row"><span>🪪</span><span>${client.nit}</span></div>
        <div class="cc-meta-row"><span>📧</span><span>${client.email}</span></div>
        <div class="cc-meta-row"><span>📅</span><span>Renovación iguala: ${formatDate(client.renewal)}</span></div>
        <div class="cc-meta-row"><span>📋</span><span>${pendingTasks(client)} tareas pendientes · ${client.documents.length} documentos</span></div>
      </div>
      <div class="cc-footer">
        <button class="cc-action" data-client="${client.id}" data-tab="ai-client">🤖 Consultar IA</button>
        <button class="cc-action primary-action" data-client="${client.id}" data-tab="overview">Abrir workspace →</button>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-client]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openWorkspace(btn.dataset.client, btn.dataset.tab);
    });
  });
  grid.querySelectorAll('.client-card').forEach(card => {
    card.addEventListener('click', () => openWorkspace(card.dataset.id, 'overview'));
  });

  document.querySelectorAll('.ftab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderClientCards(tab.dataset.filter);
    });
  });
}

function pendingTasks(client) {
  return client.tasks.filter(t => t.col !== 'done').length;
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ─── WORKSPACE ─── */
function openWorkspace(clientId, tab = 'overview') {
  activeClient = CLIENTS.find(c => c.id === clientId);
  if (!activeClient) return;
  renderWorkspaceHeader();
  renderOverviewTab();
  renderDocumentsTab();
  renderKanban();
  renderAiTab();
  switchView('workspace');
  const bc = document.getElementById('bc-current');
  if (bc) bc.textContent = activeClient.name;
  switchWsTab(tab);
}

function renderWorkspaceHeader() {
  const hdr = document.getElementById('workspace-hdr');
  if (!hdr || !activeClient) return;
  hdr.innerHTML = `
    <button class="wh-back" id="ws-back-btn">← Clientes</button>
    <div class="wh-av" style="background:${activeClient.color}">${activeClient.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
    <div class="wh-info">
      <div class="wh-name">${activeClient.name}</div>
      <div class="wh-meta">${activeClient.type} · ${activeClient.sector} · NIT: ${activeClient.nit}</div>
    </div>
    <span class="wh-badge ${activeClient.status}">${activeClient.status === 'active' ? 'Activo' : 'Por renovar'}</span>
    <div class="wh-actions">
      <button class="btn-outline-sm" style="color:rgba(255,255,255,.8);border-color:rgba(255,255,255,.3)">✏️ Editar</button>
      <button class="btn-primary-sm" onclick="switchWsTab('ai-client')">🤖 Consultar IA</button>
    </div>
  `;
  document.getElementById('ws-back-btn').addEventListener('click', () => switchView('clients'));
  document.querySelectorAll('.ws-tab').forEach(tab => {
    tab.addEventListener('click', () => switchWsTab(tab.dataset.tab));
  });
}

function switchWsTab(tab) {
  activeWsTab = tab;
  document.querySelectorAll('.ws-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.ws-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('tab-' + tab);
  if (panel) panel.classList.add('active');
}

/* ─── OVERVIEW TAB ─── */
function renderOverviewTab() {
  if (!activeClient) return;
  const c = activeClient;
  // client info
  const infoEl = document.getElementById('ov-client-info');
  if (infoEl) infoEl.innerHTML = [
    ['Razón Social', c.name],
    ['Tipo', `${c.type} · ${c.sector}`],
    ['NIT', c.nit],
    ['Email', c.email],
    ['Objeto Social', c.objeto],
    ['Renovación iguala', formatDate(c.renewal)],
  ].map(([l, v]) => `<div class="ov-info-row"><span class="ov-info-label">${l}</span><span class="ov-info-val">${v}</span></div>`).join('');

  // critical docs
  const docsEl = document.getElementById('ov-docs');
  if (docsEl) docsEl.innerHTML = c.documents.slice(0, 5).map(d => `
    <div class="crit-doc">
      <div class="doc-ico-sm">📄</div>
      <div><div class="doc-nm">${d.name}</div><div class="doc-tp">${d.type} · ${formatDate(d.date)}</div></div>
    </div>
  `).join('') || '<p style="color:#888;font-size:12px;">Sin documentos cargados</p>';

  // obligations
  const oblEl = document.getElementById('ov-obligations');
  if (oblEl) oblEl.innerHTML = c.obligations.map(ob => `
    <div class="ob-item ${ob.status}-ob">
      <span class="ci-dot ${ob.status === 'urgent' ? 'red-dot' : ob.status === 'soon' ? 'amber-dot' : 'green-dot'}"></span>
      <span class="ob-title">${ob.title}</span>
      <span class="ob-due ${ob.status === 'urgent' ? 'red-txt' : ob.status === 'soon' ? '' : 'green-txt'}">${ob.due}</span>
    </div>
  `).join('') || '<p style="color:#888;font-size:12px;">Sin obligaciones próximas</p>';

  // ai queries
  const qEl = document.getElementById('ov-ai-queries');
  if (qEl) qEl.innerHTML = c.aiQueries.length ? c.aiQueries.map(q => `
    <div class="rq-item" onclick="switchWsTab('ai-client')">
      <div class="rq-text">"${q.q}"</div>
      <div class="rq-time">${q.date}</div>
    </div>
  `).join('') : '<p style="color:#888;font-size:12px;">Sin consultas previas. Usa la pestaña IA para hacer tu primera consulta.</p>';
}

/* ─── DOCUMENTS TAB ─── */
function renderDocumentsTab() {
  if (!activeClient) return;
  const grid = document.getElementById('docs-grid');
  if (!grid) return;
  const typeIcons = { 'Estatutos': '📋', 'RUT': '🪪', 'Actas': '📝', 'Contratos': '📑', 'Registros': '🏛️', 'Poderes': '🔏' };
  grid.innerHTML = activeClient.documents.map(d => `
    <div class="doc-card">
      <div class="dc-header">
        <div class="dc-ico">${typeIcons[d.type] || '📄'}</div>
        <span class="dc-type">${d.type}</span>
      </div>
      <div class="dc-name">${d.name}</div>
      <div class="dc-tags">${d.tags.map(t => `<span class="dc-tag">${t}</span>`).join('')}</div>
      <div class="dc-footer">
        <span class="dc-date">${formatDate(d.date)}</span>
        <div class="dc-actions">
          <button class="dc-btn" title="Ver">👁</button>
          <button class="dc-btn" title="Descargar">⬇</button>
          <button class="dc-btn" title="Eliminar">🗑</button>
        </div>
      </div>
    </div>
  `).join('');

  // upload zone
  const zone = document.getElementById('upload-zone');
  const trigger = document.getElementById('trigger-file');
  const fileInput = document.getElementById('file-input');
  if (trigger && fileInput) trigger.addEventListener('click', () => fileInput.click());
  if (fileInput) fileInput.addEventListener('change', handleFileUpload);
  if (zone) {
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.style.borderColor = 'var(--col-accent)'; });
    zone.addEventListener('dragleave', () => { zone.style.borderColor = ''; });
    zone.addEventListener('drop', e => { e.preventDefault(); zone.style.borderColor = ''; handleDrop(e.dataTransfer.files); });
  }
  const uploadBtn = document.getElementById('btn-upload-doc');
  if (uploadBtn) uploadBtn.addEventListener('click', () => fileInput && fileInput.click());
}

function handleFileUpload(e) { simulateUpload(Array.from(e.target.files)); }
function handleDrop(files) { simulateUpload(Array.from(files)); }
function simulateUpload(files) {
  if (!files.length || !activeClient) return;
  files.forEach(file => {
    setTimeout(() => {
      activeClient.documents.push({ name: file.name.replace(/\.[^.]+$/, ''), type: 'Documento', date: new Date().toISOString().split('T')[0], tags: ['nuevo', 'sin clasificar — IA indexando...'] });
      renderDocumentsTab();
      showToast(`"${file.name}" cargado. IA etiquetando automáticamente...`);
    }, 800);
  });
}

/* ─── KANBAN ─── */
function renderKanban() {
  if (!activeClient) return;
  const cols = ['todo', 'inprogress', 'review', 'done'];
  cols.forEach(col => {
    const el = document.getElementById('kcards-' + col);
    const count = document.getElementById('kcount-' + col);
    if (!el) return;
    const tasks = activeClient.tasks.filter(t => t.col === col);
    el.innerHTML = tasks.map(t => buildTaskCard(t)).join('');
    if (count) count.textContent = tasks.length;
    // drag/drop on column
    el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('drag-over'); });
    el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
    el.addEventListener('drop', e => { e.preventDefault(); el.classList.remove('drag-over'); dropTask(col); });
  });
  // card drag events
  document.querySelectorAll('.k-card').forEach(card => {
    card.setAttribute('draggable', 'true');
    card.addEventListener('dragstart', () => { draggedTask = parseInt(card.dataset.id); card.classList.add('dragging'); });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  });
  // add task buttons
  document.querySelectorAll('.k-add-btn').forEach(btn => {
    btn.addEventListener('click', () => openNewTaskModal(btn.dataset.col));
  });
  // move buttons
  document.querySelectorAll('.kc-move').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); moveTask(parseInt(btn.dataset.id), btn.dataset.dir); });
  });

  // new task main button
  const newTaskBtn = document.getElementById('btn-new-task');
  if (newTaskBtn) newTaskBtn.onclick = () => openNewTaskModal('todo');

  // filter chips
  document.querySelectorAll('.kf-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.kf-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      filterKanban(chip.dataset.kfilter);
    });
  });
}

function buildTaskCard(t) {
  const cols = ['todo', 'inprogress', 'review', 'done'];
  const idx = cols.indexOf(t.col);
  const canLeft = idx > 0;
  const canRight = idx < cols.length - 1;
  return `
    <div class="k-card" data-id="${t.id}" draggable="true">
      <div class="kc-priority priority-${t.priority}">${t.priority === 'urgent' ? '🔴 Urgente' : t.priority === 'high' ? '🟠 Alta' : t.priority === 'medium' ? '🔵 Media' : '⚪ Normal'}</div>
      <div class="kc-title">${t.title}</div>
      <div class="kc-footer">
        <span class="kc-due">📅 ${t.due || '—'}</span>
        ${t.doc ? `<span class="kc-doc">📎 ${t.doc}</span>` : ''}
      </div>
      <div class="kc-move-btns" style="margin-top:6px;">
        ${canLeft ? `<button class="kc-move" data-id="${t.id}" data-dir="left" title="Mover atrás">◀</button>` : '<span style="width:22px;display:inline-block;"></span>'}
        ${canRight ? `<button class="kc-move" data-id="${t.id}" data-dir="right" title="Mover adelante">▶</button>` : ''}
      </div>
    </div>
  `;
}

function dropTask(targetCol) {
  if (!draggedTask || !activeClient) return;
  const task = activeClient.tasks.find(t => t.id === draggedTask);
  if (task) { task.col = targetCol; renderKanban(); }
  draggedTask = null;
}

function moveTask(taskId, dir) {
  if (!activeClient) return;
  const cols = ['todo', 'inprogress', 'review', 'done'];
  const task = activeClient.tasks.find(t => t.id === taskId);
  if (!task) return;
  const idx = cols.indexOf(task.col);
  const newIdx = dir === 'right' ? Math.min(idx + 1, 3) : Math.max(idx - 1, 0);
  task.col = cols[newIdx];
  renderKanban();
}

function filterKanban(filter) {
  document.querySelectorAll('.k-card').forEach(card => {
    const taskId = parseInt(card.dataset.id);
    const task = activeClient ? activeClient.tasks.find(t => t.id === taskId) : null;
    if (!task) return;
    let show = true;
    if (filter === 'urgent') show = task.priority === 'urgent';
    if (filter === 'week') {
      const due = task.due ? new Date(task.due) : null;
      const now = new Date();
      const inWeek = new Date(now); inWeek.setDate(inWeek.getDate() + 7);
      show = due && due <= inWeek;
    }
    card.style.display = show ? '' : 'none';
  });
}

/* ─── NEW TASK MODAL ─── */
let newTaskTargetCol = 'todo';
function openNewTaskModal(col) {
  newTaskTargetCol = col;
  openModal('modal-new-task');
}
function initTaskModal() {
  const saveBtn = document.getElementById('save-task-btn');
  const cancelBtn = document.getElementById('cancel-task-btn');
  if (saveBtn) saveBtn.addEventListener('click', saveNewTask);
  if (cancelBtn) cancelBtn.addEventListener('click', () => closeModal('modal-new-task'));
}
function saveNewTask() {
  const title = document.getElementById('task-title').value.trim();
  if (!title) { document.getElementById('task-title').style.borderColor = 'red'; return; }
  if (!activeClient) return;
  activeClient.tasks.push({
    id: taskNextId++,
    title,
    col: newTaskTargetCol,
    priority: document.getElementById('task-priority').value,
    due: document.getElementById('task-due').value || null,
    doc: document.getElementById('task-doc').value || null,
  });
  closeModal('modal-new-task');
  document.getElementById('task-title').value = '';
  document.getElementById('task-due').value = '';
  renderKanban();
  showToast('Tarea creada exitosamente');
}

/* ─── AI TAB ─── */
function renderAiTab() {
  const countEl = document.getElementById('ai-docs-count');
  if (countEl && activeClient) countEl.textContent = `${activeClient.documents.length} documentos indexados`;
  const msgEl = document.getElementById('ai-messages');
  if (msgEl && msgEl.children.length === 0) appendAiMessage('system', `Soy el asistente legal IA de <strong>${activeClient?.name || 'este cliente'}</strong>. Tengo acceso al corpus Open Legal (CST, CGP, Ley 2452/2025, Constitución) más los ${activeClient?.documents.length || 0} documentos cargados.\n\n¿En qué te puedo ayudar hoy?`, 'ai-messages');

  // suggested queries
  document.querySelectorAll('.sq-btn').forEach(btn => {
    btn.addEventListener('click', () => sendAiMessage('ai-input', 'ai-messages', btn.dataset.query));
  });
  const sendBtn = document.getElementById('ai-send-btn');
  const inputEl = document.getElementById('ai-input');
  if (sendBtn) sendBtn.onclick = () => sendAiMessage('ai-input', 'ai-messages');
  if (inputEl) inputEl.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAiMessage('ai-input', 'ai-messages'); } });
}

function appendAiMessage(role, html, containerId = 'ai-messages') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const div = document.createElement('div');
  div.className = `ai-msg ${role === 'user' ? 'user-msg' : ''}`;
  div.innerHTML = `
    <div class="msg-avatar ${role === 'user' ? 'user-av' : ''}">${role === 'user' ? 'JP' : '🤖'}</div>
    <div class="msg-bubble ${role === 'user' ? 'user' : role === 'system' ? 'system' : 'ai'}">${markdownToHtml(html)}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator(containerId = 'ai-messages') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const div = document.createElement('div');
  div.className = 'ai-msg'; div.id = 'typing-' + containerId;
  div.innerHTML = `<div class="msg-avatar">🤖</div><div class="msg-bubble loading"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator(containerId = 'ai-messages') {
  const el = document.getElementById('typing-' + containerId);
  if (el) el.remove();
}

function sendAiMessage(inputId, containerId, overrideText = null) {
  const inputEl = document.getElementById(inputId);
  const text = overrideText || (inputEl ? inputEl.value.trim() : '');
  if (!text) return;
  if (inputEl) inputEl.value = '';
  appendAiMessage('user', text, containerId);
  appendTypingIndicator(containerId);
  setTimeout(() => {
    removeTypingIndicator(containerId);
    const response = getAiResponse(text);
    appendAiMessage('ai', response, containerId);
  }, 1400 + Math.random() * 800);
}

function getAiResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('asamblea') || q.includes('junta')) return AI_RESPONSES.asamblea;
  if (q.includes('reforma') || q.includes('estatut') || q.includes('2452')) return AI_RESPONSES.reforma;
  if (q.includes('dian') || q.includes('renta') || q.includes('tributar') || q.includes('checklist')) return AI_RESPONSES.dian;
  if (q.includes('riesgo') || q.includes('objeto social')) return AI_RESPONSES.riesgos;
  if (q.includes('matrícula') || q.includes('matricula') || q.includes('cámara') || q.includes('camara')) return AI_RESPONSES.matricula;
  return AI_RESPONSES.default;
}

function markdownToHtml(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    .replace(/\[ \]/g, '☐')
    .replace(/\[x\]/g, '☑')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>').replace(/$/, '</p>');
}

/* ─── GLOBAL AI ─── */
function initGlobalAI() {
  const msgEl = document.getElementById('gai-messages');
  if (msgEl) appendAiMessage('system', `**Legal-AI Core activo.** Modo general habilitado.\n\nPuedo ayudarte con consultas sobre derecho corporativo colombiano, cumplimiento normativo y gestión administrativa. Selecciona un cliente para activar su base de conocimiento personalizada.`, 'gai-messages');
  const sendBtn = document.getElementById('gai-send-btn');
  const inputEl = document.getElementById('gai-input');
  if (sendBtn) sendBtn.addEventListener('click', () => sendAiMessage('gai-input', 'gai-messages'));
  if (inputEl) inputEl.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAiMessage('gai-input', 'gai-messages'); } });
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => { document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); });
  });
}

function renderGaiClientList() {
  const list = document.getElementById('gai-client-list');
  if (!list) return;
  list.innerHTML = CLIENTS.map(c => `
    <div class="gai-client-item" data-gai-client="${c.id}">
      <div class="gai-av" style="background:${c.color}">${c.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
      <span>${c.name}</span>
    </div>
  `).join('');
  list.querySelectorAll('.gai-client-item').forEach(item => {
    item.addEventListener('click', () => {
      list.querySelectorAll('.gai-client-item').forEach(i => i.classList.remove('selected'));
      if (selectedGaiClient === item.dataset.gaiClient) { selectedGaiClient = null; } else { item.classList.add('selected'); selectedGaiClient = item.dataset.gaiClient; const c = CLIENTS.find(cl => cl.id === selectedGaiClient); if (c) { appendAiMessage('system', `Contexto activado para **${c.name}**. ${c.documents.length} documentos indexados. Objeto social: *"${c.objeto.slice(0, 100)}..."*`, 'gai-messages'); } }
    });
  });
}

/* ─── REPOSITORY ─── */
function renderRepository() {
  const tbody = document.getElementById('repo-tbody');
  if (!tbody) return;
  const allDocs = CLIENTS.flatMap(c => c.documents.map(d => ({ ...d, client: c.name, clientColor: c.color })));
  tbody.innerHTML = allDocs.map(d => `
    <tr>
      <td><div class="repo-doc-name">📄 ${d.name}</div></td>
      <td><span style="font-size:11px;font-weight:600;color:#555;">${d.client}</span></td>
      <td><span style="font-size:11px;">${d.type}</span></td>
      <td><div class="repo-tags">${d.tags.map(t => `<span class="repo-tag">${t}</span>`).join('')}</div></td>
      <td style="font-size:11px;color:#888;">${formatDate(d.date)}</td>
      <td><div class="repo-actions"><button class="repo-btn">👁 Ver</button><button class="repo-btn">⬇ Bajar</button></div></td>
    </tr>
  `).join('');
}

/* ─── COMPLIANCE ─── */
const ALL_OBLIGATIONS = [
  { title: 'Renovación Matrícula Mercantil', client: 'Constructora Andina S.A.S', due: '2025-12-31', status: 'urgent' },
  { title: 'Asamblea Ordinaria', client: 'TechPyme Colombia', due: '2025-03-31', status: 'urgent' },
  { title: 'Declaración Renta', client: 'Clínica Salud Integral', due: '2025-04-18', status: 'urgent' },
  { title: 'Declaración de Renta', client: 'TechPyme Colombia', due: '2025-04-18', status: 'soon' },
  { title: 'Renovación habilitación IPS', client: 'Clínica Salud Integral', due: '2025-08-01', status: 'soon' },
  { title: 'Actas anuales obligatorias', client: 'Constructora Andina S.A.S', due: '2026-03-31', status: 'soon' },
  { title: 'Actualización RUT', client: 'Distribuidora El Pino', due: '2025-05-10', status: 'done' },
  { title: 'ICA Q1 2025', client: 'TechPyme Colombia', due: '2025-04-30', status: 'done' },
];
function renderCompliance() {
  const buildCards = (list, cls) => list.map(ob => `
    <div class="comp-card ${cls}">
      <div class="comp-card-title">${ob.title}</div>
      <div class="comp-card-client">📌 ${ob.client}</div>
      <div class="comp-card-footer">
        <span class="comp-due ${cls === 'urgent' ? 'red' : cls === 'soon' ? 'amber' : 'green'}">${ob.due}</span>
        <span class="comp-action">${cls === 'done' ? '✅ Completado' : 'Ver detalle →'}</span>
      </div>
    </div>
  `).join('');
  const urgent = document.getElementById('comp-urgent');
  const soon = document.getElementById('comp-soon');
  const done = document.getElementById('comp-done-list');
  if (urgent) urgent.innerHTML = buildCards(ALL_OBLIGATIONS.filter(o => o.status === 'urgent'), 'urgent');
  if (soon) soon.innerHTML = buildCards(ALL_OBLIGATIONS.filter(o => o.status === 'soon'), 'soon');
  if (done) done.innerHTML = buildCards(ALL_OBLIGATIONS.filter(o => o.status === 'done'), 'done');
}

/* ─── MODAL: NEW CLIENT ─── */
function initModal() {
  document.getElementById('btn-new-client')?.addEventListener('click', () => { modalStep = 0; updateModalSteps(); openModal('modal-new-client'); });
  document.getElementById('modal-next-btn')?.addEventListener('click', advanceModal);
  document.getElementById('modal-prev-btn')?.addEventListener('click', retreatModal);
  document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.modal)));
  document.querySelectorAll('.modal-overlay').forEach(ov => ov.addEventListener('click', e => { if (e.target === ov) closeModal(ov.id); }));
  initTaskModal();
  initFileUploadItems();
}

function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
  if (id === 'modal-new-client') { modalStep = 0; updateModalSteps(); }
}

function advanceModal() {
  if (modalStep === 0) {
    const name = document.getElementById('nc-name').value.trim();
    if (!name) { document.getElementById('nc-name').style.borderColor = 'red'; return; }
    document.getElementById('nc-name').style.borderColor = '';
  }
  if (modalStep === 1) {
    const confirmName = document.getElementById('confirm-name');
    if (confirmName) confirmName.textContent = document.getElementById('nc-name').value.trim() || 'Nuevo Cliente';
    addNewClientToList();
  }
  if (modalStep < 2) { modalStep++; updateModalSteps(); }
  else { closeModal('modal-new-client'); showToast('Workspace creado exitosamente 🎉'); }
}
function retreatModal() { if (modalStep > 0) { modalStep--; updateModalSteps(); } }

function updateModalSteps() {
  document.querySelectorAll('.modal-panel').forEach((p, i) => p.classList.toggle('active', i === modalStep));
  document.querySelectorAll('.mstep').forEach((s, i) => { s.classList.toggle('active', i === modalStep); s.classList.toggle('done', i < modalStep); });
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  if (prevBtn) prevBtn.style.display = modalStep > 0 ? '' : 'none';
  if (nextBtn) nextBtn.textContent = modalStep === 2 ? '✓ Finalizar' : 'Siguiente →';
}

function addNewClientToList() {
  const name = document.getElementById('nc-name').value.trim();
  if (!name || CLIENTS.find(c => c.name === name)) return;
  const colors = ['#1a3a6a', '#3a1a6a', '#1a6a3a', '#6a3a1a'];
  CLIENTS.push({
    id: 'client-' + Date.now(), name, type: document.getElementById('nc-type').value,
    sector: document.getElementById('nc-sector').value, nit: document.getElementById('nc-nit').value || '—',
    status: 'active', renewal: document.getElementById('nc-start').value || '',
    email: document.getElementById('nc-email').value || '',
    color: colors[CLIENTS.length % colors.length],
    objeto: document.getElementById('nc-objeto').value || '',
    tasks: [], documents: [], obligations: [], aiQueries: []
  });
  renderClientCards();
  const badge = document.getElementById('sb-clients-count');
  if (badge) badge.textContent = CLIENTS.length;
}

/* ─── FILE UPLOAD ITEMS (modal) ─── */
function initFileUploadItems() {
  document.querySelectorAll('.ui-item').forEach(item => {
    const fileInput = item.querySelector('.hf');
    const statusEl = item.querySelector('.ui-status');
    if (fileInput && statusEl) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
          statusEl.textContent = '✓ Cargado';
          statusEl.classList.add('done-s');
          item.classList.add('uploaded');
        }
      });
    }
  });
}

/* ─── FILE UPLOAD (workspace) ─── */
function initFileUpload() {
  // re-init on each workspace open — handled in renderDocumentsTab
}

/* ─── TOAST ─── */
function showToast(msg) {
  let toast = document.getElementById('ol-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ol-toast';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#1a3a2a;color:#fff;padding:12px 20px;border-radius:10px;font-size:13px;font-weight:600;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.2);transition:opacity .3s;max-width:300px;';
    document.body.appendChild(toast);
  }
  toast.textContent = msg; toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}
