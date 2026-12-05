// Estado de la aplicación
let currentViewId = 'portada';
let filterLabel = 'todas';
let searchTerm = '';

// =========================================================================
// NAVEGACIÓN Y RENDERIZADO
// =========================================================================
function getBadgeHTML(labelKey) {
  const meta = LABEL_META[labelKey];
  return `<span class="badge ${meta.cls}"><span class="badge-dot"></span> ${meta.text}</span>`;
}

function goToView(viewId) {
  currentViewId = viewId;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevView() {
  const idx = VIEWS.findIndex(v => v.id === currentViewId);
  if (idx > 0) goToView(VIEWS[idx - 1].id);
}

function nextView() {
  const idx = VIEWS.findIndex(v => v.id === currentViewId);
  if (idx < VIEWS.length - 1) goToView(VIEWS[idx + 1].id);
}

function toggleIndexModal(open) {
  const modal = document.getElementById('indexModal');
  if (open) {
    const grid = document.getElementById('indexModalGrid');
    grid.innerHTML = VIEWS.map((v, i) => `
      <button class="index-tile ${v.id === currentViewId ? 'current' : ''}" onclick="toggleIndexModal(false); goToView('${v.id}')">
        <strong>${i === 0 ? '🏛️' : i + '.'} ${v.label}</strong>
        <small>${getRoomSubtitle(v.id)}</small>
      </button>
    `).join('');
    modal.classList.add('open');
  } else {
    modal.classList.remove('open');
  }
}

function getRoomSubtitle(id) {
  const map = {
    portada: 'Presentación oficial del museo',
    intro: 'Propósito, convenciones e instrucciones',
    sala1: '5 pioneros · Grecia y Roma',
    sala2: '2 pioneros · Patrística y Escolástica',
    sala3: '3 pioneros · Racionalismo y empirismo',
    sala4: '3 pioneros · Debate científico alemán',
    sala5: '6 pioneros · Fisiología, psicofísica y evolución',
    salida: 'Wilhelm Wundt · Leipzig 1879',
    sintesis: 'Cuadro de los 19 pioneros, línea de tiempo y mapa',
    cierre: 'Resumen, mensaje final y referencias APA 7'
  };
  return map[id] || '';
}

function renderMiniTimeline(activeId) {
  const salas = VIEWS.filter(v => v.id !== 'portada');
  return `
    <nav class="mini-timeline" aria-label="Línea del recorrido por salas">
      ${salas.map((s, idx) => `
        ${idx > 0 ? '<span class="tl-arrow">→</span>' : ''}
        <button class="tl-step ${s.id === activeId ? 'active' : ''}" onclick="goToView('${s.id}')">${s.short}</button>
      `).join('')}
    </nav>
  `;
}

function renderPioneerCard(p) {
  const imagen = getImagenConRespaldo(p.id, `Retrato de ${p.name}`, getPortraitSVG(p.id), p.credit);
  return `
    <article class="pioneer-card" id="ficha-${p.id}">
      <div class="pioneer-top">
        <div class="pioneer-portrait-box" data-imagen-box>
          <div class="pioneer-svg-frame">${imagen.media}</div>
          <div class="img-credit">${imagen.credito}</div>
        </div>
        <div class="pioneer-header-info">
          ${getBadgeHTML(p.label)}
          <h3>${p.name}</h3>
          <div class="pioneer-dates">📅 ${p.dates} · <span style="font-weight:500; color:var(--sepia-medio);">${p.era}</span></div>
          <blockquote class="pioneer-quote">${p.quote}</blockquote>
        </div>
      </div>

      <div class="pioneer-body">
        <section class="pioneer-section">
          <h4>1. ¿Quién fue? (Contexto histórico)</h4>
          <p>${p.who}</p>
        </section>
        <section class="pioneer-section">
          <h4>2. ¿Qué aportó?</h4>
          <p>${p.contribution}</p>
        </section>
        <section class="pioneer-section">
          <h4>3. ¿Qué relación tiene con la psicología?</h4>
          <p>${p.relation}</p>
        </section>
      </div>

      <div class="pioneer-footer">
        <div><strong>Obra principal:</strong> ${p.mainWork}</div>
        <div><strong>Conexión en el recorrido:</strong> ${p.connection}</div>
      </div>
    </article>
  `;
}

function renderBottomNav(prevLabel, nextLabel) {
  const idx = VIEWS.findIndex(v => v.id === currentViewId);
  return `
    <div class="bottom-nav">
      <div>
        ${idx > 0 ? `<button class="btn" onclick="prevView()">← Anterior (${prevLabel || VIEWS[idx-1].short})</button>` : ''}
        <button class="btn" onclick="toggleIndexModal(true)">🗺️ Ver índice</button>
        <button class="btn" onclick="goToView('portada')">🏛️ Inicio</button>
      </div>
      <div>
        ${idx < VIEWS.length - 1 ? `<button class="btn btn-primary" onclick="nextView()">Siguiente (${nextLabel || VIEWS[idx+1].short}) →</button>` : ''}
      </div>
    </div>
  `;
}
