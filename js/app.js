/* ============================================================
   ARNYS — MAIN APP LOGIC
   ============================================================ */

// ——— CONFIG BOOTSTRAP ———
// Merges baked-in ARNYS_DEFAULTS with any localStorage overrides.
// localStorage always wins so user changes in Settings persist across page loads.
function bootstrapConfig() {
  const stored = {};
  try {
    const raw = localStorage.getItem('arnys_config');
    if (raw) Object.assign(stored, JSON.parse(raw));
  } catch (_) {}

  const defaults = (typeof ARNYS_DEFAULTS !== 'undefined') ? ARNYS_DEFAULTS : {};

  window.ARNYS_CONFIG.openrouterKey  = stored.openrouterKey  || defaults.openrouterKey  || '';
  window.ARNYS_CONFIG.selectedModel  = stored.selectedModel  || defaults.selectedModel  || 'meta-llama/llama-3.3-70b-instruct:free';
  window.ARNYS_CONFIG.fxRate         = stored.fxRate         || defaults.fxRate         || 0.570;
  window.ARNYS_CONFIG.arrivalDate    = stored.arrivalDate    || defaults.arrivalDate    || '2027-03-01';
}

function persistConfig() {
  try {
    localStorage.setItem('arnys_config', JSON.stringify({
      openrouterKey: window.ARNYS_CONFIG.openrouterKey,
      selectedModel: window.ARNYS_CONFIG.selectedModel,
      fxRate: window.ARNYS_CONFIG.fxRate,
      arrivalDate: window.ARNYS_CONFIG.arrivalDate
    }));
  } catch (_) {}
}

// ——— SYSTEM PROMPT FOR AI ———
const ARNYS_SYSTEM_PROMPT = `You are the Arnys Italy Advisor — a specialist assistant for three Australian founders (Angus, Ryan, Nick) planning to open a lean daytime café called Arnys in the Tropea belt, Calabria, targeting March 2027 arrival.

You have complete knowledge of their plan. Key facts:
- 3 founders: Angus (tech/planner, InspectIQ SaaS, Youi auditor — must resign before grant approval), Ryan (ops, menu, equipment), Nick (docs, potential jure sanguinis Italian citizenship)
- Location: café in Tropea, residential in Parghelia or Zambrone
- Business: lean daytime café only (07:00–20:00 max), no late-night. ATECO 56.10.30. SRLs structure (3 × one-third shares)
- Finance: min €24,220 group arrival fund; working €34,200 (3 × $20k AUD at 0.57 rate); year 1 revenue ~€36,180; ~breakeven year 1
- Setup budget: €28,000–30,000 (lease deposit, fit-out, espresso machine, equipment, legal, opening stock)
- Personal costs: €580/month per person; group burn €1,740/month
- Grants: Resto al Sud (up to €50k/founder, 50% grant + 50% 0% loan, 4–8 months to disburse — NOT day-1 cash)
- Tax: Forfettario (15% personal), IRES 24% company, IRAP 3.9%, IVA 10% food/10% non-alc, 22% alcohol
- INPS: ~€3,500–4,000/year per working partner minimum (even at zero revenue), ~€10,500–12,000 group total
- Visas: Lavoro Autonomo for Angus + Ryan (650 quota/year nationally — fills fast); Nick: test jure sanguinis first
- Deadlines: Permesso di Soggiorno within 8 days of arrival; Anagrafe within 20 days
- HECS: does NOT pause overseas; worldwide income above ~AUD $54k triggers repayment
- AUD/EUR planning rate: 0.57 (conservative)
- Forfettario/SRLs conflict: if Angus holds >25% of SRLs doing similar activities to his personal P.IVA, he loses Forfettario eligibility — get specific advice
- Go/Pause/Kill: Go if legal pathway confirmed + group fund ≥€24k + viable site found; Kill if immigration materially harder than assumed or group can't self-fund pre-grant

Be precise, cite specific rules and rates, flag complexity and timeline risks explicitly. Never give false comfort. Distinguish national from regional law. Note when advice needs verification with a qualified Italian commercialista or immigration lawyer. Answer concisely but completely. Use markdown formatting in responses.`;

// ——— ROUTING ———
const VIEW_TITLES = {
  overview: 'Mission Overview',
  'go-kill': 'Go / Pause / Kill',
  grants: 'Grant Scanner',
  angus: 'Angus — Tech / Planner',
  ryan: 'Ryan — Operations',
  nick: 'Nick — Docs & Identity',
  finance: 'Financial Model',
  timeline: 'Timeline',
  'ai-advisor': 'AI Advisor',
  settings: 'Settings / API Key',
};

function navigateTo(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const viewEl = document.getElementById('view-' + view);
  if (viewEl) viewEl.classList.add('active');

  const navEl = document.querySelector('[data-view="' + view + '"]');
  if (navEl) navEl.classList.add('active');

  document.getElementById('page-title').textContent = VIEW_TITLES[view] || view;
  window.ARNYS_CONFIG.currentView = view;

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
}

// Handle hash-based nav
function handleNav(e) {
  const target = e.currentTarget;
  const view = target.getAttribute('data-view');
  if (view) {
    e.preventDefault();
    navigateTo(view);
  }
}

// ——— COUNTDOWN ———
function updateCountdown() {
  const arrival = new Date(window.ARNYS_STATE.arrivalDate + 'T00:00:00');
  const now = new Date();
  const diff = Math.ceil((arrival - now) / (1000 * 60 * 60 * 24));
  const text = diff > 0 ? `T-${diff} days` : (diff === 0 ? 'TODAY' : `+${Math.abs(diff)} days`);
  document.querySelectorAll('.countdown, #sidebar-countdown').forEach(el => el.textContent = text);
  const kpi = document.getElementById('kpi-days');
  if (kpi) kpi.textContent = diff > 0 ? diff : (diff === 0 ? '0 TODAY' : Math.abs(diff));
}

// ——— FX ———
function updateFXDisplay(rate) {
  window.ARNYS_STATE.fxRate = parseFloat(rate) || 0.570;
  const r = window.ARNYS_STATE.fxRate.toFixed(3);
  const el = document.getElementById('fx-rate');
  if (el) el.textContent = r;
  const live = document.getElementById('fx-spot-live');
  if (live) { live.textContent = r + ' (planning rate)'; live.style.color = 'var(--color-text-secondary)'; }
}

// ——— TASK RENDERING ———
function renderTasks(containerId, taskList) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  if (!taskList || taskList.length === 0) {
    container.innerHTML = '<div style="padding:1rem;color:var(--color-text-muted);font-size:.875rem;">No tasks yet.</div>';
    return;
  }
  taskList.forEach((task, idx) => {
    const el = document.createElement('div');
    el.className = 'task-item' + (task.done ? ' done' : '');
    const priorityClass = `priority-${task.priority || 'medium'}`;
    el.innerHTML = `
      <input type="checkbox" class="task-check" ${task.done ? 'checked' : ''} aria-label="Mark done"
        onchange="toggleTask('${containerId}', ${idx}, this.checked)" />
      <div class="task-content">
        <div class="task-title">${escHtml(task.title)}</div>
        ${task.deadline ? `<div class="task-meta">Due: ${escHtml(task.deadline)}${task.notes ? ' · ' + escHtml(task.notes) : ''}</div>` : (task.notes ? `<div class="task-meta">${escHtml(task.notes)}</div>` : '')}
      </div>
      <span class="task-priority ${priorityClass}">${task.priority || 'medium'}</span>
    `;
    container.appendChild(el);
  });
}

const TASK_MAP = {
  'critical-tasks': { store: 'critical', stateKey: 'critical' },
  'angus-tasks': { store: 'angus', stateKey: 'angus' },
  'ryan-tasks': { store: 'ryan', stateKey: 'ryan' },
  'nick-tasks': { store: 'nick', stateKey: 'nick' },
};

function toggleTask(containerId, idx, done) {
  const mapping = TASK_MAP[containerId];
  if (!mapping) return;
  window.ARNYS_STATE.tasks[mapping.stateKey][idx].done = done;
  saveState();
  // Re-render with updated class
  const items = document.querySelectorAll('#' + containerId + ' .task-item');
  if (items[idx]) {
    items[idx].classList.toggle('done', done);
  }
}

function addTask(founderKey) {
  const title = prompt('Task title:');
  if (!title) return;
  const priority = prompt('Priority (critical/high/medium/low):', 'medium') || 'medium';
  const deadline = prompt('Deadline (optional):') || '';
  window.ARNYS_STATE.tasks[founderKey].push({ id: 'u_' + Date.now(), title, priority, deadline, done: false });
  saveState();
  renderFounderTasks(founderKey);
}

function renderFounderTasks(founderKey) {
  renderTasks(founderKey + '-tasks', window.ARNYS_STATE.tasks[founderKey]);
}

// ——— CHECKLIST ———
function renderChecklist(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  items.forEach(item => {
    const statusMap = { complete: '✓', pending: '·', upcoming: '→', blocked: '!', owned: '✓' };
    const classMap = { complete: 'status-complete', owned: 'status-complete', pending: 'status-pending', upcoming: 'status-pending', blocked: 'status-blocked' };
    const el = document.createElement('div');
    el.className = 'check-item';
    el.innerHTML = `
      <div class="check-status ${classMap[item.status] || 'status-pending'}">${statusMap[item.status] || '·'}</div>
      <div class="check-label"><strong>${escHtml(item.label)}</strong>${item.note ? `<br><span style="color:var(--color-text-muted);font-size:.8rem">${escHtml(item.note)}</span>` : ''}</div>
    `;
    container.appendChild(el);
  });
}

// ——— HERITAGE STEPS ———
function renderHeritageSteps() {
  const container = document.getElementById('heritage-steps');
  if (!container) return;
  container.innerHTML = '';
  ARNYS_DATA.heritageSteps.forEach(step => {
    const el = document.createElement('div');
    el.className = 'heritage-step';
    el.innerHTML = `
      <div class="h-step-num">${step.num}</div>
      <div class="h-step-content">
        <div class="h-step-title">${escHtml(step.title)}</div>
        <div class="h-step-desc">${escHtml(step.desc)}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

// ——— DOCUMENT TABLE ———
function renderDocTable() {
  const tbody = document.getElementById('doc-table-body');
  if (!tbody) return;
  const statusOptions = ['pending', 'owned', 'ordered', 'complete', 'blocked'];
  tbody.innerHTML = '';
  window.ARNYS_STATE.docs.forEach((doc, idx) => {
    const tr = document.createElement('tr');
    const statusBadge = { pending: 'badge-yellow', owned: 'badge-teal', ordered: 'badge-orange', complete: 'badge-teal', blocked: 'badge-red' }[doc.status] || 'badge-grey';
    tr.innerHTML = `
      <td>${escHtml(doc.name)}</td>
      <td>${escHtml(doc.owner)}</td>
      <td>${doc.apostille ? '<span class="badge badge-orange">Required</span>' : '<span class="badge badge-grey">No</span>'}</td>
      <td>
        <select onchange="updateDocStatus(${idx}, this.value)" style="font-size:.8rem;padding:2px 6px;background:var(--color-surface-2);border:1px solid var(--color-border);border-radius:4px;color:var(--color-text)">
          ${statusOptions.map(s => `<option value="${s}" ${doc.status === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updateDocStatus(idx, status) {
  window.ARNYS_STATE.docs[idx].status = status;
  saveState();
}

function addDoc() {
  const name = prompt('Document name:');
  if (!name) return;
  const owner = prompt('Owner (All/Angus/Ryan/Nick):', 'All') || 'All';
  const apostille = confirm('Does this require an apostille?');
  window.ARNYS_STATE.docs.push({ id: 'd_' + Date.now(), name, owner, apostille, status: 'pending' });
  saveState();
  renderDocTable();
}

// ——— VISA CARDS ———
function renderVisaCards() {
  const container = document.getElementById('visa-cards');
  if (!container) return;
  container.innerHTML = '';
  ARNYS_DATA.visaPathways.forEach(visa => {
    const el = document.createElement('div');
    el.className = 'visa-card' + (visa.recommended ? ' visa-recommended' : '');
    el.innerHTML = `
      <div class="visa-card-title">
        ${escHtml(visa.title)}
        <span class="badge ${visa.recommended ? 'badge-teal' : 'badge-grey'}">${escHtml(visa.badge)}</span>
      </div>
      <div class="visa-card-body">${escHtml(visa.body)}</div>
    `;
    container.appendChild(el);
  });
}

// ——— EQUIPMENT TABLE ———
function renderEquipmentTable() {
  const tbody = document.getElementById('equipment-body');
  if (!tbody) return;
  tbody.innerHTML = '';
  let total = 0;
  window.ARNYS_STATE.equipment.forEach((eq, idx) => {
    if (eq.priority === 'Essential' || eq.priority === 'High') total += eq.cost || 0;
    const tr = document.createElement('tr');
    const priorityBadge = { Essential: 'badge-teal', High: 'badge-orange', 'Nice-to-have': 'badge-grey' }[eq.priority] || 'badge-grey';
    tr.innerHTML = `
      <td>${escHtml(eq.name)}</td>
      <td>${escHtml(eq.category)}</td>
      <td><span class="badge ${priorityBadge}">${escHtml(eq.priority)}</span></td>
      <td class="num">€${(eq.cost || 0).toLocaleString()}</td>
      <td style="font-size:.8rem;color:var(--color-text-muted)">${escHtml(eq.source || '—')}</td>
    `;
    tbody.appendChild(tr);
  });
  const totalEl = document.getElementById('equip-total');
  if (totalEl) totalEl.textContent = '€' + total.toLocaleString();
}

function addEquipment() {
  const name = prompt('Equipment item name:');
  if (!name) return;
  const category = prompt('Category (Coffee/Food service/Beverages/Furniture/Tech/Branding):', 'Other') || 'Other';
  const priority = prompt('Priority (Essential/High/Nice-to-have):', 'High') || 'High';
  const cost = parseInt(prompt('Estimated cost (€):', '500') || '500', 10);
  window.ARNYS_STATE.equipment.push({ id: 'eq_' + Date.now(), name, category, priority, cost, source: '' });
  saveState();
  renderEquipmentTable();
}

// ——— MENU SECTIONS ———
function renderMenuSections() {
  const container = document.getElementById('menu-sections');
  if (!container) return;
  container.innerHTML = '';
  ARNYS_DATA.menuSections.forEach(section => {
    const div = document.createElement('div');
    div.className = 'menu-section-group';
    div.innerHTML = `
      <div class="menu-group-title">${escHtml(section.title)}</div>
      <div class="menu-items">${section.items.map(i => `<span class="menu-item">${escHtml(i)}</span>`).join('')}</div>
    `;
    container.appendChild(div);
  });
}

// ——— SUPPLIERS ———
function renderSuppliers() {
  const container = document.getElementById('supplier-list');
  if (!container) return;
  container.innerHTML = '';
  ARNYS_DATA.suppliers.forEach(s => {
    const el = document.createElement('div');
    el.className = 'supplier-item';
    el.innerHTML = `
      <div class="supplier-icon">${s.icon}</div>
      <div class="supplier-info">
        <div class="supplier-name">${escHtml(s.name)} <span class="badge ${s.priority === 'Critical' ? 'badge-red' : s.priority === 'High' ? 'badge-orange' : 'badge-grey'}">${escHtml(s.priority)}</span></div>
        <div class="supplier-note">${escHtml(s.note)}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

// ——— GO / PAUSE / KILL ———
function renderGoKill() {
  const state = window.ARNYS_STATE.goGates;
  const tableBody = document.getElementById('gate-table-body');

  function renderGateItems(containerId, items, gateType) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'gate-item';
      const statusColors = { 'confirmed': 'var(--color-success)', 'triggered': 'var(--color-error)', 'pending': 'var(--color-text-faint)' };
      el.innerHTML = `<div class="gate-bullet" style="background:${statusColors[item.status] || 'var(--color-text-faint)'};margin-top:5px;flex-shrink:0;width:8px;height:8px;border-radius:50%"></div><span>${escHtml(item.text)}</span>`;
      container.appendChild(el);
    });
  }

  renderGateItems('go-items', state.go, 'go');
  renderGateItems('pause-items', state.pause, 'pause');
  renderGateItems('kill-items', state.kill, 'kill');

  // Build gate table
  if (tableBody) {
    tableBody.innerHTML = '';
    const allGates = [
      ...state.go.map(g => ({ ...g, type: 'GO' })),
      ...state.pause.map(g => ({ ...g, type: 'PAUSE' })),
      ...state.kill.map(g => ({ ...g, type: 'KILL' })),
    ];
    allGates.forEach((gate, idx) => {
      const tr = document.createElement('tr');
      const typeBadge = { GO: 'badge-teal', PAUSE: 'badge-orange', KILL: 'badge-red' }[gate.type];
      const statusOptions = gate.type === 'GO'
        ? [['pending', 'Pending'], ['confirmed', 'Confirmed ✓'], ['blocked', 'Blocked ✗']]
        : [['pending', 'Pending'], ['triggered', 'Triggered ⚠'], ['clear', 'Clear ✓']];
      tr.innerHTML = `
        <td><span class="badge ${typeBadge}">${gate.type}</span></td>
        <td style="font-size:.85rem">${escHtml(gate.text)}</td>
        <td>
          <select onchange="updateGate('${gate.id}', '${gate.type}', this.value)" style="font-size:.8rem;padding:2px 6px;background:var(--color-surface-2);border:1px solid var(--color-border);border-radius:4px;color:var(--color-text)">
            ${statusOptions.map(([val, label]) => `<option value="${val}" ${gate.status === val ? 'selected' : ''}>${label}</option>`).join('')}
          </select>
        </td>
        <td><input type="text" value="${escHtml(gate.notes || '')}" placeholder="Add notes…"
          onchange="updateGateNotes('${gate.id}', '${gate.type}', this.value)"
          style="width:100%;font-size:.8rem;padding:2px 6px;background:transparent;border:1px solid transparent;border-radius:4px;color:var(--color-text)" /></td>
      `;
      tableBody.appendChild(tr);
    });
  }

  updateGoStatusKPI();
}

function updateGate(id, type, status) {
  const key = type === 'GO' ? 'go' : type === 'PAUSE' ? 'pause' : 'kill';
  const item = window.ARNYS_STATE.goGates[key].find(g => g.id === id);
  if (item) item.status = status;
  saveState();
  updateGoStatusKPI();
}

function updateGateNotes(id, type, notes) {
  const key = type === 'GO' ? 'go' : type === 'PAUSE' ? 'pause' : 'kill';
  const item = window.ARNYS_STATE.goGates[key].find(g => g.id === id);
  if (item) item.notes = notes;
  saveState();
}

function updateGoStatusKPI() {
  const state = window.ARNYS_STATE.goGates;
  const allGoConfirmed = state.go.every(g => g.status === 'confirmed');
  const anyPauseTriggered = state.pause.some(g => g.status === 'triggered');
  const anyKillTriggered = state.kill.some(g => g.status === 'triggered');

  const kpiCard = document.getElementById('kpi-go-status');
  const kpiText = document.getElementById('go-status-text');

  if (anyKillTriggered) {
    if (kpiCard) { kpiCard.className = 'kpi-card kpi-card'; kpiCard.style.borderColor = 'var(--color-error)'; kpiCard.style.background = 'var(--color-error-highlight)'; }
    if (kpiText) kpiText.textContent = 'KILL';
  } else if (anyPauseTriggered) {
    if (kpiCard) { kpiCard.className = 'kpi-card'; kpiCard.style.borderColor = 'var(--color-warning)'; kpiCard.style.background = 'var(--color-warning-highlight)'; }
    if (kpiText) kpiText.textContent = 'PAUSE';
  } else if (allGoConfirmed) {
    if (kpiCard) { kpiCard.className = 'kpi-card kpi-success'; kpiCard.style.borderColor = ''; kpiCard.style.background = ''; }
    if (kpiText) kpiText.textContent = 'GO ✓';
  } else {
    if (kpiCard) { kpiCard.className = 'kpi-card'; kpiCard.style.borderColor = 'var(--color-primary)'; kpiCard.style.background = 'var(--color-primary-highlight)'; }
    if (kpiText) kpiText.textContent = 'MONITOR';
  }

  // Pending count
  const pending = state.go.filter(g => g.status === 'pending').length + state.pause.filter(g => g.status === 'pending').length + state.kill.filter(g => g.status === 'pending').length;
  const kpiSub = kpiCard ? kpiCard.querySelector('.kpi-sub') : null;
  if (kpiSub) kpiSub.textContent = pending + ' gate' + (pending === 1 ? '' : 's') + ' pending';
}

// ——— FINANCIAL MODEL ———
function recalcFinance() {
  const peakDay = parseFloat(document.getElementById('f-peak')?.value || 350);
  const highDay = parseFloat(document.getElementById('f-high')?.value || 200);
  const shoulderDay = parseFloat(document.getElementById('f-shoulder')?.value || 130);
  const lowDay = parseFloat(document.getElementById('f-low')?.value || 65);
  const cogs = parseFloat(document.getElementById('f-cogs')?.value || 30) / 100;
  const overhead = parseFloat(document.getElementById('f-overhead')?.value || 1100);
  const wages = parseFloat(document.getElementById('f-wages')?.value || 500);
  const inps = parseFloat(document.getElementById('f-inps')?.value || 875);

  // Revenue
  const peakRev = peakDay * 25 * 2;
  const highRev = highDay * 22 * 2;
  const shoulderRev = shoulderDay * 20 * 2;
  const lowRev = lowDay * 12 * 6;
  const totalRev = peakRev + highRev + shoulderRev + lowRev;

  // Costs
  const totalCogs = totalRev * cogs;
  const totalOverhead = overhead * 12;
  const totalWages = wages * 3 * 9; // 9 months scaled (paid in higher revenue months)
  const totalINPS = inps * 12; // ~€875/mo = €10,500/yr for group
  const totalCosts = totalCogs + totalOverhead + totalWages + totalINPS;
  const surplus = totalRev - totalCosts;
  const grossProfit = totalRev - totalCogs;
  const grossMargin = totalRev > 0 ? (grossProfit / totalRev * 100).toFixed(1) : 0;
  const breakeven = overhead + wages * 3 + inps;
  const beDailyRev = (breakeven / 0.7).toFixed(0);
  const months = 12;
  const avgMonthly = (totalRev / months).toFixed(0);

  const container = document.getElementById('finance-results');
  if (!container) return;
  container.innerHTML = `
    <div class="result-stat">
      <div class="result-label">Year 1 Revenue</div>
      <div class="result-value">€${Math.round(totalRev).toLocaleString()}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">Gross Profit</div>
      <div class="result-value">€${Math.round(grossProfit).toLocaleString()} <span style="font-size:.9rem;color:var(--color-text-muted)">(${grossMargin}% margin)</span></div>
    </div>
    <div class="result-stat">
      <div class="result-label">Total Costs</div>
      <div class="result-value">€${Math.round(totalCosts).toLocaleString()}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">Year 1 Surplus</div>
      <div class="result-value ${surplus >= 0 ? 'positive' : 'negative'}">€${Math.round(surplus).toLocaleString()}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">Monthly Breakeven Rev.</div>
      <div class="result-value">€${Math.round(breakeven / 0.7).toLocaleString()}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">Daily Avg Needed (yr)</div>
      <div class="result-value">€${beDailyRev}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">Avg Monthly Revenue</div>
      <div class="result-value">€${parseInt(avgMonthly).toLocaleString()}</div>
    </div>
    <div class="result-stat">
      <div class="result-label">INPS (group/yr)</div>
      <div class="result-value" style="color:var(--color-warning)">€${Math.round(totalINPS).toLocaleString()}</div>
    </div>
  `;
}

function renderSetupBudget() {
  const tbody = document.getElementById('setup-budget-body');
  const tfoot = document.getElementById('setup-budget-foot');
  if (!tbody) return;
  tbody.innerHTML = '';
  let sumLow = 0, sumHigh = 0, sumWork = 0;
  ARNYS_DATA.setupBudget.forEach(item => {
    sumLow += item.low; sumHigh += item.high; sumWork += item.working;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escHtml(item.item)}</td><td class="num">€${item.low.toLocaleString()}</td><td class="num">€${item.high.toLocaleString()}</td><td class="num"><strong>€${item.working.toLocaleString()}</strong></td>`;
    tbody.appendChild(tr);
  });
  if (tfoot) {
    tfoot.innerHTML = `<tr><td><strong>Total</strong></td><td class="num">€${sumLow.toLocaleString()}</td><td class="num">€${sumHigh.toLocaleString()}</td><td class="num"><strong>€${sumWork.toLocaleString()}</strong></td></tr>`;
  }
}

function renderBurnCalc() {
  const container = document.getElementById('burn-calc');
  if (!container) return;
  const fx = window.ARNYS_STATE.fxRate;
  const personalBurn = 580 * 3;
  const pre3mo = personalBurn * 3;
  const preBusinessSetup = 13000;
  const emergencyBuffer = 6000;
  const totalMin = pre3mo + preBusinessSetup + emergencyBuffer;
  const comfortable = 32000;
  container.innerHTML = `
    <div class="burn-row"><span>Personal runway (3mo × 3 × €580)</span><span class="burn-num">€${pre3mo.toLocaleString()}</span></div>
    <div class="burn-row"><span>Pre-approval business setup</span><span class="burn-num">€${preBusinessSetup.toLocaleString()}</span></div>
    <div class="burn-row"><span>Emergency buffer (group pool)</span><span class="burn-num">€${emergencyBuffer.toLocaleString()}</span></div>
    <div class="burn-row"><span>Minimum group total</span><span class="burn-num">€${totalMin.toLocaleString()}</span></div>
    <div class="burn-row" style="margin-top:.5rem"><span>Per person AUD (${fx.toFixed(3)} rate)</span><span class="burn-num">~$${Math.round((totalMin/3)/fx).toLocaleString()} AUD</span></div>
    <div class="burn-row"><span>Comfortable group (€32,000)</span><span class="burn-num">~$${Math.round((comfortable/3)/fx).toLocaleString()} AUD/person</span></div>
    <div class="burn-row"><span style="color:var(--color-primary);font-weight:700">Target per person</span><span class="burn-num" style="color:var(--color-primary)">$20,000 AUD min</span></div>
  `;
}

function renderFiveYear() {
  const container = document.getElementById('five-year-grid');
  if (!container) return;
  const yearsData = [
    { year: 'Year 1', value: '$41,640', sub: 'Savings + remote', label: '2027–28' },
    { year: 'Year 2', value: '$54,000', sub: 'Café growing', label: '2028–29' },
    { year: 'Year 3', value: '$68,000', sub: 'House project starts', label: '2029–30' },
    { year: 'Year 4', value: '$88,000', sub: 'Equity building', label: '2030–31' },
    { year: 'Year 5', value: '$121,640', sub: 'Est. net worth/founder', label: '2031–32' },
  ];
  container.innerHTML = yearsData.map(y => `
    <div class="year-card">
      <div class="year-label">${escHtml(y.year)}<br><span style="font-weight:400">${escHtml(y.label)}</span></div>
      <div class="year-value">${escHtml(y.value)}</div>
      <div class="year-sub">${escHtml(y.sub)}</div>
    </div>
  `).join('');
}

// ——— TIMELINE ———
function renderTimeline(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.innerHTML = `
      <div class="timeline-dot ${item.dot}"></div>
      <div class="timeline-content">
        <div class="timeline-date">${escHtml(item.date)}</div>
        <div class="timeline-title">${escHtml(item.title)}</div>
        ${item.desc ? `<div class="timeline-desc">${escHtml(item.desc)}</div>` : ''}
      </div>
    `;
    container.appendChild(el);
  });
}

// ——— GRANT STEPS ———
function renderGrantSteps() {
  const container = document.getElementById('grant-steps');
  if (!container) return;
  container.innerHTML = '';
  ARNYS_DATA.grantSteps.forEach(step => {
    const el = document.createElement('div');
    el.className = 'step-item';
    el.innerHTML = `
      <div class="step-num">${step.num}</div>
      <div class="step-content">
        <div class="step-title">${escHtml(step.title)}</div>
        <div class="step-desc">${escHtml(step.desc)}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

// ——— INCOME CALCULATOR ———
function calcIncome(founder) {
  const hrs = parseFloat(document.getElementById(founder + '-hrs')?.value || 8);
  const rate = parseFloat(document.getElementById(founder + '-rate')?.value || 60);
  const save = parseFloat(document.getElementById(founder + '-save')?.value || 60) / 100;
  const fx = window.ARNYS_STATE.fxRate;

  const annualAUD = hrs * rate * 52;
  const savedAUD = annualAUD * save;
  const savedEUR = savedAUD * fx;
  const fiveYearAUD = savedAUD * 5;
  const hourlyEUR = rate * fx;

  const container = document.getElementById(founder + '-income-result');
  if (!container) return;
  container.innerHTML = `
    <strong>Annual gross:</strong> $${Math.round(annualAUD).toLocaleString()} AUD | €${Math.round(annualAUD * fx).toLocaleString()}<br>
    <strong>Annual saved (${Math.round(save*100)}%):</strong> $${Math.round(savedAUD).toLocaleString()} AUD | €${Math.round(savedEUR).toLocaleString()}<br>
    <strong>5-year savings:</strong> $${Math.round(fiveYearAUD).toLocaleString()} AUD<br>
    <strong>Rate in EUR:</strong> €${hourlyEUR.toFixed(2)}/hr<br>
    <span style="color:var(--color-text-muted);font-size:.8rem">Forfettario applies at 15% on imponibile (revenue × coefficient). This is gross income pre-tax.</span>
  `;
}

// ——— AI CHAT ———
async function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input?.value?.trim();
  if (!msg) return;

  const key = window.ARNYS_CONFIG.openrouterKey;
  if (!key) {
    appendChatMessage('system', '⚠ No OpenRouter API key set. Go to Settings to add your key.');
    return;
  }

  const model = document.getElementById('model-select')?.value || window.ARNYS_CONFIG.selectedModel;

  appendChatMessage('user', msg);
  input.value = '';

  // Typing indicator
  const typingId = appendTypingIndicator();

  // Store in chat history
  window.ARNYS_STATE.chatHistory.push({ role: 'user', content: msg });

  try {
    const messages = [
      { role: 'system', content: ARNYS_SYSTEM_PROMPT },
      ...window.ARNYS_STATE.chatHistory.slice(-12) // Keep last 12 messages for context
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
        'X-Title': 'Arnys Cafe Dashboard',
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 1500,
        temperature: 0.3,
      })
    });

    removeTypingIndicator(typingId);

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData?.error?.message || `HTTP ${response.status}`;
      appendChatMessage('system', `⚠ API error: ${errMsg}`);
      return;
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || '(No response)';
    appendChatMessage('assistant', reply, model);
    window.ARNYS_STATE.chatHistory.push({ role: 'assistant', content: reply });

  } catch (err) {
    removeTypingIndicator(typingId);
    appendChatMessage('system', `⚠ Network error: ${err.message}`);
  }
}

function appendChatMessage(role, content, model) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const div = document.createElement('div');
  div.className = `chat-message ${role}-message`;

  let roleLabel = '';
  if (role === 'user') roleLabel = '<div class="msg-role">You</div>';
  if (role === 'assistant') roleLabel = `<div class="msg-role">AI Advisor${model ? ' · ' + model.split('/').pop().replace(':free', ' (free)') : ''}</div>`;

  // Simple markdown: **bold**, *italic*, `code`, ## heading
  const formatted = formatMarkdown(content);

  div.innerHTML = `${roleLabel}<div class="msg-content">${formatted}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

let typingCounter = 0;
function appendTypingIndicator() {
  const id = 'typing-' + (++typingCounter);
  const container = document.getElementById('chat-messages');
  if (!container) return id;
  const div = document.createElement('div');
  div.className = 'chat-message assistant-message';
  div.id = id;
  div.innerHTML = `<div class="msg-role">AI Advisor</div><div class="msg-content"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}
function removeTypingIndicator(id) {
  document.getElementById(id)?.remove();
}

function setPrompt(text) {
  const input = document.getElementById('chat-input');
  if (input) { input.value = text; input.focus(); }
  navigateTo('ai-advisor');
}

function formatMarkdown(text) {
  // Escape HTML first
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code blocks
  html = html.replace(/```[\s\S]*?```/g, m => `<pre style="background:var(--color-surface-offset,var(--color-divider));padding:.75rem;border-radius:.5rem;overflow-x:auto;font-family:var(--font-mono);font-size:.85em;margin:.5rem 0">${m.replace(/```/g, '')}</pre>`);

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code style="background:var(--color-surface-offset,var(--color-divider));padding:1px 4px;border-radius:3px;font-family:var(--font-mono);font-size:.9em">$1</code>');

  // Headings
  html = html.replace(/^### (.+)$/gm, '<h4 style="font-weight:700;margin:.75rem 0 .25rem">$1</h4>');
  html = html.replace(/^## (.+)$/gm, '<h3 style="font-weight:700;font-size:1.1em;margin:.75rem 0 .25rem">$1</h3>');

  // Bold and italic
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Lists
  html = html.replace(/^- (.+)$/gm, '<li style="margin:.2rem 0;padding-left:.5rem">$1</li>');
  html = html.replace(/(<li.*<\/li>(\n|$))+/g, m => `<ul style="padding-left:1.25rem;margin:.5rem 0">${m}</ul>`);

  // Line breaks
  html = html.replace(/\n\n/g, '<br><br>');
  html = html.replace(/\n/g, '<br>');

  return html;
}

// ——— SETTINGS ———
function saveApiKey() {
  const key = document.getElementById('settings-api-key')?.value?.trim();
  if (!key) { showApiStatus('Enter a key first.', false); return; }
  window.ARNYS_CONFIG.openrouterKey = key;
  persistConfig();
  showApiStatus('Key saved.', true);
  updateApiStatusIndicator(true);
}

function clearApiKey() {
  window.ARNYS_CONFIG.openrouterKey = '';
  persistConfig();
  const input = document.getElementById('settings-api-key');
  if (input) input.value = '';
  showApiStatus('Key cleared.', false);
  updateApiStatusIndicator(false);
}

function showApiStatus(msg, ok) {
  const el = document.getElementById('api-key-status');
  if (el) { el.textContent = msg; el.style.color = ok ? 'var(--color-success)' : 'var(--color-warning)'; }
}

function updateApiStatusIndicator(hasKey) {
  const indicator = document.getElementById('api-status-indicator');
  if (!indicator) return;
  if (hasKey) {
    indicator.innerHTML = '<span class="status-dot status-green"></span><span>API Key Active</span>';
  } else {
    indicator.innerHTML = '<span class="status-dot status-grey"></span><span>No API Key</span>';
  }
}

function saveSettings() {
  const arrival = document.getElementById('settings-arrival')?.value;
  const fx = document.getElementById('settings-fx')?.value;
  if (arrival) { window.ARNYS_STATE.arrivalDate = arrival; }
  if (fx) { window.ARNYS_STATE.fxRate = parseFloat(fx); }
  saveState();
  updateCountdown();
  updateFXDisplay(window.ARNYS_STATE.fxRate);
  renderBurnCalc();
  alert('Settings saved.');
}

function updateArrivalDate(val) {
  window.ARNYS_STATE.arrivalDate = val;
  updateCountdown();
}

function updateFX(val) {
  updateFXDisplay(parseFloat(val));
  renderBurnCalc();
}

// ——— UTILITY ———
function escHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ——— THEME TOGGLE ———
function initTheme() {
  const btn = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = root.getAttribute('data-theme') || 'dark';
  root.setAttribute('data-theme', theme);
  updateThemeIcon(btn, theme);

  btn?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    updateThemeIcon(btn, theme);
    setTimeout(updateChartTheme, 50);
  });
}

function updateThemeIcon(btn, theme) {
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// ——— MOBILE SIDEBAR ———
function initMobileSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  toggle?.addEventListener('click', () => sidebar?.classList.toggle('open'));

  // Close on backdrop click
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 700 && sidebar?.classList.contains('open')) {
      if (!sidebar.contains(e.target) && e.target !== toggle) {
        sidebar.classList.remove('open');
      }
    }
  });
}

// ——— ENTER KEY IN CHAT ———
function initChatKeyboard() {
  const textarea = document.getElementById('chat-input');
  textarea?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  });
}

// ——— SETTINGS PAGE INIT ———
function initSettingsPage() {
  const keyInput = document.getElementById('settings-api-key');
  if (keyInput && window.ARNYS_CONFIG.openrouterKey) {
    keyInput.value = window.ARNYS_CONFIG.openrouterKey;
    updateApiStatusIndicator(true);
  }
  const arrivalInput = document.getElementById('settings-arrival');
  if (arrivalInput) arrivalInput.value = window.ARNYS_STATE.arrivalDate;
  const fxInput = document.getElementById('settings-fx');
  if (fxInput) fxInput.value = window.ARNYS_STATE.fxRate.toFixed(3);
}

// ——— MAIN INIT ———
document.addEventListener('DOMContentLoaded', () => {
  // Bootstrap config from defaults + localStorage
  bootstrapConfig();

  // Theme
  initTheme();

  // Nav
  document.querySelectorAll('.nav-item[data-view]').forEach(link => {
    link.addEventListener('click', handleNav);
  });

  // Hash routing
  const hash = window.location.hash.replace('#', '') || 'overview';
  navigateTo(hash || 'overview');

  // Mobile sidebar
  initMobileSidebar();

  // Countdown
  updateCountdown();
  setInterval(updateCountdown, 60000);

  // FX display
  updateFXDisplay(window.ARNYS_STATE.fxRate);

  // ——— RENDER ALL VIEWS ———

  // Overview
  renderTasks('critical-tasks', window.ARNYS_STATE.tasks.critical);

  // Go/Kill
  renderGoKill();
  document.getElementById('btn-save-gates')?.addEventListener('click', () => {
    saveState();
    alert('Gate status saved.');
  });

  // Grants
  renderChecklist('grant-checklist', ARNYS_DATA.grantChecklist);
  renderGrantSteps();

  // Angus
  renderTasks('angus-tasks', window.ARNYS_STATE.tasks.angus);
  renderChecklist('angus-checklist', [
    { label: 'Build master task + budget tracker', status: 'pending' },
    { label: 'HECS balance from ATO', status: 'pending' },
    { label: 'ATO departure advice + CGT review', status: 'pending' },
    { label: 'Certificate of Coverage (Services Australia)', status: 'pending' },
    { label: 'Assess InspectIQ income from Italy (AU clients)', status: 'pending' },
    { label: 'Lavoro Autonomo visa application', status: 'pending' },
    { label: 'DFAT apostilles on all documents', status: 'pending' },
    { label: 'Engage Calabria commercialista', status: 'pending' },
    { label: 'Business plan in Invitalia format', status: 'pending' },
    { label: 'Resign from Youi (before/at grant approval)', status: 'pending' },
    { label: 'Savings target: $20,000 AUD minimum', status: 'pending' },
  ]);

  // Ryan
  renderTasks('ryan-tasks', window.ARNYS_STATE.tasks.ryan);
  renderEquipmentTable();
  renderMenuSections();
  renderSuppliers();

  // Nick
  renderTasks('nick-tasks', window.ARNYS_STATE.tasks.nick);
  renderHeritageSteps();
  renderDocTable();
  renderVisaCards();
  renderChecklist('arrival-checklist', ARNYS_DATA.arrivalChecklist);

  // Finance
  recalcFinance();
  renderSetupBudget();
  renderBurnCalc();
  renderFiveYear();

  // Timeline
  renderTimeline('master-timeline', ARNYS_DATA.timelineItems);
  renderTimeline('predep-timeline', ARNYS_DATA.preDeparture);

  // Settings
  initSettingsPage();

  // Chat
  initChatKeyboard();
  if (window.ARNYS_CONFIG.openrouterKey) {
    updateApiStatusIndicator(true);
  }

  // Charts (after DOM is ready)
  setTimeout(initCharts, 100);

  // Model select
  const modelSelect = document.getElementById('model-select');
  modelSelect?.addEventListener('change', (e) => {
    window.ARNYS_CONFIG.selectedModel = e.target.value;
  });

  // If API key is pre-loaded, inject it into settings page input
  if (window.ARNYS_CONFIG.openrouterKey) {
    const keyInput = document.getElementById('settings-api-key');
    if (keyInput) keyInput.value = window.ARNYS_CONFIG.openrouterKey;
  }
});
