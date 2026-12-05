// Generador de ilustraciones SVG museográficas originales (sin enlaces externos rotos)
function getPortraitSVG(id) {
  const svgs = {
    portada: `<svg viewBox="0 0 260 150" width="100%" aria-label="Ilustración histórica de busto clásico, manuscrito y cerebro">
      <rect x="6" y="6" width="248" height="138" rx="10" fill="#fbf6eb" stroke="#b08a3e" stroke-width="1.5"/>
      <!-- Columna griega izq -->
      <rect x="26" y="34" width="22" height="84" fill="#e6d7bd" stroke="#7d6754" stroke-width="1.2"/>
      <rect x="21" y="28" width="32" height="8" rx="2" fill="#d7be82" stroke="#7d6754" stroke-width="1.2"/>
      <rect x="21" y="116" width="32" height="8" rx="2" fill="#d7be82" stroke="#7d6754" stroke-width="1.2"/>
      <line x1="33" y1="36" x2="33" y2="114" stroke="#9e856c" stroke-width="1"/>
      <line x1="41" y1="36" x2="41" y2="114" stroke="#9e856c" stroke-width="1"/>
      <!-- Busto clásico centro -->
      <circle cx="130" cy="56" r="22" fill="#e9dcc4" stroke="#5e4938" stroke-width="1.6"/>
      <path d="M114 50 Q130 34 146 50" fill="none" stroke="#5e4938" stroke-width="1.4"/>
      <path d="M108 118 C108 92, 152 92, 152 118 Z" fill="#dfd0b5" stroke="#5e4938" stroke-width="1.6"/>
      <rect x="116" y="118" width="28" height="8" fill="#d7be82" stroke="#5e4938" stroke-width="1.2"/>
      <!-- Cerebro simbólico sutil sobre pergamino derecha -->
      <path d="M188 45 C175 45, 172 68, 184 74 C178 82, 192 92, 205 88 C218 92, 232 82, 226 74 C238 68, 235 45, 222 45 C215 37, 195 37, 188 45 Z" fill="#f3e5cd" stroke="#6e2b42" stroke-width="1.5"/>
      <path d="M205 42 L205 87 M186 58 Q196 54 202 64 M224 58 Q214 54 208 64 M188 74 Q198 70 203 78" fill="none" stroke="#6e2b42" stroke-width="1.1"/>
      <!-- Pergamino inferior -->
      <path d="M174 102 L234 102 L230 124 L170 124 Z" fill="#f8eedc" stroke="#7d6754" stroke-width="1.3"/>
      <line x1="182" y1="110" x2="222" y2="110" stroke="#7d6754" stroke-width="1.1"/>
      <line x1="180" y1="117" x2="216" y2="117" stroke="#7d6754" stroke-width="1.1"/>
    </svg>`,
    alcmeon: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><path d="M36 58 C34 38, 52 28, 66 31 C82 33, 90 48, 86 64 C82 76, 68 80, 56 76 C44 74, 37 68, 36 58 Z" fill="#e3efe9" stroke="#1f5443" stroke-width="2"/><path d="M48 44 Q58 50 62 40 M66 44 Q74 52 80 48 M46 60 Q58 64 68 58 M60 76 L58 95" fill="none" stroke="#1f5443" stroke-width="1.8"/><circle cx="38" cy="70" r="6" fill="#fff" stroke="#1f5443" stroke-width="1.8"/><circle cx="38" cy="70" r="2.5" fill="#1f5443"/><path d="M43 68 L54 64" stroke="#1f5443" stroke-width="1.5" stroke-dasharray="2,2"/></svg>`,
    hipocrates: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><circle cx="44" cy="44" r="14" fill="#c94b4b" opacity="0.75"/><circle cx="76" cy="44" r="14" fill="#52799e" opacity="0.75"/><circle cx="44" cy="76" r="14" fill="#d9a441" opacity="0.78"/><circle cx="76" cy="76" r="14" fill="#463f3a" opacity="0.78"/><path d="M60 22 L60 98 M48 34 C66 34 46 54 60 60 C74 66 54 84 60 88" fill="none" stroke="#1f5443" stroke-width="2.5"/></svg>`,
    galeno: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><path d="M40 34 C40 24, 80 24, 80 34 L76 62 C72 74, 48 74, 44 62 Z" fill="#e3efe9" stroke="#1f5443" stroke-width="2"/><path d="M60 68 L60 98 M60 76 L38 88 M60 76 L82 88 M60 86 L42 96 M60 86 L78 96" fill="none" stroke="#1f5443" stroke-width="2"/><circle cx="53" cy="48" r="5" fill="#fff" stroke="#1f5443" stroke-width="1.4"/><circle cx="67" cy="48" r="5" fill="#fff" stroke="#1f5443" stroke-width="1.4"/></svg>`,
    platon: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><circle cx="60" cy="46" r="17" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><path d="M36 96 C38 72, 82 72, 84 96 Z" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><path d="M60 18 L60 27 M46 22 L50 29 M74 22 L70 29" stroke="#b08a3e" stroke-width="2"/><polygon points="60,72 52,88 68,88" fill="none" stroke="#22446e" stroke-width="1.6"/></svg>`,
    aristoteles: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#c28a9d" stroke-width="2"/><rect x="34" y="34" width="52" height="54" rx="5" fill="#f3e6ea" stroke="#6e2b42" stroke-width="2"/><line x1="60" y1="34" x2="60" y2="88" stroke="#6e2b42" stroke-width="1.6"/><path d="M40 48 L54 48 M40 58 L54 58 M66 48 L80 48 M66 58 L80 58" stroke="#6e2b42" stroke-width="1.5"/><circle cx="60" cy="74" r="9" fill="#fff" stroke="#6e2b42" stroke-width="1.6"/><path d="M56 74 L60 70 L64 74 L60 78 Z" fill="#6e2b42"/></svg>`,
    agustin: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><path d="M60 92 C38 76, 30 56, 38 42 C45 32, 56 36, 60 44 C64 36, 75 32, 82 42 C90 56, 82 76, 60 92 Z" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><circle cx="60" cy="58" r="10" fill="#fff" stroke="#b08a3e" stroke-width="1.8"/><path d="M60 22 L60 32 M44 26 L49 34 M76 26 L71 34" stroke="#b08a3e" stroke-width="2"/></svg>`,
    tomas: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><path d="M35 88 L35 45 Q60 26 85 45 L85 88 Z" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><circle cx="60" cy="54" r="13" fill="#fff" stroke="#b08a3e" stroke-width="1.8"/><path d="M60 41 L60 67 M47 54 L73 54" stroke="#22446e" stroke-width="1.8"/></svg>`,
    descartes: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#c28a9d" stroke-width="2"/><line x1="25" y1="60" x2="95" y2="60" stroke="#6e2b42" stroke-width="1.6"/><line x1="60" y1="25" x2="60" y2="95" stroke="#6e2b42" stroke-width="1.6"/><path d="M35 82 Q60 30 85 38" fill="none" stroke="#b08a3e" stroke-width="2.4"/><circle cx="60" cy="60" r="8" fill="#f3e6ea" stroke="#6e2b42" stroke-width="2"/><circle cx="60" cy="60" r="3" fill="#6e2b42"/></svg>`,
    locke: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><rect x="34" y="28" width="52" height="66" rx="3" fill="#fff" stroke="#22446e" stroke-width="2"/><path d="M74 28 L86 40 L74 40 Z" fill="#e4ebf5" stroke="#22446e" stroke-width="1.5"/><path d="M44 76 L72 48" stroke="#b08a3e" stroke-width="2.5"/><polygon points="42,78 48,76 44,72" fill="#22446e"/></svg>`,
    hume: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><circle cx="40" cy="62" r="13" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><circle cx="60" cy="42" r="13" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><circle cx="80" cy="62" r="13" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><path d="M49 52 L53 48 M67 48 L71 52 M53 62 L67 62" stroke="#b08a3e" stroke-width="2.2"/><path d="M48 84 Q60 76 72 84" fill="none" stroke="#22446e" stroke-width="2"/></svg>`,
    wolff: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#c28a9d" stroke-width="2"/><line x1="60" y1="30" x2="60" y2="88" stroke="#6e2b42" stroke-width="2.2"/><line x1="34" y1="44" x2="86" y2="44" stroke="#6e2b42" stroke-width="2.2"/><path d="M34 44 L26 66 L42 66 Z M86 44 L78 66 L94 66 Z" fill="#f3e6ea" stroke="#6e2b42" stroke-width="1.8"/><rect x="44" y="88" width="32" height="6" rx="2" fill="#b08a3e"/></svg>`,
    kant: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#82a1c9" stroke-width="2"/><circle cx="60" cy="60" r="28" fill="#e4ebf5" stroke="#22446e" stroke-width="2"/><line x1="60" y1="60" x2="60" y2="40" stroke="#22446e" stroke-width="2.4"/><line x1="60" y1="60" x2="75" y2="66" stroke="#b08a3e" stroke-width="2.4"/><circle cx="60" cy="60" r="3" fill="#22446e"/></svg>`,
    herbart: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#c28a9d" stroke-width="2"/><line x1="26" y1="64" x2="94" y2="64" stroke="#6e2b42" stroke-width="2" stroke-dasharray="4,3"/><path d="M28 78 Q48 28 66 76" fill="none" stroke="#6e2b42" stroke-width="2.4"/><path d="M48 82 Q68 38 92 78" fill="none" stroke="#b08a3e" stroke-width="2.4"/></svg>`,
    muller: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><path d="M26 60 Q60 32 94 60 Q60 88 26 60 Z" fill="#fff" stroke="#1f5443" stroke-width="2"/><circle cx="60" cy="60" r="13" fill="#e3efe9" stroke="#1f5443" stroke-width="2"/><circle cx="60" cy="60" r="5" fill="#1f5443"/><path d="M88 60 L102 52 M88 60 L102 68" stroke="#b08a3e" stroke-width="2"/></svg>`,
    weber: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><circle cx="60" cy="34" r="6" fill="#e3efe9" stroke="#1f5443" stroke-width="2"/><line x1="56" y1="40" x2="40" y2="86" stroke="#1f5443" stroke-width="2.5"/><line x1="64" y1="40" x2="80" y2="86" stroke="#1f5443" stroke-width="2.5"/><line x1="34" y1="88" x2="86" y2="88" stroke="#b08a3e" stroke-width="2"/></svg>`,
    fechner: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><line x1="30" y1="86" x2="92" y2="86" stroke="#1f5443" stroke-width="2"/><line x1="30" y1="86" x2="30" y2="30" stroke="#1f5443" stroke-width="2"/><path d="M32 82 C36 52, 54 42, 90 38" fill="none" stroke="#b08a3e" stroke-width="3"/></svg>`,
    helmholtz: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><path d="M28 60 L44 60 L50 42 L58 78 L66 48 L72 60 L92 60" fill="none" stroke="#1f5443" stroke-width="2.4"/><circle cx="60" cy="30" r="5" fill="#b08a3e"/><text x="60" y="92" text-anchor="middle" font-size="11" fill="#1f5443" font-weight="bold">Δt · v</text></svg>`,
    darwin: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><line x1="60" y1="90" x2="60" y2="62" stroke="#1f5443" stroke-width="2.4"/><line x1="60" y1="62" x2="40" y2="44" stroke="#1f5443" stroke-width="2"/><line x1="60" y1="62" x2="80" y2="44" stroke="#1f5443" stroke-width="2"/><line x1="40" y1="44" x2="32" y2="32" stroke="#1f5443" stroke-width="1.6"/><line x1="40" y1="44" x2="48" y2="32" stroke="#1f5443" stroke-width="1.6"/><line x1="80" y1="44" x2="72" y2="32" stroke="#1f5443" stroke-width="1.6"/><line x1="80" y1="44" x2="88" y2="32" stroke="#1f5443" stroke-width="1.6"/><circle cx="32" cy="30" r="3.5" fill="#b08a3e"/><circle cx="48" cy="30" r="3.5" fill="#b08a3e"/><circle cx="72" cy="30" r="3.5" fill="#b08a3e"/><circle cx="88" cy="30" r="3.5" fill="#b08a3e"/></svg>`,
    galton: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#7cb09b" stroke-width="2"/><line x1="26" y1="84" x2="94" y2="84" stroke="#1f5443" stroke-width="2"/><path d="M28 83 C40 83, 46 34, 60 34 C74 34, 80 83, 92 83" fill="#e3efe9" stroke="#1f5443" stroke-width="2.2"/><line x1="60" y1="34" x2="60" y2="84" stroke="#b08a3e" stroke-width="1.6" stroke-dasharray="3,2"/></svg>`,
    wundt: `<svg viewBox="0 0 120 120" width="120"><circle cx="60" cy="60" r="52" fill="#f5ede0" stroke="#c28a9d" stroke-width="2"/><rect x="34" y="42" width="52" height="44" rx="4" fill="#f3e6ea" stroke="#6e2b42" stroke-width="2"/><circle cx="60" cy="60" r="13" fill="#fff" stroke="#6e2b42" stroke-width="1.8"/><line x1="60" y1="60" x2="60" y2="50" stroke="#b08a3e" stroke-width="2"/><text x="60" y="34" text-anchor="middle" font-size="11" fill="#6e2b42" font-weight="bold">1879 · LEIPZIG</text></svg>`
  };
  return svgs[id] || svgs.portada;
}

function getRoomAmbientSVG(room) {
  const icons = {
    sala1: `<svg viewBox="0 0 90 90" width="84"><rect x="14" y="14" width="62" height="8" fill="#d7be82" stroke="#5e4938"/><rect x="20" y="22" width="12" height="46" fill="#e9dcc4" stroke="#5e4938"/><rect x="39" y="22" width="12" height="46" fill="#e9dcc4" stroke="#5e4938"/><rect x="58" y="22" width="12" height="46" fill="#e9dcc4" stroke="#5e4938"/><rect x="12" y="68" width="66" height="9" fill="#d7be82" stroke="#5e4938"/></svg>`,
    sala2: `<svg viewBox="0 0 90 90" width="84"><path d="M22 76 L22 38 Q45 12 68 38 L68 76 Z" fill="#efe2ca" stroke="#5e4938" stroke-width="2"/><circle cx="45" cy="40" r="10" fill="#d7be82" stroke="#5e4938"/><path d="M45 30 L45 50 M35 40 L55 40" stroke="#5e4938" stroke-width="1.6"/></svg>`,
    sala3: `<svg viewBox="0 0 90 90" width="84"><circle cx="45" cy="45" r="28" fill="#faf4e8" stroke="#5e4938" stroke-width="1.8"/><polygon points="45,20 51,45 45,70 39,45" fill="#b08a3e"/><polygon points="20,45 45,39 70,45 45,51" fill="#5e4938" opacity="0.7"/></svg>`,
    sala4: `<svg viewBox="0 0 90 90" width="84"><rect x="18" y="22" width="54" height="46" rx="4" fill="#fff" stroke="#5e4938" stroke-width="1.8"/><line x1="26" y1="36" x2="64" y2="36" stroke="#b08a3e" stroke-width="2"/><line x1="26" y1="48" x2="58" y2="48" stroke="#5e4938" stroke-width="1.6"/><line x1="26" y1="58" x2="50" y2="58" stroke="#5e4938" stroke-width="1.6"/></svg>`,
    sala5: `<svg viewBox="0 0 90 90" width="84"><rect x="16" y="24" width="58" height="42" rx="4" fill="#e3efe9" stroke="#1f5443" stroke-width="1.8"/><path d="M22 52 Q36 28 48 48 T70 36" fill="none" stroke="#1f5443" stroke-width="2.2"/><circle cx="62" cy="56" r="5" fill="#b08a3e"/></svg>`,
    salida: `<svg viewBox="0 0 90 90" width="84"><path d="M24 76 L24 24 L66 24 L66 76 Z" fill="#f3e6ea" stroke="#6e2b42" stroke-width="2"/><path d="M36 76 L36 36 L54 36 L54 76" fill="#fff" stroke="#6e2b42" stroke-width="1.6"/><circle cx="50" cy="56" r="2.5" fill="#b08a3e"/></svg>`
  };
  return icons[room] || '';
}

// Muestra la foto de IMAGENES[clave] si existe; si no existe o falla al cargar,
// vuelve a la ilustración SVG original (svgHTML) y a su crédito (creditoSVG).
function getImagenConRespaldo(clave, alt, svgHTML, creditoSVG) {
  const img = (typeof IMAGENES !== 'undefined') ? IMAGENES[clave] : null;
  if (!img) {
    return { media: svgHTML, credito: creditoSVG || '' };
  }
  const svgSeguro = svgHTML.replace(/"/g, '&quot;');
  const credSeguro = (creditoSVG || '').replace(/"/g, '&quot;');
  return {
    media: `<img class="museo-foto" src="${img.src}" alt="${alt}" loading="lazy"
      data-svg="${svgSeguro}" data-credito="${credSeguro}"
      onerror="usarRespaldoSVG(this)">`,
    credito: img.credito
  };
}

function usarRespaldoSVG(imgEl) {
  const box = imgEl.closest('[data-imagen-box]');
  if (box) {
    const cred = box.querySelector('.img-credit');
    if (cred) cred.innerHTML = imgEl.dataset.credito;
  }
  const holder = document.createElement('div');
  holder.innerHTML = imgEl.dataset.svg;
  imgEl.replaceWith(...holder.childNodes);
}

// Foto ancha de ambientación para el encabezado de cada sala.
function getFotoSala(room, titulo) {
  const img = (typeof IMAGENES !== 'undefined') ? IMAGENES[room] : null;
  if (!img) return '';
  return `
    <figure class="room-photo">
      <img src="${img.src}" alt="${titulo}" loading="lazy" onerror="this.closest('figure').remove()">
      <figcaption class="img-credit">${img.credito}</figcaption>
    </figure>`;
}
