// =========================================================================
// VISTAS DEL MUSEO
// =========================================================================

function viewPortada() {
  return `
    <section class="view-panel cover-wrapper">
      <div class="cover-eyebrow">Museo Virtual de Historia de la Psicología · Exposición Académica</div>
      <h1 class="cover-title">Los pioneros de la psicología precientífica</h1>
      <p class="cover-motto">Recorrido histórico por las ideas sobre el alma, la mente y la experiencia humana</p>

      <div class="cover-art">
        ${getPortraitSVG('portada')}
        <div class="img-credit" style="margin-top:6px;">
          Composición museográfica: columna clásica, busto griego, cerebro simbólico y manuscrito histórico. Elaboración propia UNAD (2026). CC BY-NC 4.0.
        </div>
      </div>

      <div class="cover-meta">
        <div><strong>Integrantes del equipo curatorial</strong>Ciro David Meza Rodríguez<br/>Daniela Delgado Bertel</div>
        <div><strong>Grupo colaborativo</strong>402537616_8</div>
        <div><strong>Curso</strong>Antecedentes de la Psicología</div>
        <div><strong>Institución y fecha</strong>Universidad Nacional Abierta y a Distancia (UNAD)<br/>Diciembre de 2026</div>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
        <button class="btn btn-primary btn-lg" onclick="goToView('intro')">🏛️ Entrar al museo e iniciar recorrido</button>
        <button class="btn btn-lg" onclick="toggleIndexModal(true)">🗺️ Explorar mapa de salas</button>
      </div>
    </section>
  `;
}

function viewIntro() {
  return `
    <section class="view-panel">
      ${renderMiniTimeline('intro')}

      <div class="card">
        <div class="room-kicker">Bienvenida e introducción al museo</div>
        <h1 class="room-title" style="font-size:2.3rem;">¡Bienvenido(a) a la exposición sobre los orígenes del pensamiento psicológico!</h1>
        <p>
          Cuando se pregunta por el nacimiento de la psicología, muchas personas señalan de inmediato el año <strong>1879</strong>, cuando <strong>Wilhelm Wundt</strong> inauguró el primer laboratorio de psicología experimental en la Universidad de Leipzig. Sin embargo, ese momento no surgió de la nada: la inquietud por comprender la mente y la conducta humana viene de muchos siglos atrás (Castro, 2017).
        </p>
        <p>
          Mucho antes de que existiera la psicología como ciencia independiente, <strong>médicos, religiosos, filósofos y estudiosos de la naturaleza humana</strong> se hicieron preguntas fundamentales que aún resuenan hoy: <em>¿cómo funciona la mente?, ¿de dónde provienen nuestras emociones?, ¿cómo conocemos el mundo? y ¿qué relación existe entre el cuerpo y el alma?</em> (Fernández & Buis, 2022).
        </p>
        <p>
          <strong>Propósito de este museo:</strong> mostrar que la psicología posee profundos antecedentes filosóficos, culturales, médicos y fisiológicos, y que no nació de golpe con el laboratorio científico. Llamamos <strong>psicología precientífica</strong> a este extenso periodo histórico en el que el pensamiento sobre lo humano se desarrolló dentro de la filosofía, la teología, la medicina, la fisiología y la biología.
        </p>
      </div>

      <div class="card">
        <h2 style="font-size:1.75rem; margin-bottom:10px;">Entre las ciencias sociales y las ciencias naturales</h2>
        <p>
          La evolución del pensamiento psicológico no siguió un único camino, sino múltiples rutas que dialogaron entre sí: desde las <strong>ciencias sociales y humanidades</strong> (filosofía, historia, educación, ética y cultura) hasta las <strong>ciencias naturales</strong> (anatomía, medicina, fisiología, física y biología evolutiva) (Roncancio-Henao & Gutiérrez, 2023). Para orientar tu visita, cada ficha lleva una etiqueta de color:
        </p>
        <div class="compare-grid" style="margin-top:12px;">
          <div class="card-soft" style="border-left:4px solid var(--nat-text);">
            ${getBadgeHTML('naturales')}
            <p style="margin:8px 0 0; font-size:0.93rem;">Destaca aportes centrados en el <strong>cuerpo, el cerebro, la biología, la fisiología y los procesos físicos</strong> medibles.</p>
          </div>
          <div class="card-soft" style="border-left:4px solid var(--soc-text);">
            ${getBadgeHTML('sociales')}
            <p style="margin:8px 0 0; font-size:0.93rem;">Agrupa ideas enfocadas en el <strong>pensamiento, la experiencia subjetiva, la moral, la educación, la cultura y la sociedad</strong>.</p>
          </div>
          <div class="card-soft" style="border-left:4px solid var(--amb-text);">
            ${getBadgeHTML('ambas')}
            <p style="margin:8px 0 0; font-size:0.93rem;">Señala a pensadores cuyos planteamientos <strong>relacionan ambas perspectivas</strong> (biológica/natural y filosófico/social).</p>
          </div>
        </div>

        <div class="card-soft" style="margin-top:16px; background:#fff8ea; border-color:var(--dorado-claro);">
          <strong>📌 Aclaraciones curatoriales importantes:</strong>
          <ul style="margin:6px 0 0; padding-left:20px;">
            <li>Las etiquetas de colores tienen un fin <strong>orientador y pedagógico</strong>; no dividen de forma absoluta el rico pensamiento de cada autor.</li>
            <li>Las ideas expuestas en las salas no equivalen a las teorías psicológicas actuales, sino que constituyen sus <strong>antecedentes históricos y conceptuales</strong>.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h2 style="font-size:1.75rem; margin-bottom:8px;">Cómo recorrer el museo (5 salas + salida)</h2>
        <p>
          El recorrido está organizado en <strong>cinco salas históricas en orden cronológico</strong> más una <strong>puerta de salida</strong> dedicada a 1879, seguidas de una <strong>Sala de síntesis</strong> y el <strong>Cierre con referencias APA 7</strong>. Puedes avanzar con los botones <em>Siguiente</em> y <em>Anterior</em>, regresar al <em>Inicio</em> o saltar directamente a cualquier sala desde el botón <em>Índice</em> o mediante el siguiente mapa:
        </p>
        <div class="index-grid">
          ${VIEWS.slice(2).map((v, i) => `
            <button class="index-tile" onclick="goToView('${v.id}')">
              <strong>${v.label}</strong>
              <small>${getRoomSubtitle(v.id)}</small>
            </button>
          `).join('')}
        </div>
      </div>

      ${renderBottomNav('Portada', 'Sala 1: Grecia')}
    </section>
  `;
}

function viewRoom(roomId, kicker, title, introText, extraHTML, transitionTitle, transitionText, nextId) {
  const list = PIONEERS.filter(p => p.room === roomId);
  return `
    <section class="view-panel">
      ${renderMiniTimeline(roomId)}

      <div class="room-header">
        <div>
          <div class="room-kicker">${kicker}</div>
          <h1 class="room-title">${title}</h1>
          <p style="margin:0;">${introText}</p>
        </div>
        ${getFotoSala(roomId, title) || `<div class="room-ambient" aria-hidden="true">${getRoomAmbientSVG(roomId)}</div>`}
      </div>

      ${list.map(renderPioneerCard).join('')}

      ${extraHTML || ''}

      <div class="transition-banner">
        <div>
          <h3>${transitionTitle}</h3>
          <p>${transitionText}</p>
        </div>
        <button class="btn btn-primary" onclick="goToView('${nextId}')">Avanzar a la siguiente sala →</button>
      </div>

      ${renderBottomNav()}
    </section>
  `;
}

function viewSala1() {
  const platonAristoteles = `
    <div class="card" style="border-top:4px solid var(--dorado);">
      <h2 style="font-size:1.8rem; margin-bottom:6px;">Contraste curatorial: Platón frente a Aristóteles</h2>
      <p style="margin-bottom:10px;">
        Aunque ambos pensadores compartieron veinte años en la Academia de Atenas, sus concepciones sobre el alma, las emociones y el modo de conocer marcaron dos grandes tradiciones en la historia de la psicología (Castro, 2017; Fernández & Buis, 2022).
      </p>
      <div class="compare-grid">
        <div class="compare-box" style="border-top:4px solid var(--soc-text);">
          <h4>Platón (427–347 a. C.) · Racionalismo idealista</h4>
          <ul>
            <li><strong>Relación alma-cuerpo:</strong> Dualismo; el alma es inmortal, inmaterial y distinta del cuerpo.</li>
            <li><strong>Origen del conocimiento:</strong> La razón recuerda las Ideas eternas; los sentidos engañan.</li>
            <li><strong>Emociones y cultura:</strong> Emociones separadas y subordinadas a la razón; desconfianza frente al teatro y la poesía porque avivan las pasiones irracionales.</li>
            <li><strong>Proyección posterior:</strong> Influyó en San Agustín y en las tradiciones racionalistas.</li>
          </ul>
        </div>
        <div class="compare-box" style="border-top:4px solid var(--amb-text);">
          <h4>Aristóteles (384–322 a. C.) · Naturalismo hilemórfico</h4>
          <ul>
            <li><strong>Relación alma-cuerpo:</strong> Unidad funcional (<em>De Anima</em>); el alma es la forma y principio organizador del cuerpo vivo.</li>
            <li><strong>Origen del conocimiento:</strong> Observación de la naturaleza y experiencia sensorial como punto de partida.</li>
            <li><strong>Emociones y cultura:</strong> En la <em>Retórica</em>, analiza las emociones ligadas a juicios, creencias e interacción social.</li>
            <li><strong>Proyección posterior:</strong> Influyó en Tomás de Aquino y en el empirismo posterior.</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  return viewRoom(
    'sala1',
    'Sala 1 · Antigüedad clásica (c. s. VI a. C. – III d. C.)',
    'Los griegos: las primeras preguntas sobre el alma y las emociones',
    'En la Grecia antigua no existía la psicología como profesión ni como ciencia autónoma, pero sí un intenso interés médico y filosófico por entender el comportamiento humano, la sede de la percepción, la naturaleza de las emociones y la relación entre alma (<em>psique</em>) y cuerpo (Castro, 2017; Fernández & Buis, 2022).',
    platonAristoteles,
    'Transición: de los griegos a la mirada de la fe',
    'Con la caída del mundo clásico grecorromano y la expansión del cristianismo en Occidente, las preguntas sobre la psique, la memoria y las pasiones no desaparecieron: se reinterpretaron a la luz de la fe, la interioridad espiritual y la relación del ser humano con Dios.',
    'sala2'
  );
}

function viewSala2() {
  return viewRoom(
    'sala2',
    'Sala 2 · Edad Media (s. IV – XIII)',
    'La Edad Media: comprender el alma desde la fe',
    'Durante la Edad Media europea, la religión cristiana ejerció una profunda influencia en la explicación del ser humano. El alma dejó de estudiarse únicamente como principio biológico o racional y pasó a vincularse estrechamente con Dios, la fe, la conciencia moral y la inmortalidad (Castro, 2017).',
    '',
    'Transición: de la fe a la razón y la experiencia',
    'Hacia los siglos XVI y XVII, el Renacimiento y la Revolución Científica transformaron la mirada europea. El foco comenzó a desplazarse desde la autoridad teológica hacia la razón autónoma, el cuerpo estudiado mecánicamente y la experiencia individual como fuente de conocimiento.',
    'sala3'
  );
}

function viewSala3() {
  const humeDemo = `
    <div class="interactive-demo">
      <h4>🎵 Experimento interactivo en sala: la canción y el recuerdo según David Hume</h4>
      <p style="margin:0 0 8px;">Haz clic en cada principio de asociación para ver cómo la mente conecta ideas a partir de una experiencia cotidiana:</p>
      <div class="demo-buttons">
        <button class="btn" onclick="showHumeExample('semejanza')">1. Por semejanza</button>
        <button class="btn" onclick="showHumeExample('cercania')">2. Por cercanía (contigüidad)</button>
        <button class="btn" onclick="showHumeExample('causa')">3. Por causa-efecto</button>
      </div>
      <div class="demo-output" id="humeDemoOutput">
        Selecciona un principio asociativo para observar cómo opera el ejemplo de la canción y el recuerdo.
      </div>
    </div>
  `;

  return viewRoom(
    'sala3',
    'Sala 3 · Edad Moderna (s. XVII – XVIII)',
    'La Edad Moderna: la mente y la experiencia individual',
    'En la Modernidad ganan protagonismo la razón crítica, la observación sistemática y la experiencia personal. Las preguntas centrales de esta sala giran en torno a cómo conocemos el mundo, de dónde provienen nuestras ideas y qué papel desempeñan tanto el cuerpo como los sentidos (Castro, 2017).',
    humeDemo,
    'Transición: de la discusión filosófica al debate sobre estudiar la mente con método científico',
    'Las explicaciones racionalistas y empiristas mostraron la riqueza de la mente humana, pero dejaron abierta una cuestión decisiva en la Alemania ilustrada: si la física y la anatomía ya eran ciencias exactas, ¿podría la mente estudiarse también de forma científica y cuantitativa?',
    'sala4'
  );
}

function showHumeExample(type) {
  const out = document.getElementById('humeDemoOutput');
  const msgs = {
    semejanza: '<strong>Asociación por semejanza:</strong> Escuchas hoy una melodía nueva en la radio y, casi sin esfuerzo, te recuerda otra canción antigua porque tienen un ritmo, un timbre de voz o una armonía parecida.',
    cercania: '<strong>Asociación por cercanía (contigüidad):</strong> Escuchas una canción específica y de inmediato evocas la casa, el viaje, la época escolar o la persona con quien solías oírla, porque ambas vivencias ocurrieron próximas en el tiempo o en el espacio.',
    causa: '<strong>Asociación por causa-efecto:</strong> Al escuchar los primeros acordes de esa canción sientes alegría, calma o nostalgia; la costumbre ha unido el estímulo musical con un efecto emocional predecible en tu memoria.'
  };
  out.innerHTML = msgs[type];
}

function viewSala4() {
  return viewRoom(
    'sala4',
    'Sala 4 · Ilustración alemana (s. XVIII – inicios s. XIX)',
    'La Ilustración alemana: ¿puede estudiarse la mente de manera científica?',
    'En las universidades alemanas del siglo XVIII y principios del XIX surgió una pregunta provocadora: si el cuerpo y el mundo físico pueden observarse, experimentarse y medirse con matemáticas, ¿puede hacerse algo semejante con la mente humana? (Castro, 2017; Leahey, 2013).',
    '',
    'Transición: del debate filosófico al laboratorio',
    'Aunque Kant dudaba de que la mente pudiera medirse, Herbart propuso leyes matemáticas de las representaciones y abrió el camino. La respuesta definitiva no tardaría en llegar desde los laboratorios de fisiología, física y biología del siglo XIX.',
    'sala5'
  );
}

function viewSala5() {
  const fechnerDemo = `
    <div class="interactive-demo">
      <h4>🔊 Demostración interactiva en sala: el volumen de la canción y la Ley de Weber-Fechner</h4>
      <p style="margin:0 0 10px;">
        Mueve el deslizador del volumen físico (estímulo) para observar por qué un mismo incremento físico se percibe mucho más cuando el sonido es bajo que cuando ya está alto:
      </p>
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:14px;">
        <label for="volSlider" style="font-weight:700;">Estímulo físico (volumen): <span id="volVal">10</span> / 100</label>
        <input type="range" id="volSlider" min="1" max="100" value="10" oninput="updateFechnerDemo(this.value)" style="flex:1; min-width:200px; accent-color:#1f5443;" />
      </div>
      <div class="demo-output" id="fechnerDemoOutput"></div>
    </div>
  `;

  const html = viewRoom(
    'sala5',
    'Sala 5 · Siglo XIX (1801 – 1911)',
    'El siglo XIX: cuando la psicología comenzó a acercarse al laboratorio',
    'Durante el siglo XIX la pregunta cambia de «¿qué es el alma?» a «¿se puede medir lo que sentimos?». Gracias a los avances de la fisiología, la física y la biología evolutiva, la mente empezó a investigarse en laboratorios experimentales. Conviene recordar que estos personajes aún no eran psicólogos profesionales porque la psicología todavía no existía como disciplina científica autónoma (Castro, 2017; Roncancio-Henao & Gutiérrez, 2023).',
    fechnerDemo,
    'Antes de salir… hacia la puerta de 1879',
    'A lo largo del siglo XIX la conversación pasó de la especulación filosófica a la física sensorial, la fisiología del sistema nervioso, la cronometría mental, la biología evolutiva y la estadística. Todos estos caminos convergen ahora frente a la puerta donde nos espera Wilhelm Wundt.',
    'salida'
  );

  setTimeout(() => updateFechnerDemo(10), 20);
  return html;
}

function updateFechnerDemo(val) {
  const numEl = document.getElementById('volVal');
  const out = document.getElementById('fechnerDemoOutput');
  if (!numEl || !out) return;
  const I = Number(val);
  numEl.textContent = I;
  // Sensación logarítmica normalizada 0..100
  const S = Math.round((Math.log10(I) / 2) * 100);
  const nextStep = Math.min(100, I + 5);
  const Snext = Math.round((Math.log10(nextStep) / 2) * 100);
  const diff = Snext - S;
  out.innerHTML = `
    <strong>Sensación percibida aproximada (escala logarítmica):</strong> ${S}%<br/>
    Si en este punto subes <strong>+5 unidades</strong> el volumen (de ${I} a ${nextStep}), la sensación percibida cambia en <strong>+${diff}%</strong>.
    <br/><span style="color:var(--sepia-medio); font-size:0.88rem;">
      ${I <= 20 ? '➡️ Como el volumen inicial es bajo, un pequeño aumento físico se nota muchísimo.' : I >= 70 ? '➡️ Como el volumen ya es muy alto, ese mismo aumento de +5 apenas se percibe.' : '➡️ A medida que sube el estímulo, cada aumento igual produce una diferencia percibida menor.'}
    </span>
  `;
}

function viewSalida() {
  return `
    <section class="view-panel">
      ${renderMiniTimeline('salida')}

      <div class="room-header">
        <div>
          <div class="room-kicker">Salida del recorrido precientífico · Leipzig, 1879</div>
          <h1 class="room-title">La puerta de entrada a la psicología científica</h1>
          <p style="margin:0;">
            Al cruzar esta puerta llegamos al punto de encuentro entre las tradiciones filosóficas, sociales y fisiológicas estudiadas en las cinco salas anteriores: la creación del primer laboratorio dedicado explícitamente a la investigación psicológica experimental (Castro, 2017).
          </p>
        </div>
        ${getFotoSala('salida', 'La puerta de entrada a la psicología científica') || `<div class="room-ambient" aria-hidden="true">${getRoomAmbientSVG('salida')}</div>`}
      </div>

      ${renderPioneerCard(WUNDT)}

      <div class="card" style="background:#fff9ec; border-left:5px solid var(--dorado);">
        <h2 style="font-size:1.65rem; margin-bottom:8px;">⚠️ Aclaración histórica fundamental sobre 1879</h2>
        <p style="margin:0;">
          <strong>1879 no es el comienzo absoluto de la historia de la psicología.</strong> El laboratorio de Leipzig representa el hito institucional y metodológico de la psicología científica, pero su existencia solo fue posible gracias a más de dos milenios de preguntas griegas sobre el alma y las emociones, análisis medievales de la interioridad, debates modernos sobre la experiencia y la razón, cuestionamientos ilustrados y mediciones fisiológicas y evolutivas del siglo XIX (Castro, 2017; Roncancio-Henao & Gutiérrez, 2023).
        </p>
      </div>

      <div class="transition-banner">
        <div>
          <h3>Del recorrido histórico a la visión panorámica</h3>
          <p>Antes de despedirnos, te invitamos a pasar a la Sala de síntesis para comparar a los 19 pioneros precientíficos, observar la línea de tiempo general y responder las preguntas centrales del museo.</p>
        </div>
        <button class="btn btn-primary" onclick="goToView('sintesis')">Ir a la Sala de síntesis →</button>
      </div>

      ${renderBottomNav()}
    </section>
  `;
}

function viewSintesis() {
  const natCount = PIONEERS.filter(p => p.label === 'naturales').length;
  const socCount = PIONEERS.filter(p => p.label === 'sociales').length;
  const ambCount = PIONEERS.filter(p => p.label === 'ambas').length;

  return `
    <section class="view-panel">
      ${renderMiniTimeline('sintesis')}

      <div class="card">
        <div class="room-kicker">Sala de síntesis · Visión comparada</div>
        <h1 class="room-title" style="font-size:2.2rem;">Síntesis de los 19 pioneros precientíficos</h1>
        <p>
          Esta sala reúne en perspectiva comparada a los <strong>19 pioneros de la psicología precientífica</strong> (Salas 1 a 5), mostrando cómo se distribuyen sus aportes entre las ciencias naturales, las ciencias sociales y la integración de ambas (además de Wilhelm Wundt en la Salida como puente hacia la psicología científica).
        </p>

        <!-- Recuento por etiqueta -->
        <h2 style="font-size:1.55rem; margin-top:20px;">1. Recuento de pioneros por etiqueta (19 precientíficos)</h2>
        <div class="stats-grid">
          <div class="stat-card" style="border-top:4px solid var(--nat-text);">
            <div class="stat-num" style="color:var(--nat-text);">${natCount}</div>
            ${getBadgeHTML('naturales')}
            <p style="font-size:0.84rem; margin:8px 0 0;">Alcmeón, Hipócrates, Galeno, Müller, Weber, Fechner, Helmholtz, Darwin y Galton.</p>
          </div>
          <div class="stat-card" style="border-top:4px solid var(--soc-text);">
            <div class="stat-num" style="color:var(--soc-text);">${socCount}</div>
            ${getBadgeHTML('sociales')}
            <p style="font-size:0.84rem; margin:8px 0 0;">Platón, San Agustín, Tomás de Aquino, Locke, Hume y Kant.</p>
          </div>
          <div class="stat-card" style="border-top:4px solid var(--amb-text);">
            <div class="stat-num" style="color:var(--amb-text);">${ambCount}</div>
            ${getBadgeHTML('ambas')}
            <p style="font-size:0.84rem; margin:8px 0 0;">Aristóteles, Descartes, Wolff y Herbart. <br/><em>(+ Wundt en la Salida de 1879).</em></p>
          </div>
        </div>
      </div>

      <!-- Mapa conceptual -->
      <div class="card">
        <h2 style="font-size:1.65rem;">2. Mapa conceptual de conexiones históricas</h2>
        <div class="concept-flow">
          <div class="concept-node">
            <strong>Alma y cuerpo</strong>
            <span>Grecia y Edad Media: naturaleza orgánica, humores, razón, emociones, fe e introspección.</span>
          </div>
          <span class="concept-arrow">→</span>
          <div class="concept-node">
            <strong>Experiencia y razón</strong>
            <span>Edad Moderna e Ilustración: dualismo, mente como hoja en blanco, asociación e interrogante científico.</span>
          </div>
          <span class="concept-arrow">→</span>
          <div class="concept-node">
            <strong>Medición y evolución</strong>
            <span>Siglo XIX: fisiología nerviosa, umbrales, psicofísica, impulso nervioso, adaptación y diferencias individuales.</span>
          </div>
          <span class="concept-arrow">→</span>
          <div class="concept-node" style="background:#f3e6ea; border-color:var(--amb-text);">
            <strong>Laboratorio (1879)</strong>
            <span>Leipzig (Wundt): psicología experimental y psicología de los pueblos.</span>
          </div>
        </div>
      </div>

      <!-- Línea de tiempo general -->
      <div class="card">
        <h2 style="font-size:1.65rem;">3. Línea de tiempo general: de la Antigüedad a 1879</h2>
        <div class="timeline-general">
          <div class="tg-item"><strong>Antigüedad griega y romana (c. s. VI a. C. – s. III d. C.):</strong> Alcmeón señala el cerebro; Hipócrates y Galeno formulan la teoría humoral y anatómica; Platón separa alma y cuerpo; Aristóteles integra vida biológica, mente y emociones sociales.</div>
          <div class="tg-item"><strong>Edad Media (354 – 1274):</strong> San Agustín explora la interioridad subjetiva; Tomás de Aquino armoniza a Aristóteles con la teología escolástica.</div>
          <div class="tg-item"><strong>Edad Moderna (1596 – 1776):</strong> Descartes plantea el dualismo mente-cuerpo mecánico; Locke y Hume consolidan el empirismo y las leyes de asociación de ideas.</div>
          <div class="tg-item"><strong>Ilustración alemana (1679 – 1841):</strong> Wolff divide psicología racional y empírica; Kant duda de su medición exacta; Herbart propone matemáticas y umbral de conciencia.</div>
          <div class="tg-item"><strong>Siglo XIX (1801 – 1911):</strong> Müller, Weber, Fechner y Helmholtz miden sensaciones y conducción nerviosa; Darwin y Galton explican evolución, emociones y diferencias individuales.</div>
          <div class="tg-item" style="border-left:4px solid var(--dorado);"><strong>1879 (Salida):</strong> Wilhelm Wundt inaugura el laboratorio experimental en Leipzig, abriendo institucionalmente la psicología científica.</div>
        </div>
      </div>

      <!-- Cuadro comparativo filtrable de los 19 pioneros -->
      <div class="card">
        <h2 style="font-size:1.65rem; margin-bottom:10px;">4. Cuadro comparativo de los 19 pioneros</h2>
        <div class="table-controls">
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <button class="btn ${filterLabel==='todas'?'btn-primary':''}" onclick="setFilter('todas')">Todos (19)</button>
            <button class="btn ${filterLabel==='naturales'?'btn-primary':''}" onclick="setFilter('naturales')">Ciencias naturales (${natCount})</button>
            <button class="btn ${filterLabel==='sociales'?'btn-primary':''}" onclick="setFilter('sociales')">Ciencias sociales (${socCount})</button>
            <button class="btn ${filterLabel==='ambas'?'btn-primary':''}" onclick="setFilter('ambas')">Ambas (${ambCount})</button>
          </div>
          <input type="text" class="search-input" placeholder="Buscar pionero o aporte..." value="${searchTerm}" oninput="setSearch(this.value)" />
        </div>

        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Época / Fechas</th>
                <th>Aporte principal</th>
                <th>Etiqueta de ciencia</th>
              </tr>
            </thead>
            <tbody id="synthesisTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- Respuestas a las preguntas del museo -->
      <div class="card">
        <h2 style="font-size:1.65rem;">5. Respuestas a las preguntas centrales del museo</h2>
        <div class="compare-grid">
          <div class="card-soft">
            <h4 style="margin-bottom:6px;">💭 ¿Cómo pensamos?</h4>
            <p style="margin:0; font-size:0.93rem;">Desde el cerebro (Alcmeón), la razón que ordena juicios (Platón, Aristóteles, Descartes), las representaciones dinámicas en la conciencia (Herbart) y los procesos medibles en el tiempo nervioso (Helmholtz).</p>
          </div>
          <div class="card-soft">
            <h4 style="margin-bottom:6px;">❤️ ¿Cómo sentimos?</h4>
            <p style="margin:0; font-size:0.93rem;">Mediante humores y temperamentos (Hipócrates, Galeno), emociones ligadas a creencias sociales (Aristóteles), pasiones del alma, umbrales sensoriales (Weber, Fechner) y respuestas evolutivas adaptativas (Darwin).</p>
          </div>
          <div class="card-soft">
            <h4 style="margin-bottom:6px;">📘 ¿Cómo aprendemos?</h4>
            <p style="margin:0; font-size:0.93rem;">A través de la observación y la experiencia que escribe sobre la «hoja en blanco» (Locke), la educación de las representaciones mentales (Herbart) y la adaptación del organismo a su entorno (Darwin).</p>
          </div>
          <div class="card-soft">
            <h4 style="margin-bottom:6px;">🕯️ ¿Cómo recordamos?</h4>
            <p style="margin:0; font-size:0.93rem;">Mediante la exploración de la memoria interior (San Agustín) y los principios asociativos por semejanza, cercanía y causa-efecto que enlazan nuestras experiencias pasadas con el presente (Aristóteles, Hume).</p>
          </div>
        </div>
      </div>

      ${renderBottomNav()}
    </section>
  `;
}

function setFilter(lbl) {
  filterLabel = lbl;
  renderApp();
}

function setSearch(val) {
  searchTerm = val;
  updateSynthesisRows();
}

function updateSynthesisRows() {
  const tbody = document.getElementById('synthesisTableBody');
  if (!tbody) return;
  const q = searchTerm.trim().toLowerCase();
  const rows = PIONEERS.filter(p => {
    const matchLabel = filterLabel === 'todas' || p.label === filterLabel;
    const matchText = !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortSummary.toLowerCase().includes(q) ||
      p.era.toLowerCase().includes(q);
    return matchLabel && matchText;
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:20px;">No se encontraron pioneros con ese criterio de búsqueda.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((p, idx) => `
    <tr>
      <td><strong>${idx + 1}</strong></td>
      <td><strong>${p.name}</strong><br/><small style="color:var(--sepia-suave);">${p.roomName}</small></td>
      <td>${p.dates}<br/><small style="color:var(--sepia-suave);">${p.era}</small></td>
      <td>${p.shortSummary}</td>
      <td>${getBadgeHTML(p.label)}</td>
    </tr>
  `).join('');
}

function viewCierre() {
  return `
    <section class="view-panel">
      ${renderMiniTimeline('cierre')}

      <div class="card">
        <div class="room-kicker">Cierre del recorrido</div>
        <h1 class="room-title" style="font-size:2.3rem;">Resumen final de la exposición</h1>
        <ul style="padding-left:20px;">
          <li><strong>Sala 1 (Los griegos):</strong> Alcmeón, Hipócrates y Galeno vincularon la mente con el cerebro y el cuerpo; Platón y Aristóteles debatieron sobre el alma, la razón, las emociones y la observación natural.</li>
          <li><strong>Sala 2 (Edad Media):</strong> San Agustín inauguró la mirada introspectiva sobre la memoria y la interioridad, mientras Tomás de Aquino integró a Aristóteles con la teología cristiana.</li>
          <li><strong>Sala 3 (Edad Moderna):</strong> Descartes separó mente consciente y cuerpo mecánico; Locke y Hume explicaron el conocimiento desde la experiencia y la asociación de ideas.</li>
          <li><strong>Sala 4 (Ilustración alemana):</strong> Wolff sistematizó la psicología, Kant cuestionó su carácter de ciencia exacta y Herbart propuso leyes matemáticas y dinámicas de las representaciones.</li>
          <li><strong>Sala 5 (Siglo XIX):</strong> Müller, Weber, Fechner y Helmholtz midieron sensaciones e impulsos nerviosos; Darwin y Galton aportaron la perspectiva evolutiva y la medición estadística de las diferencias individuales.</li>
          <li><strong>Salida (1879):</strong> Wilhelm Wundt consolidó institucionalmente la psicología científica en Leipzig integrando laboratorio y cultura.</li>
        </ul>

        <div class="card-soft" style="margin-top:16px; background:#fbf5e8; border-left:4px solid var(--dorado);">
          <p style="margin:0 0 8px;"><strong>Idea central:</strong> Cada pensador aportó una manera distinta de mirar al ser humano.</p>
          <p style="margin:0 0 8px;"><strong>Mensaje final:</strong> La psicología no apareció de un momento a otro ni por obra de una sola disciplina, sino del largo diálogo entre la filosofía, las ciencias naturales, las ciencias sociales y la experiencia humana.</p>
          <p style="margin:0;"><strong>Aclaración:</strong> Las ideas presentadas en este museo constituyen valiosos antecedentes históricos y conceptuales, y no equivalen de forma directa a las teorías psicológicas contemporáneas.</p>
        </div>

        <div style="text-align:center; margin-top:22px; padding:18px; background:linear-gradient(135deg,#3a2b20,#554030); color:#fbf8f3; border-radius:12px;">
          <h2 style="color:var(--dorado-claro); margin-bottom:4px; font-size:2rem;">¡Gracias por acompañarnos en esta visita!</h2>
          <p style="margin:0; opacity:0.92;">Esperamos que este recorrido haya ampliado tu mirada sobre las raíces de la psicología.</p>
        </div>
      </div>

      <div class="card">
        <h2 style="font-size:1.75rem;">Créditos académicos y referencias (Normas APA 7.ª ed.)</h2>
        <p style="font-size:0.93rem; color:var(--sepia-medio);">
          Las fichas de este museo emplean citas parentéticas en estilo APA 7 dentro del texto —tales como <code>(Castro, 2017)</code>, <code>(Fernández &amp; Buis, 2022)</code> y <code>(Roncancio-Henao &amp; Gutiérrez, 2023)</code>— respaldadas por los recursos bibliográficos del curso y fuentes académicas complementarias:
        </p>
        <ul class="apa-list">
          <li>Castro, J. (2017). <em>Historia de la psicología</em>. UNED. <a href="https://elibro-net.bibliotecavirtual.unad.edu.co/es/lc/unad/titulos/103058" target="_blank" rel="noopener">https://elibro-net.bibliotecavirtual.unad.edu.co/es/lc/unad/titulos/103058</a></li>
          <li>Fernández, C. N., &amp; Buis, E. J. (2022). Sentir y emocionar(se): Aproximaciones al estudio de la afectividad en la Grecia antigua. <em>Circe de Clásicos y Modernos</em>, 26(2), 15–44. <a href="https://doi.org/10.19137/circe-2022-260201" target="_blank" rel="noopener">https://doi.org/10.19137/circe-2022-260201</a></li>
          <li>Hothersall, D. (2005). <em>Historia de la psicología</em> (4.ª ed.). McGraw-Hill.</li>
          <li>Leahey, T. H. (2013). <em>Historia de la psicología</em> (7.ª ed.). Pearson Educación.</li>
          <li>Roncancio-Henao, L., &amp; Gutiérrez, G. (2023). Integración y consolidación disciplinar en la biología y la psicología. Una perspectiva comparada. <em>Interdisciplinaria</em>, 40(2), 7–22. <a href="https://doi.org/10.16888/interd.2023.40.2.1" target="_blank" rel="noopener">https://doi.org/10.16888/interd.2023.40.2.1</a></li>
          <li>Tortosa, F., &amp; Civera, C. (2006). <em>Historia de la psicología</em>. McGraw-Hill.</li>
        </ul>

        <hr style="border:none; border-top:1px solid var(--borde); margin:20px 0;" />

        <h3 style="font-size:1.35rem; margin-bottom:6px;">Créditos de las ilustraciones</h3>
        <p style="font-size:0.92rem; margin-bottom:18px;">
          Todas las ilustraciones vectoriales de portada, ambientación por salas y emblemas de los 20 pensadores fueron diseñadas como <strong>ilustraciones museográficas originales</strong> en formato SVG por el equipo curatorial del Museo Virtual (2026), inspiradas en la iconografía histórica clásica, bajo licencia <em>Creative Commons Atribución–NoComercial 4.0 Internacional (CC BY-NC 4.0)</em>.
        </p>
        ${Object.keys(IMAGENES).length ? `
        <p style="font-size:0.92rem; margin-bottom:8px;">Fotografías y retratos históricos usados en las salas:</p>
        <ul style="font-size:0.85rem; margin-bottom:18px;">
          ${Object.values(IMAGENES).map(i => `<li>${i.credito}</li>`).join('')}
        </ul>` : ''}

        <div class="card-soft" style="background:#f5ede0; text-align:center;">
          <strong>Autores del Museo Virtual:</strong> Ciro David Meza Rodríguez y Daniela Delgado Bertel<br/>
          <strong>Grupo colaborativo:</strong> 402537616_8 · <strong>Curso:</strong> Antecedentes de la Psicología<br/>
          <strong>Universidad Nacional Abierta y a Distancia (UNAD)</strong> · Diciembre de 2026
        </div>
      </div>

      ${renderBottomNav()}
    </section>
  `;
}
