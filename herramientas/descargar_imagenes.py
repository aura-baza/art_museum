#!/usr/bin/env python3
"""Descarga retratos y obras de dominio público / licencia libre desde
Wikipedia y Wikimedia Commons, los guarda en img/<sala>/ y genera
js/imagenes.js con la ruta y el crédito (autor + licencia) de cada imagen.

Uso (desde la carpeta art_museum):   python3 herramientas/descargar_imagenes.py
Solo usa la biblioteca estándar de Python. Se puede volver a ejecutar:
las imágenes que ya existen no se descargan otra vez.
"""
import json, os, re, sys, time, html, urllib.parse, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "MuseoVirtualPsicologia/1.0 (proyecto educativo)"}
ANCHO = 640

# clave -> (sala, nombre de archivo, artículo de Wikipedia en inglés)
OBJETIVOS = [
    ("alcmeon",    "sala1", "alcmeon",    "Alcmaeon_of_Croton"),
    ("hipocrates", "sala1", "hipocrates", "Hippocrates"),
    ("galeno",     "sala1", "galeno",     "Galen"),
    ("platon",     "sala1", "platon",     "Plato"),
    ("aristoteles","sala1", "aristoteles","Aristotle"),
    ("agustin",    "sala2", "agustin",    "Augustine_of_Hippo"),
    ("tomas",      "sala2", "tomas",      "Thomas_Aquinas"),
    ("descartes",  "sala3", "descartes",  "René_Descartes"),
    ("locke",      "sala3", "locke",      "John_Locke"),
    ("hume",       "sala3", "hume",       "David_Hume"),
    ("wolff",      "sala4", "wolff",      "Christian_Wolff_(philosopher)"),
    ("kant",       "sala4", "kant",       "Immanuel_Kant"),
    ("herbart",    "sala4", "herbart",    "Johann_Friedrich_Herbart"),
    ("muller",     "sala5", "muller",     "Johannes_Peter_Müller"),
    ("weber",      "sala5", "weber",      "Ernst_Heinrich_Weber"),
    ("fechner",    "sala5", "fechner",    "Gustav_Fechner"),
    ("helmholtz",  "sala5", "helmholtz",  "Hermann_von_Helmholtz"),
    ("darwin",     "sala5", "darwin",     "Charles_Darwin"),
    ("galton",     "sala5", "galton",     "Francis_Galton"),
    ("wundt",      "salida","wundt",      "Wilhelm_Wundt"),
    # Imagen de ambientación de cada sala
    ("sala1",      "sala1", "ambiente",   "The_School_of_Athens"),
    ("sala2",      "sala2", "ambiente",   "Scriptorium"),
    ("sala3",      "sala3", "ambiente",   "Treatise_of_Man"),
    ("sala4",      "sala4", "ambiente",   "Critique_of_Pure_Reason"),
    ("sala5",      "sala5", "ambiente",   "On_the_Origin_of_Species"),
    ("salida",     "salida","ambiente",   "Leipzig_University"),
]

def get_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

def limpiar(txt):
    txt = re.sub(r"<[^>]+>", "", txt or "")
    return html.unescape(re.sub(r"\s+", " ", txt)).strip()

def archivo_principal(articulo):
    """Nombre del archivo de Commons que usa el artículo como imagen principal."""
    q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "pageimages",
                                "piprop": "name", "titles": articulo.replace("_", " "),
                                "redirects": 1})
    data = get_json("https://en.wikipedia.org/w/api.php?" + q)
    for p in data.get("query", {}).get("pages", {}).values():
        if p.get("pageimage"):
            return p["pageimage"]
    return None

def info_archivo(nombre):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo",
                                "iiprop": "url|extmetadata", "iiurlwidth": ANCHO,
                                "titles": "File:" + nombre})
    for api in ("https://commons.wikimedia.org/w/api.php?", "https://en.wikipedia.org/w/api.php?"):
        data = get_json(api + q)
        for p in data.get("query", {}).get("pages", {}).values():
            if p.get("imageinfo"):
                return p["imageinfo"][0]
    return None

def main():
    salida_js = os.path.join(RAIZ, "js", "imagenes.js")
    imagenes = {}
    for clave, sala, nombre, articulo in OBJETIVOS:
        try:
            archivo = archivo_principal(articulo)
            if not archivo:
                print(f"  - {clave}: el artículo no tiene imagen, se mantiene el SVG"); continue
            info = info_archivo(archivo)
            if not info:
                print(f"  - {clave}: no se encontró {archivo}"); continue
            meta = info.get("extmetadata", {})
            licencia = limpiar(meta.get("LicenseShortName", {}).get("value", ""))
            autor = limpiar(meta.get("Artist", {}).get("value", "")) or "Autor desconocido"
            if licencia and not re.search(r"public domain|dominio público|CC0|CC BY|PD", licencia, re.I):
                print(f"  - {clave}: licencia no libre ({licencia}), se omite"); continue
            url = info.get("thumburl") or info["url"]
            ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or ".jpg"
            if ext in (".jpeg", ".tif", ".tiff"): ext = ".jpg"
            ruta_rel = f"img/{sala}/{nombre}{ext}"
            ruta_abs = os.path.join(RAIZ, *ruta_rel.split("/"))
            os.makedirs(os.path.dirname(ruta_abs), exist_ok=True)
            if not os.path.exists(ruta_abs):
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=60) as r, open(ruta_abs, "wb") as f:
                    f.write(r.read())
                time.sleep(0.5)
            titulo = archivo.rsplit(".", 1)[0].replace("_", " ")
            credito = f"{autor}. <em>{html.escape(titulo)}</em>. Wikimedia Commons. {licencia or 'Dominio público'}."
            imagenes[clave] = {"src": ruta_rel, "credito": credito,
                               "fuente": info.get("descriptionurl", "")}
            print(f"  ✓ {clave}: {ruta_rel} ({licencia})")
        except Exception as e:
            print(f"  ! {clave}: error {e}")
    cuerpo = json.dumps(imagenes, ensure_ascii=False, indent=2)
    with open(salida_js, "w", encoding="utf-8", newline="\r\n") as f:
        f.write("// =========================================================================\n"
                "// IMÁGENES DEL MUSEO (fotos y retratos)\n"
                "// Generado por herramientas/descargar_imagenes.py.\n"
                "// Cada pionero usa img/<sala>/<id> y cada sala img/<sala>/ambiente.\n"
                "// Si una imagen no está aquí o no carga, se muestra la ilustración SVG.\n"
                "// =========================================================================\n"
                f"const IMAGENES = {cuerpo};\n")
    print(f"\n{len(imagenes)} imágenes listas. Créditos escritos en js/imagenes.js")

if __name__ == "__main__":
    main()
