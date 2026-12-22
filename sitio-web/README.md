# Anserma Histórica — Tratado Digital Ampliado

Plataforma web multipágina (HTML5 + Tailwind CSS + JavaScript + SVG interactivos) creada como **homenaje y complemento histórico** a las cinco cartillas de la *Cátedra de Historia de Anserma* (2001–2003) del **Lic. Luis Gabriel Montoya Montoya** (Universidad de Caldas / Alcaldía Municipal de Anserma).

> **Nota editorial:** Esta obra digital **no pretende reemplazar ni opacar el trabajo original de las cartillas**, sino honrarlo, preservar su espíritu cercano y pedagógico, y enriquecerlo con archivos coloniales españoles (AGI Sevilla, AGN Bogotá), arqueología y lengua Umbra viva, memoria afrodescendiente minera, historia comparada de municipios hermanos y el devenir de Anserma en el siglo XXI.

## Cómo abrir la web

1. **Directamente (sin servidor y 100 % offline):** Haz doble clic sobre `index.html` en esta carpeta. Tailwind CSS está compilado localmente en `assets/css/tailwind.css`, por lo que toda la apariencia, navegación, mapas SVG, líneas del tiempo, gráficos, buscador global (`Ctrl + K`), glosario e imágenes históricas locales funcionan de inmediato sin depender de CDN externos.
2. **Con servidor local (opcional):**
   ```powershell
   cd d:\James\libros\anserma-cartillas\sitio-web
   python -m http.server 8080
   ```
   Luego abre `http://localhost:8080` en tu navegador.

## Mapa del sitio (9 páginas)

- `index.html` — Portada monumental, declaración de homenaje, símbolos municipales SVG y puertas a cada época.
- `prehispanica.html` — Cap. I: Los Ansermas, sal (*Ancer*), corte interactivo SVG de la colina y túneles subterráneos, petroglifos de Tabuyo y lengua Umbra viva.
- `conquista.html` — Cap. II: Choque de culturas (1535–1549), Ocuzca, Robledo, Belalcázar, Doña María de Carvajal y Juicio de Residencia (1550).
- `colonia.html` — Cap. III: Colonia (1550–1810), gráfico demográfico interactivo, tres cronistas, memoria afrodescendiente minera y traslado a Ansermanuevo (1722).
- `siglo-xix.html` — Cap. IV: Siglo XIX (1810–1904), Boussingault, Comisión Corográfica, colonización antioqueña y caucana, guerras civiles, Decreto de 1877, bahareque SVG y *El Tesoro de Ocuzca*.
- `siglo-xx-xxi.html` — Cap. V–VI: Siglos XX y XXI (1905–2026), slider urbano de la Calle Real, IV Centenario, Gardel, memoria crítica de paz, Paisaje Cultural Cafetero UNESCO (2011), teatro TEAN y Capital Nacional de la Seda.
- `atlas.html` — Atlas Histórico Interactivo SVG (5 capas cronológicas con zoom, rutas animadas y perfil topográfico) + Municipios Hermanos.
- `cronologia.html` — Gran Línea del Tiempo filtrable (10.000 a.C.–2026) y gráfico demográfico de cinco siglos.
- `personajes-y-fuentes.html` — Galería de 20 personajes históricos con retratos locales verificados, glosario Umbra-colonial y bibliografía completa.
