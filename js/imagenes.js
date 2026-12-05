// =========================================================================
// IMÁGENES DEL MUSEO (fotos y retratos)
// Cada pionero usa img/<sala>/<id> y cada sala img/<sala>/ambiente.
// Para agregar una imagen: guárdala en su carpeta y añade una entrada aquí.
// Si una imagen no está aquí o no carga, se muestra la ilustración SVG.
// Pendientes: sala2, sala3, sala4, sala5, salida.
// =========================================================================
const IMAGENES = {
  "alcmeon": {
    "src": "img/sala1/alcmeon.jpg",
    "credito": "Alcmeón de Crotona. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "hipocrates": {
    "src": "img/sala1/hipocrates.jpg",
    "credito": "Hipócrates de Cos. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "galeno": {
    "src": "img/sala1/galeno.jpg",
    "credito": "Galeno de Pérgamo. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "platon": {
    "src": "img/sala1/platon.jpg",
    "credito": "Platón. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "aristoteles": {
    "src": "img/sala1/aristoteles.jpg",
    "credito": "Aristóteles de Estagira. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "agustin": {
    "src": "img/sala2/agustin.webp",
    "credito": "San Agustín de Hipona. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "tomas": {
    "src": "img/sala2/tomas.jpg",
    "credito": "Tomás de Aquino. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "descartes": {
    "src": "img/sala3/descartes.jpg",
    "credito": "René Descartes. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "locke": {
    "src": "img/sala3/locke.webp",
    "credito": "John Locke. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "hume": {
    "src": "img/sala3/hume.jpg",
    "credito": "David Hume. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "wolff": {
    "src": "img/sala4/wolff.jpg",
    "credito": "Christian Wolff. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "kant": {
    "src": "img/sala4/kant.jpg",
    "credito": "Immanuel Kant. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "herbart": {
    "src": "img/sala4/herbart.webp",
    "credito": "Johann Friedrich Herbart. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "muller": {
    "src": "img/sala5/muller.jpg",
    "credito": "Johannes Müller. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "weber": {
    "src": "img/sala5/weber.jpg",
    "credito": "Ernst Heinrich Weber. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "fechner": {
    "src": "img/sala5/fechner.jpg",
    "credito": "Gustav Theodor Fechner. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "helmholtz": {
    "src": "img/sala5/helmholtz.jpg",
    "credito": "Hermann von Helmholtz. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "darwin": {
    "src": "img/sala5/darwin.jpg",
    "credito": "Charles Darwin. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "galton": {
    "src": "img/sala5/galton.jpg",
    "credito": "Francis Galton. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "wundt": {
    "src": "img/salida/wundt.jpg",
    "credito": "Wilhelm Maximilian Wundt. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  },
  "sala1": {
    "src": "img/sala1/ambiente.jpg",
    "credito": "El alma. Imagen seleccionada por el equipo curatorial del Museo Virtual (2026)."
  }
};
