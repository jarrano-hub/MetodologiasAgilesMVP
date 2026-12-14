const STORAGE_KEY = "tallertrack_mvp_v1";

// Imagen de ejemplo integrada (SVG data URI) para demos rápidas sin archivos externos
const SAMPLE_BRAKE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
  <rect width="600" height="320" fill="#1e293b"/>
  <circle cx="220" cy="160" r="110" fill="#64748b" stroke="#94a3b8" stroke-width="8"/>
  <circle cx="220" cy="160" r="42" fill="#334155" stroke="#cbd5e1" stroke-width="4"/>
  <path d="M 295 75 A 120 120 0 0 1 325 230 L 285 215 A 85 85 0 0 0 265 100 Z" fill="#ef4444" opacity="0.9"/>
  <rect x="360" y="70" width="205" height="180" rx="12" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
  <text x="378" y="108" fill="#fbbf24" font-family="Segoe UI, sans-serif" font-size="16" font-weight="bold">EVIDENCIA DE TALLER</text>
  <text x="378" y="140" fill="#f8fafc" font-family="Segoe UI, sans-serif" font-size="14">Pastillas delanteras al 10%</text>
  <text x="378" y="166" fill="#cbd5e1" font-family="Segoe UI, sans-serif" font-size="13">Desgaste crítico en disco</text>
  <text x="378" y="192" fill="#cbd5e1" font-family="Segoe UI, sans-serif" font-size="13">delantero izquierdo.</text>
  <rect x="378" y="210" width="145" height="26" rx="6" fill="#b91c1c"/>
  <text x="390" y="228" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="12" font-weight="bold">CAMBIO SUGERIDO</text>
</svg>`);

const INITIAL_ORDERS = [
  {
    id: "ORD-101",
    plate: "KLPX-45",
    client: "Carlos Mendoza",
    phone: "+56 9 8412 3300",
    reason: "Mantención 40.000 km y ruido al frenar",
    status: "diagnostico", // diagnostico | reparacion | listo
    createdAt: "09:15",
    finding: {
      note: "Pastillas de freno delanteras al 10% de vida útil",
      photo: SAMPLE_BRAKE_SVG,
      price: 68900,
      quoteStatus: "sent_to_client", // pending_price | sent_to_client | approved | rejected
    },
    history: [
      "09:15 — Orden ingresada por Andrea Soto (Jefa de Taller)",
      "09:40 — Luis Rojas cambió estado a En Diagnóstico",
      "10:05 — Hallazgo cotizado ($68.900) y enviado al cliente",
    ],
  },
  {
    id: "ORD-102",
    plate: "RTGH-88",
    client: "María José Vidal",
    phone: "+56 9 7721 9910",
    reason: "Cambio de kit de embrague",
    status: "reparacion",
    createdAt: "08:30",
    finding: null,
    history: [
      "08:30 — Orden ingresada por Andrea Soto",
      "09:00 — Luis Rojas cambió estado a En Diagnóstico",
      "10:15 — Luis Rojas cambió estado a En Reparación",
    ],
  },
  {
    id: "ORD-103",
    plate: "BVCZ-21",
    client: "Felipe Contreras",
    phone: "+56 9 9102 4411",
    reason: "Alineación, balanceo y cambio de aceite",
    status: "listo",
    createdAt: "08:00",
    finding: null,
    history: [
      "08:00 — Orden ingresada por Andrea Soto",
      "08:20 — En Diagnóstico",
      "09:10 — En Reparación",
      "11:00 — Listo para Retiro",
    ],
  },
];

let orders = loadOrders();
let selectedClientOrderId = orders[0]?.id || "";
let tempFindingPhoto = "";

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return structuredClone(INITIAL_ORDERS);
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function nowTime() {
  const d = new Date();
  return d.toTimeString().slice(0, 5);
}

function formatCLP(num) {
  return "$" + Number(num).toLocaleString("es-CL");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2800);
}

// Navegación por roles
document.querySelectorAll(".role-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchRole(btn.dataset.role);
  });
});

function switchRole(role) {
  document.querySelectorAll(".role-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.role === role);
  });
  document.querySelectorAll(".view").forEach((v) => {
    v.classList.toggle("active", v.id === `view-${role}`);
  });
  renderAll();
}

// Restablecer demo
document.getElementById("resetDemoBtn").addEventListener("click", () => {
  orders = structuredClone(INITIAL_ORDERS);
  selectedClientOrderId = orders[0].id;
  saveOrders();
  renderAll();
  showToast("Datos de demo restablecidos");
});

// Datos de ejemplo para botón de autocompletar ingreso rápido
const SAMPLE_QUICK_ORDERS = [
  { plate: "GHJK-34", phone: "+56 9 8234 5678", client: "Daniela Paredes", reason: "Revisión de amortiguadores y alineación" },
  { plate: "LMNP-92", phone: "+56 9 9345 1122", client: "Sebastián Morales", reason: "Cambio de aceite, filtros y escáner" },
  { plate: "WXYZ-19", phone: "+56 9 7654 3210", client: "Camila Fuentes", reason: "Ruido en correa de distribución" },
];
let quickFillIndex = 0;

document.getElementById("quickFillOrderBtn")?.addEventListener("click", () => {
  const sample = SAMPLE_QUICK_ORDERS[quickFillIndex % SAMPLE_QUICK_ORDERS.length];
  quickFillIndex++;
  document.getElementById("plateInput").value = sample.plate;
  document.getElementById("phoneInput").value = sample.phone;
  document.getElementById("clientInput").value = sample.client;
  document.getElementById("reasonInput").value = sample.reason;
  showToast(`Datos de ejemplo cargados (${sample.plate})`);
});

// F1: Crear orden rápida
document.getElementById("newOrderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const plate = document.getElementById("plateInput").value.trim().toUpperCase();
  const phone = document.getElementById("phoneInput").value.trim();
  const client = document.getElementById("clientInput").value.trim();
  const reason = document.getElementById("reasonInput").value.trim();

  const newId = "ORD-" + (101 + orders.length);
  const time = nowTime();
  orders.unshift({
    id: newId,
    plate,
    client,
    phone,
    reason,
    status: "diagnostico",
    createdAt: time,
    finding: null,
    history: [`${time} — Orden ingresada por Andrea Soto (Enlace generado: ?orden=${newId})`],
  });

  selectedClientOrderId = newId;
  saveOrders();
  e.target.reset();
  renderAll();
  showToast(`Orden ${plate} creada y enlace generado`);
});

// Renderizado general
function renderAll() {
  renderJefaView();
  renderMechanicView();
  renderClientView();
}

function renderJefaView() {
  // KPIs operativos
  const activeCount = orders.filter((o) => o.status === "diagnostico" || o.status === "reparacion").length;
  const readyCount = orders.filter((o) => o.status === "listo").length;
  const deliveredCount = orders.filter((o) => o.status === "entregado").length;
  const pendingQuotesTotal = orders.filter(
    (o) => o.status !== "entregado" && o.finding && (o.finding.quoteStatus === "pending_price" || o.finding.quoteStatus === "sent_to_client")
  ).length;
  const approvedCount = orders.filter((o) => o.finding && o.finding.quoteStatus === "approved").length;

  document.getElementById("kpiActive").textContent = activeCount;
  document.getElementById("kpiReady").textContent = readyCount;
  document.getElementById("kpiPendingQuotes").textContent = pendingQuotesTotal;
  document.getElementById("kpiApproved").textContent = approvedCount;
  const deliveredBadge = document.getElementById("deliveredCountBadge");
  if (deliveredBadge) {
    deliveredBadge.textContent = `${deliveredCount} ${deliveredCount === 1 ? "entregado" : "entregados"}`;
  }

  // Hallazgos por cotizar (F5)
  const pending = orders.filter((o) => o.status !== "entregado" && o.finding && o.finding.quoteStatus === "pending_price");
  document.getElementById("pendingQuotesCount").textContent = pending.length;

  const pendingList = document.getElementById("pendingQuotesList");
  if (pending.length === 0) {
    pendingList.innerHTML = `<p class="muted">No hay hallazgos pendientes de cotización.</p>`;
  } else {
    pendingList.innerHTML = pending
      .map(
        (o) => `
      <div class="quote-item">
        <div class="quote-item-top">
          <span class="plate">${o.plate}</span>
          <span class="badge badge-warn">Pendiente precio</span>
        </div>
        <p><strong>${o.client}</strong> — ${o.finding.note}</p>
        ${o.finding.photo ? `<img src="${o.finding.photo}" alt="Evidencia fotográfica de ${o.plate}" class="quote-thumb" />` : ""}
        <div class="quote-inline-form">
          <input type="number" min="1000" step="500" placeholder="Monto CLP (ej: 45000)" id="price-${o.id}" />
          <button class="btn btn-primary btn-sm" onclick="sendQuoteToClient('${o.id}')">Enviar al cliente</button>
        </div>
      </div>`
      )
      .join("");
  }

  // Kanban (F2)
  const cols = {
    diagnostico: document.getElementById("col-diagnostico"),
    reparacion: document.getElementById("col-reparacion"),
    listo: document.getElementById("col-listo"),
  };
  Object.values(cols).forEach((c) => (c.innerHTML = ""));

  const searchTerm = (document.getElementById("kanbanSearchInput")?.value || "").trim().toLowerCase();
  const activeOrders = orders.filter((o) => o.status !== "entregado");
  const filteredOrders = searchTerm
    ? activeOrders.filter(
        (o) =>
          o.plate.toLowerCase().includes(searchTerm) ||
          o.client.toLowerCase().includes(searchTerm)
      )
    : activeOrders;

  const colCounts = { diagnostico: 0, reparacion: 0, listo: 0 };

  filteredOrders.forEach((o) => {
    if (!cols[o.status]) return;
    colCounts[o.status]++;
    const quoteBadge = getQuoteBadgeHTML(o.finding);
    const waUrl = buildWhatsAppUrl(o);
    const deliverBtn =
      o.status === "listo"
        ? `<button class="btn btn-success btn-sm" onclick="markAsDelivered('${o.id}')">Entregar ✓</button>`
        : "";
    const card = document.createElement("div");
    card.className = "order-mini";
    card.innerHTML = `
      <div class="order-mini-header">
        <span class="plate">${o.plate}</span>
        ${quoteBadge}
      </div>
      <div><strong>${o.client}</strong></div>
      <div class="muted">${o.reason}</div>
      <div style="margin-top:8px; display:flex; gap:6px; flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="openClientLink('${o.id}')">Ver enlace</button>
        <button class="btn btn-ghost btn-sm" onclick="copyClientLink('${o.id}')">Copiar link</button>
        <a class="btn btn-whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        ${deliverBtn}
      </div>
    `;
    cols[o.status].appendChild(card);
  });

  Object.entries(cols).forEach(([status, el]) => {
    const countEl = document.getElementById(`count-${status}`);
    if (countEl) countEl.textContent = colCounts[status];
    if (colCounts[status] === 0) {
      el.innerHTML = `<div class="empty-col-state">${searchTerm ? "Sin coincidencias" : "Sin vehículos en esta etapa"}</div>`;
    }
  });
}

function getQuoteBadgeHTML(finding) {
  if (!finding) return "";
  if (finding.quoteStatus === "pending_price") return `<span class="badge badge-warn">Por cotizar</span>`;
  if (finding.quoteStatus === "sent_to_client") return `<span class="badge badge-warn">Esperando cliente</span>`;
  if (finding.quoteStatus === "approved") return `<span class="badge badge-success">Extra aprobado</span>`;
  if (finding.quoteStatus === "rejected") return `<span class="badge badge-danger">Extra rechazado</span>`;
  return "";
}

window.sendQuoteToClient = function (orderId) {
  const input = document.getElementById(`price-${orderId}`);
  const price = Number(input.value);
  if (!price || price <= 0) {
    showToast("Ingresa un monto válido");
    return;
  }
  const order = orders.find((o) => o.id === orderId);
  order.finding.price = price;
  order.finding.quoteStatus = "sent_to_client";
  order.history.push(`${nowTime()} — Andrea Soto cotizó hallazgo (${formatCLP(price)}) y lo envió al cliente`);
  saveOrders();
  renderAll();
  showToast(`Cotización de ${formatCLP(price)} enviada a ${order.client}`);
};

window.openClientLink = function (orderId) {
  selectedClientOrderId = orderId;
  switchRole("cliente");
};

window.markAsDelivered = function (orderId) {
  const order = orders.find((o) => o.id === orderId);
  if (!order) return;
  order.status = "entregado";
  order.history.push(`${nowTime()} — Andrea Soto marcó el vehículo como Entregado al cliente`);
  saveOrders();
  renderAll();
  showToast(`Vehículo ${order.plate} marcado como entregado ✓`);
};

// Vista Mecánico (F3 + F4)
function renderMechanicView() {
  const container = document.getElementById("mechanicOrdersList");
  const activeOrders = orders.filter((o) => o.status !== "entregado");
  if (activeOrders.length === 0) {
    container.innerHTML = `<div class="empty-col-state" style="grid-column:1/-1;">No hay vehículos activos en el taller.</div>`;
    return;
  }
  container.innerHTML = activeOrders
    .map(
      (o) => `
    <div class="mechanic-card">
      <div class="order-mini-header">
        <span class="plate">${o.plate}</span>
        <span class="muted">Ingreso ${o.createdAt}</span>
      </div>
      <div>
        <strong>${o.reason}</strong>
        <p class="muted">Cliente: ${o.client}</p>
      </div>
      <div>
        <p class="muted" style="margin-bottom:6px;">Estado en 1 toque:</p>
        <div class="step-buttons">
          <button class="step-btn ${o.status === "diagnostico" ? "active" : ""}" onclick="setOrderStatus('${o.id}', 'diagnostico')">1. Diagnóstico</button>
          <button class="step-btn ${o.status === "reparacion" ? "active" : ""}" onclick="setOrderStatus('${o.id}', 'reparacion')">2. Reparación</button>
          <button class="step-btn ${o.status === "listo" ? "active" : ""}" onclick="setOrderStatus('${o.id}', 'listo')">3. Listo</button>
        </div>
      </div>
      <div>
        ${
          o.finding
            ? `<div class="muted">Hallazgo reportado: <strong>${o.finding.note}</strong> ${getQuoteBadgeHTML(o.finding)}</div>`
            : `<button class="btn btn-secondary" style="width:100%" onclick="openFindingModal('${o.id}')">+ Reportar Hallazgo con Foto</button>`
        }
      </div>
    </div>`
    )
    .join("");
}

window.setOrderStatus = function (orderId, status) {
  const labels = {
    diagnostico: "En Diagnóstico",
    reparacion: "En Reparación",
    listo: "Listo para Retiro",
  };
  const order = orders.find((o) => o.id === orderId);
  if (order.status === status) return;
  order.status = status;
  order.history.push(`${nowTime()} — Luis Rojas cambió estado a ${labels[status]}`);
  saveOrders();
  renderAll();
  showToast(`${order.plate} actualizado a "${labels[status]}"`);
};

// Modal de Hallazgo (F4)
const findingModal = document.getElementById("findingModal");
const findingPhotoPreview = document.getElementById("findingPhotoPreview");

function closeFindingModal() {
  findingModal.classList.add("hidden");
}

function updatePhotoPreview(src) {
  if (src) {
    findingPhotoPreview.src = src;
    findingPhotoPreview.classList.remove("hidden");
  } else {
    findingPhotoPreview.src = "";
    findingPhotoPreview.classList.add("hidden");
  }
}

document.getElementById("closeFindingModal").addEventListener("click", closeFindingModal);
findingModal.querySelector(".modal-backdrop")?.addEventListener("click", closeFindingModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !findingModal.classList.contains("hidden")) {
    closeFindingModal();
  }
});

window.openFindingModal = function (orderId) {
  const order = orders.find((o) => o.id === orderId);
  document.getElementById("findingOrderId").value = orderId;
  document.getElementById("findingOrderLabel").textContent = `Vehículo ${order.plate} — ${order.client}`;
  document.getElementById("findingNote").value = "";
  document.getElementById("findingPhotoInput").value = "";
  tempFindingPhoto = "";
  updatePhotoPreview("");
  document.getElementById("photoStatusText").textContent = "Sin foto seleccionada";
  findingModal.classList.remove("hidden");
};

document.getElementById("useSamplePhotoBtn").addEventListener("click", () => {
  tempFindingPhoto = SAMPLE_BRAKE_SVG;
  updatePhotoPreview(tempFindingPhoto);
  document.getElementById("photoStatusText").textContent = "Foto de ejemplo cargada ✓";
});

document.getElementById("findingPhotoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    tempFindingPhoto = reader.result;
    updatePhotoPreview(tempFindingPhoto);
    document.getElementById("photoStatusText").textContent = `Foto "${file.name}" lista ✓`;
  };
  reader.readAsDataURL(file);
});

document.getElementById("findingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const orderId = document.getElementById("findingOrderId").value;
  const note = document.getElementById("findingNote").value.trim();
  const order = orders.find((o) => o.id === orderId);

  order.finding = {
    note,
    photo: tempFindingPhoto || SAMPLE_BRAKE_SVG,
    price: null,
    quoteStatus: "pending_price",
  };
  order.history.push(`${nowTime()} — Luis Rojas reportó hallazgo con foto: "${note}"`);
  saveOrders();
  findingModal.classList.add("hidden");
  renderAll();
  showToast("Hallazgo enviado a Jefa de Taller para cotización");
});

// Vista Cliente / Enlace Único (F2 + F6 + F9)
function renderClientView() {
  const select = document.getElementById("clientOrderSelect");
  select.innerHTML = orders
    .map((o) => `<option value="${o.id}" ${o.id === selectedClientOrderId ? "selected" : ""}>${o.plate} — ${o.client} (${o.id})</option>`)
    .join("");

  select.onchange = () => {
    selectedClientOrderId = select.value;
    renderClientView();
  };

  const order = orders.find((o) => o.id === selectedClientOrderId) || orders[0];
  const portal = document.getElementById("clientPortalCard");
  if (!order) {
    portal.innerHTML = `<p class="muted">No hay órdenes registradas.</p>`;
    return;
  }

  const steps = ["diagnostico", "reparacion", "listo"];
  const isDelivered = order.status === "entregado";
  const currentIdx = isDelivered ? 3 : steps.indexOf(order.status);

  const stepClass = (idx) => {
    if (idx < currentIdx) return "done";
    if (idx === currentIdx) return "current";
    return "";
  };

  const deliveredBannerHTML = isDelivered
    ? `<div class="delivered-banner">Vehículo entregado al cliente ✓ Gracias por confiar en TallerTrack.</div>`
    : "";

  let quoteHTML = "";
  if (order.finding && order.finding.quoteStatus === "sent_to_client") {
    quoteHTML = `
      <div class="evidence-box">
        <div class="order-mini-header">
          <strong>Presupuesto Adicional Detectado</strong>
          <span class="badge badge-warn">Requiere tu aprobación</span>
        </div>
        <p style="margin-top:6px;">${order.finding.note}</p>
        <img src="${order.finding.photo}" alt="Evidencia fotográfica del taller" class="evidence-img" />
        <div class="price-tag">${formatCLP(order.finding.price)}</div>
        <div class="approval-actions">
          <button class="btn btn-success" onclick="respondQuote('${order.id}', 'approved')">Aprobar Presupuesto</button>
          <button class="btn btn-danger" onclick="respondQuote('${order.id}', 'rejected')">Rechazar</button>
        </div>
      </div>`;
  } else if (order.finding && order.finding.quoteStatus === "approved") {
    quoteHTML = `
      <div class="evidence-box" style="border-color:#22c55e; background:#f0fdf4;">
        <strong>Presupuesto Adicional Aprobado (${formatCLP(order.finding.price)}) ✓</strong>
        <p class="muted">${order.finding.note}</p>
        ${order.finding.photo ? `<img src="${order.finding.photo}" alt="Respaldo fotográfico aprobado" class="evidence-img evidence-img-sm" />` : ""}
      </div>`;
  } else if (order.finding && order.finding.quoteStatus === "rejected") {
    quoteHTML = `
      <div class="evidence-box" style="border-color:#ef4444; background:#fef2f2;">
        <strong>Presupuesto Adicional Rechazado (${formatCLP(order.finding.price)})</strong>
        <p class="muted">${order.finding.note}</p>
        ${order.finding.photo ? `<img src="${order.finding.photo}" alt="Respaldo fotográfico rechazado" class="evidence-img evidence-img-sm" />` : ""}
      </div>`;
  }

  portal.innerHTML = `
    <div class="order-mini-header">
      <div>
        <span class="muted">Enlace de seguimiento: ?orden=${order.id}</span>
        <h2 style="color:var(--primary); margin-top:2px;">Hola, ${order.client}</h2>
      </div>
      <span class="plate">${order.plate}</span>
    </div>
    <p class="muted">Motivo de ingreso: <strong>${order.reason}</strong></p>

    <div class="progress-steps">
      <div class="progress-step ${stepClass(0)}">1. En Diagnóstico</div>
      <div class="progress-step ${stepClass(1)}">2. En Reparación</div>
      <div class="progress-step ${stepClass(2)}">3. Listo para Retiro</div>
    </div>
    ${deliveredBannerHTML}

    ${quoteHTML}

    <div class="history-box">
      <strong>Historial de trazabilidad</strong>
      <ul class="history-list">
        ${order.history.map((h) => `<li>• ${h}</li>`).join("")}
      </ul>
    </div>
  `;
}

window.respondQuote = function (orderId, decision) {
  const order = orders.find((o) => o.id === orderId);
  order.finding.quoteStatus = decision;
  const label = decision === "approved" ? "APROBÓ" : "RECHAZÓ";
  order.history.push(`${nowTime()} — ${order.client} ${label} el presupuesto de ${formatCLP(order.finding.price)} desde el enlace`);
  saveOrders();
  renderAll();
  showToast(decision === "approved" ? "Presupuesto aprobado. El taller fue notificado." : "Presupuesto rechazado.");
};

function getClientLink(orderId) {
  return `${window.location.origin}${window.location.pathname}?orden=${encodeURIComponent(orderId)}`;
}

function buildWhatsAppUrl(order) {
  const cleanPhone = String(order.phone || "").replace(/\D/g, "");
  const link = getClientLink(order.id);
  const text = `Hola ${order.client}, puedes seguir el estado de tu vehículo (${order.plate}) en TallerTrack aquí: ${link}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

window.copyClientLink = async function (orderId) {
  const link = getClientLink(orderId);
  try {
    await navigator.clipboard.writeText(link);
    showToast(`Enlace copiado: ${orderId}`);
  } catch {
    showToast(`Enlace: ?orden=${orderId}`);
  }
};

document.getElementById("kanbanSearchInput")?.addEventListener("input", () => {
  renderAll();
});

// Soporte opcional ?orden=ORD-101 en URL
const urlParams = new URLSearchParams(window.location.search);
const paramOrder = urlParams.get("orden");
if (paramOrder && orders.some((o) => o.id === paramOrder)) {
  selectedClientOrderId = paramOrder;
  switchRole("cliente");
} else {
  renderAll();
}
