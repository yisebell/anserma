# Anserma Histórica — La Abuela de Caldas (10.000 a.C. – 2026)

Plataforma web histórica, interactiva y pedagógica dedicada a **Anserma, Caldas, Colombia** (*Santa Ana de los Caballeros*, fundada el 15 de agosto de 1539).

> **Nota editorial de homenaje:** Este proyecto nace como un **complemento histórico y digital** en homenaje a las cinco cartillas de la *Cátedra de Historia de Anserma* (2001–2003) del **Lic. Luis Gabriel Montoya Montoya** (con la colaboración de Francisco Andrés Ramírez, asesoría del Dr. José Omar Serna Restrepo y apoyo de la Alcaldía Municipal de Anserma). No busca reemplazar ni opacar la obra original, sino preservarla, enriquecerla y acercarla a nuevas generaciones.

## Contenido del sitio (`sitio-web/`)

- **Portada (`index.html`):** Relieve simbólico interactivo con clima y hora en vivo de Anserma, emblemas oficiales SVG, acceso a los capítulos y descarga directa de las 5 cartillas PDF originales.
- **5 Capítulos Históricos:**
  1. `prehispanica.html` — Nación Umbra, 14 parcialidades, mapa boceto interactivo *«Aquí Vivían…»*, túneles subterráneos y lengua Umbra.
  2. `conquista.html` — Expediciones (1535–1550), Fundación (15 ago 1539), Caciques Ocuzca y Tucarma, Mariscal Jorge Robledo y Doña María de Carvajal.
  3. `colonia.html` — Casa de Fundición, memoria afrodescendiente minera, Resguardo de Tabuya (1627) y el traslado de 1722 a Ansermanuevo.
  4. `siglo-xix.html` — Colonización antioqueña y caucana, Boussingault, Comisión Corográfica, guerras civiles, refundación (1882) y primeros cafetales.
  5. `siglo-xx-xxi.html` — Creación de Caldas (1905), IV Centenario (1939), reconstrucción de Santa Bárbara (1986), UNESCO Paisaje Cultural Cafetero (2011), Capital Nacional de la Seda y Teatro TEAN.
- **Comparador Interactivo Original ↔ Moderna:** Láminas originales extraídas de las 5 cartillas con deslizador interactivo frente a recreaciones modernas.
- **Atlas Interactivo (`atlas.html`):** Mapa satelital real, relieve/altura y simulación de época en Leaflet + Radar de ubicación en Colombia + perfil topográfico + municipios hermanos.
- **Gran Cronología (`cronologia.html`):** 48 hitos con 3 carriles paralelos (**Anserma · Colombia · El Mundo**), miniaturas ampliables, filtro de rango de años y gráfica demográfica de 5 siglos.
- **Símbolos Patrios (`simbolos.html`):** Evolución del Escudo (Valladolid 1545), Bandera (1953) e Himno en formato SVG.
- **Patrimonio Vivo (`patrimonio-vivo.html`):** Documentos primarios comparados, raíces y apellidos, ruta caminable con Google Maps, leyendas y Quiz escolar por grados.
- **Personajes y Archivo (`personajes-y-fuentes.html`):** 20 personajes históricos, diccionario interactivo de 44 términos (también accesible al seleccionar cualquier palabra) y descarga de las 5 cartillas originales.

## Cómo ejecutar localmente

```bash
python server.py
```

Abrirá el sitio en `http://localhost:8765/index.html`.

## Despliegue

Configurado para despliegue estático directo en **Netlify** mediante `netlify.toml` (`publish = "sitio-web"`).
