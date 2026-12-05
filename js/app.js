function renderApp() {
  const container = document.getElementById('appContainer');
  const topbar = document.getElementById('topbar');
  const viewObj = VIEWS.find(v => v.id === currentViewId) || VIEWS[0];
  const idx = VIEWS.findIndex(v => v.id === currentViewId);

  // Cambiar tema ambiental del body
  document.body.className = viewObj.theme;

  // Mostrar u ocultar barra superior
  if (currentViewId === 'portada') {
    topbar.style.display = 'none';
  } else {
    topbar.style.display = 'block';
    document.getElementById('roomIndicatorText').textContent = viewObj.label;
    document.getElementById('progressFill').style.width = `${Math.round((idx / (VIEWS.length - 1)) * 100)}%`;
    document.getElementById('btnPrevTop').disabled = idx <= 0;
    document.getElementById('btnNextTop').disabled = idx >= VIEWS.length - 1;
  }

  const renderers = {
    portada: viewPortada,
    intro: viewIntro,
    sala1: viewSala1,
    sala2: viewSala2,
    sala3: viewSala3,
    sala4: viewSala4,
    sala5: viewSala5,
    salida: viewSalida,
    sintesis: viewSintesis,
    cierre: viewCierre
  };

  container.innerHTML = renderers[currentViewId]();
  if (currentViewId === 'sintesis') updateSynthesisRows();
}

// Inicialización
renderApp();
