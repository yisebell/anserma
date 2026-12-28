/* ==========================================================================
   ANSERMA HISTÓRICA — Navegación fija, Modo Oscuro, Diccionario Flotante,
   Buscador, Lightbox, Selección de Palabras y Enlaces de Ubicaciones
   ========================================================================== */

(function () {
  // Aplicar preferencia de modo oscuro lo antes posible
  const THEME_KEY = 'anserma-theme';
  function applyInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (saved === 'light') {
        document.documentElement.classList.remove('dark');
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      }
    } catch (_) {}
  }
  applyInitialTheme();

  const NAV_ITEMS = [
    { href: 'index.html', label: 'Inicio', short: 'Inicio', tip: 'Portada · Anserma Histórica', id: 'inicio' },
    { href: 'prehispanica.html', label: 'I. Umbra', short: 'Umbra', tip: 'Capítulo I · Anserma Prehispánica y Mundo Umbra', id: 'prehispanica' },
    { href: 'conquista.html', label: 'II. Conquista', short: '1535–1549', tip: 'Capítulo II · Choque de Culturas (1535–1549)', id: 'conquista' },
    { href: 'colonia.html', label: 'III. Colonia', short: '1550–1810', tip: 'Capítulo III · Anserma Colonial y Traslado (1550–1810)', id: 'colonia' },
    { href: 'siglo-xix.html', label: 'IV. s. XIX', short: '1810–1904', tip: 'Capítulo IV · Siglo XIX, Colonos y Café (1810–1904)', id: 'siglo-xix' },
    { href: 'siglo-xx-xxi.html', label: 'V–VI. s. XX–XXI', short: '1905–2026', tip: 'Capítulos V–VI · Siglos XX y XXI (1905–2026)', id: 'siglo-xx-xxi' },
    { href: 'atlas.html', label: 'Atlas', short: 'Mapas', tip: 'Atlas Satelital, Relieve, Radar Colombia y Municipios Hermanos', id: 'atlas' },
    { href: 'cronologia.html', label: 'Cronología', short: 'Timeline', tip: 'Gran Línea del Tiempo (Anserma · Colombia · Mundo)', id: 'cronologia' },
    { href: 'simbolos.html', label: 'Símbolos', short: 'Heráldica', tip: 'Escudo (1545), Bandera (1953) e Himno de Anserma', id: 'simbolos' },
    { href: 'patrimonio-vivo.html', label: 'Patrimonio', short: 'Reto', tip: 'Patrimonio Vivo: Documentos, Apellidos, Ruta y Quiz', id: 'patrimonio' },
    { href: 'personajes-y-fuentes.html', label: 'Archivo', short: 'PDFs', tip: 'Personajes Históricos, Diccionario y 5 Cartillas PDF', id: 'archivo' }
  ];

  // Mapa completo de ciudades, municipios y ubicaciones geográficas -> Wikipedia (ES)
  const LOCATION_WIKI = {
    'Anserma Viejo': 'https://es.wikipedia.org/wiki/Anserma',
    'Anserma la Vieja': 'https://es.wikipedia.org/wiki/Anserma',
    'Ansermanuevo': 'https://es.wikipedia.org/wiki/Ansermanuevo',
    'Anserma Nuevo': 'https://es.wikipedia.org/wiki/Ansermanuevo',
    'Anserma': 'https://es.wikipedia.org/wiki/Anserma',
    'Belén de Umbría': 'https://es.wikipedia.org/wiki/Bel%C3%A9n_de_Umbr%C3%ADa',
    'Quinchía': 'https://es.wikipedia.org/wiki/Quinch%C3%ADa',
    'Riosucio': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
    'Vega de Supía': 'https://es.wikipedia.org/wiki/Sup%C3%ADa',
    'Supía': 'https://es.wikipedia.org/wiki/Sup%C3%ADa',
    'Marmato': 'https://es.wikipedia.org/wiki/Marmato',
    'Guática': 'https://es.wikipedia.org/wiki/Gu%C3%A1tica',
    'Apía': 'https://es.wikipedia.org/wiki/Ap%C3%ADa',
    'Santuario': 'https://es.wikipedia.org/wiki/Santuario_(Risaralda)',
    'Mistrató': 'https://es.wikipedia.org/wiki/Mistrat%C3%B3',
    'La Virginia': 'https://es.wikipedia.org/wiki/La_Virginia',
    'Viterbo': 'https://es.wikipedia.org/wiki/Viterbo_(Caldas)',
    'Belalcázar': 'https://es.wikipedia.org/wiki/Belalc%C3%A1zar_(Caldas)',
    'San José': 'https://es.wikipedia.org/wiki/San_Jos%C3%A9_(Caldas)',
    'Santa Fe de Antioquia': 'https://es.wikipedia.org/wiki/Santa_Fe_de_Antioquia',
    'San Jorge de Cartago': 'https://es.wikipedia.org/wiki/Cartago_(Valle_del_Cauca)',
    'Cartago': 'https://es.wikipedia.org/wiki/Cartago_(Valle_del_Cauca)',
    'Pereira': 'https://es.wikipedia.org/wiki/Pereira',
    'Manizales': 'https://es.wikipedia.org/wiki/Manizales',
    'Popayán': 'https://es.wikipedia.org/wiki/Popay%C3%A1n',
    'Cartagena de Indias': 'https://es.wikipedia.org/wiki/Cartagena_de_Indias',
    'Cartagena': 'https://es.wikipedia.org/wiki/Cartagena_de_Indias',
    'Cali': 'https://es.wikipedia.org/wiki/Cali',
    'Medellín': 'https://es.wikipedia.org/wiki/Medell%C3%ADn',
    'Bogotá': 'https://es.wikipedia.org/wiki/Bogot%C3%A1',
    'Tunja': 'https://es.wikipedia.org/wiki/Tunja',
    'Ibagué': 'https://es.wikipedia.org/wiki/Ibagu%C3%A9',
    'Mariquita': 'https://es.wikipedia.org/wiki/San_Sebasti%C3%A1n_de_Mariquita',
    'Pácora': 'https://es.wikipedia.org/wiki/P%C3%A1cora',
    'Aguadas': 'https://es.wikipedia.org/wiki/Aguadas',
    'Salamina': 'https://es.wikipedia.org/wiki/Salamina_(Caldas)',
    'Sonsón': 'https://es.wikipedia.org/wiki/Sons%C3%B3n',
    'Abejorral': 'https://es.wikipedia.org/wiki/Abejorral',
    'Támesis': 'https://es.wikipedia.org/wiki/T%C3%A1mesis_(Antioquia)',
    'Jardín': 'https://es.wikipedia.org/wiki/Jard%C3%ADn_(Antioquia)',
    'Fredonia': 'https://es.wikipedia.org/wiki/Fredonia_(Antioquia)',
    'Jericó': 'https://es.wikipedia.org/wiki/Jeric%C3%B3_(Antioquia)',
    'Buenaventura': 'https://es.wikipedia.org/wiki/Buenaventura_(Valle_del_Cauca)',
    'Quito': 'https://es.wikipedia.org/wiki/Quito',
    'Sevilla': 'https://es.wikipedia.org/wiki/Sevilla',
    'Valladolid': 'https://es.wikipedia.org/wiki/Valladolid',
    'Úbeda': 'https://es.wikipedia.org/wiki/%C3%9Abeda',
    'Cerro Tatamá': 'https://es.wikipedia.org/wiki/Parque_nacional_natural_Tatam%C3%A1',
    'Cerro Ingrumá': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
    'Cerro Batero': 'https://es.wikipedia.org/wiki/Quinch%C3%ADa',
    'río Risaralda': 'https://es.wikipedia.org/wiki/R%C3%ADo_Risaralda',
    'Río Risaralda': 'https://es.wikipedia.org/wiki/R%C3%ADo_Risaralda',
    'río Cauca': 'https://es.wikipedia.org/wiki/R%C3%ADo_Cauca',
    'Río Cauca': 'https://es.wikipedia.org/wiki/R%C3%ADo_Cauca',
    'Valle del Risaralda': 'https://es.wikipedia.org/wiki/R%C3%ADo_Risaralda',
    'Valle del Cauca': 'https://es.wikipedia.org/wiki/Valle_del_Cauca',
    'Departamento de Caldas': 'https://es.wikipedia.org/wiki/Caldas',
    'Chocó': 'https://es.wikipedia.org/wiki/Choc%C3%B3',
    'Antioquia': 'https://es.wikipedia.org/wiki/Antioquia',
    'Cordillera Occidental': 'https://es.wikipedia.org/wiki/Cordillera_Occidental_(Colombia)',
    'Cordillera Central': 'https://es.wikipedia.org/wiki/Cordillera_Central_(Colombia)'
  };

  window.ANSERMA_LOCATION_WIKI = LOCATION_WIKI;

  function getActiveId() {
    const bodyPage = document.body.getAttribute('data-page');
    if (bodyPage) return bodyPage;
    const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const match = NAV_ITEMS.find((i) => i.href === file);
    return match ? match.id : 'inicio';
  }

  function renderFlagMiniSVG() {
    return `
      <svg viewBox="0 0 60 40" class="w-8 h-5 rounded-sm shadow-sm border border-tinta-200/70 shrink-0" aria-label="Bandera de Anserma">
        <rect x="0" y="0" width="60" height="20" fill="#FFFFFF"/>
        <rect x="0" y="20" width="12" height="20" fill="#ECC95C"/>
        <rect x="12" y="20" width="12" height="20" fill="#C53B2B"/>
        <rect x="24" y="20" width="12" height="20" fill="#ECC95C"/>
        <rect x="36" y="20" width="12" height="20" fill="#C53B2B"/>
        <rect x="48" y="20" width="12" height="20" fill="#ECC95C"/>
      </svg>
    `;
  }

  function updateThemeButtonIcon() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const isDark = document.documentElement.classList.contains('dark');
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.innerHTML = isDark
      ? `<svg class="w-4 h-4 text-oro-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`
      : `<svg class="w-4 h-4 text-tinta-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>`;
  }

  function injectHeader() {
    const slot = document.getElementById('site-header');
    if (!slot) return;
    const activeId = getActiveId();

    const linksDesktop = NAV_ITEMS.map((item) => {
      const isActive = item.id === activeId;
      return `<a href="${item.href}" title="${item.tip}" class="px-2 py-1 rounded-lg text-[11.5px] font-semibold transition-all whitespace-nowrap ${
        isActive
          ? 'bg-cafetal-700 text-pergamino-50 shadow-sm'
          : 'text-tinta-700 hover:bg-pergamino-200/80 hover:text-cafetal-800'
      }">${item.label}</a>`;
    }).join('');

    const linksMobile = NAV_ITEMS.map((item) => {
      const isActive = item.id === activeId;
      return `<a href="${item.href}" title="${item.tip}" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
        isActive
          ? 'bg-cafetal-700 text-pergamino-50'
          : 'text-tinta-800 hover:bg-pergamino-200'
      }"><span>${item.label}</span><span class="text-xs opacity-75 font-mono">${item.short}</span></a>`;
    }).join('');

    slot.innerHTML = `
      <div id="reading-progress"></div>
      <header id="main-fixed-header" class="fixed top-0 left-0 right-0 z-40 bg-pergamino-50/95 backdrop-blur-md border-b border-pergamino-300/80 shadow-sm">
        <div class="borde-umbra"></div>
        <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2">
          <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
            <a href="index.html" class="flex items-center gap-2.5 group shrink-0" title="Ir a la portada de Anserma Histórica">
              ${renderFlagMiniSVG()}
              <div class="leading-tight">
                <div class="font-serif font-bold text-sm sm:text-base text-tinta-900 group-hover:text-cafetal-700 transition-colors whitespace-nowrap">
                  Anserma Histórica
                </div>
                <div class="text-[10.5px] font-medium text-tinta-500 tracking-wide whitespace-nowrap">
                  La Abuela de Caldas · 1539–2026
                </div>
              </div>
            </a>

            <nav class="hidden lg:flex flex-wrap items-center justify-center gap-1" aria-label="Navegación principal">
              ${linksDesktop}
            </nav>

            <div class="flex items-center gap-1.5 shrink-0">
              ${window.ANSERMA_I18N ? window.ANSERMA_I18N.renderLanguageSwitcherHTML() : ''}

              <button type="button" data-open-suggestions
                class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-pergamino-200/80 hover:bg-oro-100 text-tinta-800 border border-pergamino-300 transition-colors"
                aria-label="Enviar sugerencia" title="Enviar sugerencia o aporte histórico">
                <svg class="w-4 h-4 text-oro-700 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/>
                </svg>
              </button>

              <button id="theme-toggle-btn" type="button"
                class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-pergamino-200/80 hover:bg-oro-100 text-tinta-800 border border-pergamino-300 transition-colors"
                aria-label="Cambiar tema" title="Cambiar entre modo claro y modo oscuro">
              </button>

              <button id="open-search-btn" type="button"
                class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-pergamino-200/80 hover:bg-oro-100 text-tinta-800 border border-pergamino-300 transition-colors"
                aria-label="Buscar" title="Buscar personajes, fechas, lugares o palabras Umbra (Ctrl+K)">
                <svg class="w-4 h-4 text-cafetal-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-3.5-3.5"/>
                </svg>
              </button>

              <button id="mobile-menu-btn" type="button" aria-label="Abrir menú" title="Abrir menú de navegación"
                class="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-xl text-tinta-800 bg-pergamino-200/80 hover:bg-pergamino-300/60 border border-pergamino-300">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div id="mobile-menu" class="hidden lg:hidden border-t border-pergamino-300 bg-pergamino-50 px-4 py-4 shadow-lg max-h-[80vh] overflow-y-auto">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${linksMobile}
          </div>
        </div>
      </header>
    `;

    const hdrEl = document.getElementById('main-fixed-header');
    function syncHeaderOffset() {
      if (hdrEl) {
        document.body.style.paddingTop = hdrEl.offsetHeight + 'px';
      }
    }
    syncHeaderOffset();
    window.addEventListener('resize', syncHeaderOffset);
    if ('ResizeObserver' in window && hdrEl) {
      new ResizeObserver(syncHeaderOffset).observe(hdrEl);
    }

    updateThemeButtonIcon();
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch (_) {}
        updateThemeButtonIcon();
      });
    }

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    }
  }

  function injectFooter() {
    const slot = document.getElementById('site-footer');
    if (!slot) return;

    slot.innerHTML = `
      <footer class="mt-20 bg-tinta-900 text-pergamino-200 border-t-4 border-oro-500">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div class="lg:col-span-5 space-y-4">
              <div class="flex items-center gap-3">
                ${renderFlagMiniSVG()}
                <div>
                  <h3 class="font-serif text-xl font-bold text-pergamino-50">Anserma Histórica · Tratado Digital Ampliado</h3>
                  <p class="text-xs text-oro-300 font-mono">Santa Ana de los Caballeros · Tierra de Sal (Ancer)</p>
                </div>
              </div>
              <div class="p-4 rounded-2xl bg-tinta-800/90 border border-oro-700/40 text-xs leading-relaxed text-pergamino-200">
                <p class="font-semibold text-oro-300 mb-1.5 uppercase tracking-wider text-[11px]">Nota Editorial de Homenaje y Complemento</p>
                <p>
                  Esta plataforma digital nace como un <strong>complemento histórico y pedagógico</strong> en homenaje a las cinco cartillas de <em>Historia de Anserma</em> (2001–2003) del <strong>Lic. Luis Gabriel Montoya Montoya</strong> (con la colaboración de Francisco Andrés Ramírez, asesoría del Dr. José Omar Serna Restrepo y patrocinio de la Alcaldía Municipal de Anserma). <strong>No pretende reemplazar ni opacar la obra original</strong>, sino honrarla, enriquecerla con nuevas miradas —crónicas y archivos españoles, arqueología y lingüística Umbra, memoria afrodescendiente e historia comparada de municipios hermanos— y acercarla a nuevas generaciones.
                </p>
              </div>
            </div>

            <div class="lg:col-span-3 space-y-2.5">
              <h4 class="font-serif font-semibold text-oro-300 text-sm uppercase tracking-wider">Capítulos Históricos</h4>
              <ul class="space-y-1.5 text-sm">
                <li><a href="prehispanica.html" class="hover:text-oro-300 transition-colors">I. Anserma Prehispánica y Mundo Umbra</a></li>
                <li><a href="conquista.html" class="hover:text-oro-300 transition-colors">II. Choque de Culturas (1535–1549)</a></li>
                <li><a href="colonia.html" class="hover:text-oro-300 transition-colors">III. Anserma Colonial y Traslado (1550–1810)</a></li>
                <li><a href="siglo-xix.html" class="hover:text-oro-300 transition-colors">IV. Siglo XIX, Colonos y Café (1810–1904)</a></li>
                <li><a href="siglo-xx-xxi.html" class="hover:text-oro-300 transition-colors">V–VI. Siglos XX y XXI (1905–2026)</a></li>
              </ul>
            </div>

            <div class="lg:col-span-4 space-y-2.5">
              <h4 class="font-serif font-semibold text-oro-300 text-sm uppercase tracking-wider">Herramientas Interactivas</h4>
              <ul class="space-y-1.5 text-sm">
                <li><a href="atlas.html" class="hover:text-oro-300 transition-colors">Atlas Satelital, Relieve y Municipios Hermanos</a></li>
                <li><a href="cronologia.html" class="hover:text-oro-300 transition-colors">Gran Línea del Tiempo (Anserma · Colombia · Mundo)</a></li>
                <li><a href="patrimonio-vivo.html" class="hover:text-oro-300 transition-colors">Patrimonio Vivo: Documentos, Apellidos, Ruta y Quiz</a></li>
                <li><a href="simbolos.html" class="hover:text-oro-300 transition-colors">Símbolos Patrios: Escudo (1545), Bandera (1953) e Himno</a></li>
                <li><a href="personajes-y-fuentes.html" class="hover:text-oro-300 transition-colors">Galería de Personajes, Diccionario y Cartillas PDF</a></li>
                <li class="pt-1">
                  <button type="button" data-open-suggestions class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-oro-500 hover:bg-oro-400 text-tinta-900 text-xs font-bold transition-colors">
                    <span>✉ Enviar sugerencia o aporte histórico</span>
                  </button>
                </li>
              </ul>
              <p class="pt-3 text-xs text-tinta-300">
                <a href="https://es.wikipedia.org/wiki/Anserma" target="_blank" rel="noopener" class="underline hover:text-oro-300">Anserma, Caldas, Colombia</a> · 1.790 m s. n. m. · Patrimonio Mundial UNESCO — Paisaje Cultural Cafetero (2011).
              </p>
            </div>
          </div>

          <div class="mt-8 p-5 rounded-2xl bg-tinta-800/75 border border-oro-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-0.5 text-xs">
              <div class="font-mono text-[10.5px] uppercase tracking-wider text-oro-300 font-bold">Desarrollado por</div>
              <div class="font-serif text-base font-bold text-pergamino-50">Leandro James Hidalgo Arias.</div>
              <div class="text-pergamino-200">Ingeniero de Sistemas y Computación.</div>
              <div class="text-tinta-300">Universidad Tecnológica de Pereira · 2026</div>
            </div>
            <button type="button" data-open-suggestions class="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cafetal-700 hover:bg-cafetal-600 text-pergamino-50 text-xs font-semibold border border-cafetal-500/40 transition-colors">
              <span>✉ Buzón de sugerencias</span>
            </button>
          </div>

          <div class="mt-8 pt-6 border-t border-tinta-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-tinta-300">
            <p>Basado en la Cátedra de Historia de Anserma (Lic. Luis Gabriel Montoya, 2001–2003) + Archivo Complementario.</p>
            <p class="font-mono text-oro-300/90">15 de agosto de 1539 — 487 años de historia viva</p>
          </div>
        </div>
      </footer>
    `;
  }

  function injectSearchAndLightbox() {
    const modalHTML = `
      <!-- Modal de búsqueda global -->
      <div id="global-search-modal" class="hidden fixed inset-0 z-50 lightbox-backdrop flex items-start justify-center pt-20 sm:pt-24 px-4">
        <div class="w-full max-w-2xl bg-pergamino-50 rounded-3xl shadow-2xl border border-pergamino-300 overflow-hidden">
          <div class="p-4 border-b border-pergamino-200 flex items-center gap-3">
            <svg class="w-5 h-5 text-cafetal-700 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-3.5-3.5"/>
            </svg>
            <input id="global-search-input" type="text" placeholder="Busca fechas, personajes (Ocuzca, Robledo, Boussingault), lugares (Tabuyo, Quiebralomo) o palabras Umbra..."
              class="w-full bg-transparent text-sm sm:text-base text-tinta-900 placeholder-tinta-400 focus:outline-none">
            <button id="close-search-btn" class="px-2.5 py-1 text-xs font-mono rounded-lg bg-pergamino-200 hover:bg-pergamino-300 text-tinta-700">ESC</button>
          </div>
          <div id="global-search-results" class="max-h-[60vh] overflow-y-auto p-4 space-y-2 text-sm">
            <p class="text-xs text-tinta-500 px-2">Sugerencias: <button class="search-chip underline text-cafetal-700 mr-2">Ocuzca</button><button class="search-chip underline text-cafetal-700 mr-2">Ansermanuevo</button><button class="search-chip underline text-cafetal-700 mr-2">Umbra</button><button class="search-chip underline text-cafetal-700 mr-2">Quiebralomo</button><button class="search-chip underline text-cafetal-700 mr-2">1722</button><button class="search-chip underline text-cafetal-700">Seda</button></p>
          </div>
        </div>
      </div>

      <!-- Lightbox para imágenes históricas -->
      <div id="image-lightbox" class="hidden fixed inset-0 z-50 lightbox-backdrop flex items-center justify-center p-4">
        <div class="relative max-w-4xl w-full bg-tinta-900 rounded-3xl overflow-hidden shadow-2xl border border-oro-500/40">
          <button id="close-lightbox-btn" class="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-tinta-900/80 hover:bg-arcilla-600 text-pergamino-50 flex items-center justify-center text-xl font-bold transition-colors">&times;</button>
          <div class="bg-black/40 flex items-center justify-center max-h-[72vh] overflow-hidden">
            <img id="lightbox-img" src="" alt="" class="max-h-[72vh] w-auto object-contain">
          </div>
          <div class="p-4 sm:p-5 text-pergamino-100">
            <div id="lightbox-title" class="font-serif font-bold text-lg text-oro-300"></div>
            <div id="lightbox-caption" class="text-xs sm:text-sm text-pergamino-200/90 mt-1"></div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Search wiring
    const modal = document.getElementById('global-search-modal');
    const openBtn = document.getElementById('open-search-btn');
    const closeBtn = document.getElementById('close-search-btn');
    const input = document.getElementById('global-search-input');
    const resultsBox = document.getElementById('global-search-results');

    function openSearch() {
      modal.classList.remove('hidden');
      setTimeout(() => input.focus(), 40);
    }
    function closeSearch() {
      modal.classList.add('hidden');
    }

    if (openBtn) openBtn.addEventListener('click', openSearch);
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeSearch(); });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
      if (e.key === 'Escape') {
        closeSearch();
        const lb = document.getElementById('image-lightbox');
        if (lb) lb.classList.add('hidden');
        const dm = document.getElementById('floating-dict-modal');
        if (dm) dm.classList.add('hidden');
        const om = document.getElementById('mobile-outline-sheet');
        if (om) om.classList.add('hidden');
      }
    });

    function runSearch(q) {
      const term = (q || '').trim().toLowerCase();
      if (!term) {
        resultsBox.innerHTML = `<p class="text-xs text-tinta-500 px-2">Escribe una palabra clave, año o personaje para buscar en toda la enciclopedia histórica de Anserma.</p>`;
        return;
      }
      const data = window.ANSERMA_DATA;
      if (!data) return;

      const hits = [];
      (data.timeline || []).forEach((ev) => {
        const hay = `${ev.year} ${ev.title} ${ev.summary} ${ev.category} ${ev.sourceType}`.toLowerCase();
        if (hay.includes(term)) {
          hits.push({ type: 'Hito ' + ev.year, title: ev.title, desc: ev.summary, href: ev.page || 'cronologia.html' });
        }
      });
      (data.characters || []).forEach((c) => {
        const hay = `${c.name} ${c.role} ${c.era} ${c.bio}`.toLowerCase();
        if (hay.includes(term)) {
          hits.push({ type: 'Personaje', title: c.name, desc: c.role + ' — ' + c.bio.slice(0, 130) + '…', href: 'personajes-y-fuentes.html' });
        }
      });
      (data.neighbors || []).forEach((n) => {
        const hay = `${n.name} ${n.dept} ${n.connection} ${n.detail}`.toLowerCase();
        if (hay.includes(term)) {
          hits.push({ type: 'Municipio Hermano', title: n.name + ' (' + n.dept + ')', desc: n.connection, href: 'atlas.html#municipios-hermanos' });
        }
      });
      (data.glossary || []).forEach((g) => {
        const hay = `${g.term} ${(g.aliases || []).join(' ')} ${g.origin} ${g.meaning}`.toLowerCase();
        if (hay.includes(term)) {
          hits.push({ type: 'Diccionario · ' + g.origin, title: g.term, desc: g.meaning, href: 'personajes-y-fuentes.html#glosario' });
        }
      });

      if (!hits.length) {
        resultsBox.innerHTML = `<div class="p-6 text-center text-tinta-500 text-sm">No se encontraron resultados para "<strong>${term}</strong>". Prueba con <em>Ocuzca, Robledo, Tabuyo, 1722, Boussingault, Quiebralomo, Seda</em>.</div>`;
        return;
      }

      resultsBox.innerHTML = hits.slice(0, 14).map((h) => `
        <a href="${h.href}" class="block p-3 rounded-2xl bg-pergamino-100/80 hover:bg-oro-50 border border-pergamino-200 hover:border-oro-300 transition-colors">
          <div class="flex items-center justify-between gap-2">
            <span class="font-serif font-bold text-tinta-900">${h.title}</span>
            <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cafetal-100 text-cafetal-800">${h.type}</span>
          </div>
          <p class="text-xs text-tinta-600 mt-1 line-clamp-2">${h.desc}</p>
        </a>
      `).join('');
    }

    input.addEventListener('input', (e) => runSearch(e.target.value));
    resultsBox.addEventListener('click', (e) => {
      if (e.target.classList.contains('search-chip')) {
        input.value = e.target.textContent;
        runSearch(input.value);
      }
    });

    // Lightbox wiring
    const lb = document.getElementById('image-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCap = document.getElementById('lightbox-caption');
    const lbClose = document.getElementById('close-lightbox-btn');

    if (lbClose) lbClose.addEventListener('click', () => lb.classList.add('hidden'));
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.add('hidden'); });

    window.openLightbox = function (src, title, caption) {
      if (!lb || !lbImg) return;
      lbImg.src = src;
      lbImg.alt = title || 'Registro histórico';
      if (lbTitle) lbTitle.textContent = title || 'Registro histórico';
      if (lbCap) lbCap.textContent = caption || '';
      lb.classList.remove('hidden');
    };

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox]');
      if (!trigger) return;
      const img = trigger.tagName === 'IMG' ? trigger : trigger.querySelector('img');
      if (!img) return;
      window.openLightbox(
        img.src,
        trigger.getAttribute('data-title') || img.alt || 'Registro histórico',
        trigger.getAttribute('data-caption') || ''
      );
    });
  }

  // Botón flotante del Diccionario de la Época (esquina inferior derecha; en móvil icono con transparencia)
  function injectFloatingDictionary() {
    const html = `
      <button id="floating-dict-btn" type="button" aria-label="Abrir Diccionario de la Época" title="Diccionario Histórico de la Época (44 términos)"
        class="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-cafetal-700/70 sm:bg-cafetal-700/95 hover:bg-cafetal-800 text-pergamino-50 border border-oro-300/60 shadow-xl backdrop-blur-md transition-all">
        <svg class="w-5 h-5 text-oro-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
        </svg>
        <span class="hidden sm:inline text-xs font-bold tracking-wide">Diccionario</span>
      </button>

      <!-- Modal / Drawer del Diccionario de la Época -->
      <div id="floating-dict-modal" class="hidden fixed inset-0 z-50 lightbox-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4">
        <div class="w-full sm:max-w-3xl max-h-[86vh] bg-pergamino-50 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-oro-400/60 flex flex-col overflow-hidden">
          <div class="p-4 sm:p-5 border-b border-pergamino-300 flex items-center justify-between gap-3">
            <div>
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cafetal-700">Diccionario Histórico de la Época · 44 términos</span>
              <h3 class="font-serif text-lg sm:text-xl font-bold text-tinta-900">Vocabulario Umbra, Colonial, Minero y Republicano</h3>
            </div>
            <button id="close-floating-dict" type="button" class="w-9 h-9 rounded-xl bg-pergamino-200 hover:bg-pergamino-300 text-tinta-800 font-bold text-lg flex items-center justify-center shrink-0" aria-label="Cerrar diccionario">&times;</button>
          </div>
          <div class="p-4 border-b border-pergamino-200 space-y-2.5">
            <input id="floating-dict-search" type="text" placeholder="Buscar término (ej. Ancer, Encomienda, Oidor, Tamemes, Rollo, Legua)..."
              class="w-full px-4 py-2 rounded-xl text-sm bg-pergamino-100 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600">
            <p class="text-[11px] text-tinta-500">💡 También puedes seleccionar cualquier palabra directamente en el texto de cualquier página para ver su significado al instante.</p>
          </div>
          <div id="floating-dict-list" class="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1"></div>
          <div class="px-4 py-3 border-t border-pergamino-200 flex items-center justify-between text-xs bg-pergamino-100/70">
            <span id="floating-dict-count" class="font-mono text-tinta-600"></span>
            <a href="personajes-y-fuentes.html#glosario" class="font-semibold text-cafetal-700 hover:underline">Ver página completa de Archivo &rarr;</a>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    const openBtn = document.getElementById('floating-dict-btn');
    const modal = document.getElementById('floating-dict-modal');
    const closeBtn = document.getElementById('close-floating-dict');
    const input = document.getElementById('floating-dict-search');
    const list = document.getElementById('floating-dict-list');
    const countEl = document.getElementById('floating-dict-count');

    function renderList(q) {
      const data = window.ANSERMA_DATA;
      if (!data || !data.glossary) return;
      const term = (q || '').trim().toLowerCase();
      const items = data.glossary.filter((g) => !term || `${g.term} ${(g.aliases || []).join(' ')} ${g.origin} ${g.era || ''} ${g.meaning}`.toLowerCase().includes(term));
      countEl.textContent = `${items.length} de ${data.glossary.length} términos`;
      list.innerHTML = items.map((g) => `
        <div class="p-3.5 rounded-2xl bg-pergamino-100/90 border border-pergamino-300">
          <div class="flex items-center justify-between gap-1">
            <span class="font-mono text-[10px] font-bold uppercase text-cafetal-700">${g.origin}</span>
            <span class="font-mono text-[9.5px] text-tinta-500">${g.era || ''}</span>
          </div>
          <div class="font-serif font-bold text-base text-tinta-900 mt-0.5">${g.term}</div>
          <p class="text-xs text-tinta-700 leading-relaxed mt-1">${g.meaning}</p>
        </div>
      `).join('') || `<div class="col-span-full text-center py-8 text-sm text-tinta-500">No se encontraron términos para «${q}».</div>`;
    }

    openBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      renderList(input.value);
      setTimeout(() => input.focus(), 40);
    });
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    input.addEventListener('input', (e) => renderList(e.target.value));
  }

  // Enlazador automático de ciudades y ubicaciones geográficas a Wikipedia (ES)
  function initLocationLinks() {
    const main = document.querySelector('main');
    if (!main) return;

    const names = Object.keys(LOCATION_WIKI).sort((a, b) => b.length - a.length);
    const escaped = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped.join('|')})(?![\\p{L}\\p{N}])`, 'gu');

    const skipSelector = 'a, button, svg, script, style, input, textarea, select, h1, h2, code, pre, .leaflet-container, #anserma-leaflet-map';

    function linkifyContainer(root) {
      const blocks = root.querySelectorAll('p, li, figcaption, blockquote');
      blocks.forEach((block) => {
        if (block.closest(skipSelector)) return;
        const linkedInBlock = new Set();

        const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
          if (!node.nodeValue || !node.nodeValue.trim()) continue;
          if (node.parentElement && node.parentElement.closest(skipSelector)) continue;
          textNodes.push(node);
        }

        textNodes.forEach((tn) => {
          const text = tn.nodeValue;
          regex.lastIndex = 0;
          if (!regex.test(text)) return;
          regex.lastIndex = 0;

          const frag = document.createDocumentFragment();
          let lastIdx = 0;
          let changed = false;
          let m;

          while ((m = regex.exec(text)) !== null) {
            const matched = m[1];
            const url = LOCATION_WIKI[matched];
            if (!url || linkedInBlock.has(url)) continue;

            if (m.index > lastIdx) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
            }
            const a = document.createElement('a');
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'wiki-loc-link';
            a.title = `Ver información actual de ${matched} en Wikipedia`;
            a.textContent = matched;
            frag.appendChild(a);

            linkedInBlock.add(url);
            lastIdx = m.index + matched.length;
            changed = true;
          }

          if (changed) {
            if (lastIdx < text.length) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            }
            tn.parentNode.replaceChild(frag, tn);
          }
        });
      });
    }

    // Ejecutar después de que los scripts locales hayan inyectado tarjetas
    setTimeout(() => linkifyContainer(main), 120);
  }

  function initScrollAndReveal() {
    const bar = document.getElementById('reading-progress');
    window.addEventListener('scroll', () => {
      if (!bar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
    }, { passive: true });

    const els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // Tabs reutilizables
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((group) => {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-tab-target');
          buttons.forEach((b) => b.classList.toggle('active', b === btn));
          panels.forEach((p) => {
            p.classList.toggle('hidden', p.getAttribute('data-tab-panel') !== target);
          });
        });
      });
    });
  }

  // Diccionario de la Época: sugerir significado al seleccionar cualquier palabra
  function initSelectionDictionary() {
    const pop = document.createElement('div');
    pop.id = 'dict-selection-popover';
    pop.className = 'hidden fixed z-50 max-w-sm w-[calc(100vw-2rem)] sm:w-80 rounded-2xl bg-pergamino-50 border-2 border-oro-400 shadow-2xl p-4 text-left';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Diccionario de la época');
    document.body.appendChild(pop);

    function norm(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[«»"'.,;:!?()—–-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function findGlossaryMatches(rawSelection) {
      const data = window.ANSERMA_DATA;
      if (!data || !data.glossary) return { exact: null, related: [] };
      const q = norm(rawSelection);
      if (!q || q.length < 3 || q.length > 42 || q.split(' ').length > 4) {
        return { exact: null, related: [] };
      }
      const singular = q.endsWith('es') && q.length > 5 ? q.slice(0, -2) : (q.endsWith('s') && q.length > 4 ? q.slice(0, -1) : q);

      let exact = null;
      const related = [];

      for (const g of data.glossary) {
        const terms = [norm(g.term), ...(g.aliases || []).map(norm)];
        const isExact = terms.some((t) => t === q || t === singular || t.split('/').some((part) => part.trim() === q || part.trim() === singular));
        if (isExact) {
          exact = g;
          break;
        }
        const hay = norm(`${g.term} ${(g.aliases || []).join(' ')} ${g.meaning}`);
        if (terms.some((t) => t.includes(q) || (q.includes(t) && t.length >= 4)) || (q.length >= 5 && hay.includes(q))) {
          related.push(g);
        }
      }
      return { exact, related: related.slice(0, 2) };
    }

    function hidePopover() {
      pop.classList.add('hidden');
    }

    function positionPopover(rect) {
      const popW = Math.min(320, window.innerWidth - 24);
      let left = rect.left + rect.width / 2 - popW / 2;
      left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
      let top = rect.bottom + 10;
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
      pop.classList.remove('hidden');

      const pRect = pop.getBoundingClientRect();
      if (pRect.bottom > window.innerHeight - 12 && rect.top - pRect.height - 10 > 76) {
        pop.style.top = (rect.top - pRect.height - 10) + 'px';
      }
    }

    function handleSelection() {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        hidePopover();
        return;
      }
      const anchorEl = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
      if (anchorEl && (anchorEl.closest('#dict-selection-popover') || anchorEl.closest('input, textarea, select, button'))) {
        return;
      }
      const text = sel.toString().trim();
      if (!text || text.length < 3 || text.length > 42 || text.split(/\s+/).length > 4) {
        hidePopover();
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) return;

      const { exact, related } = findGlossaryMatches(text);
      if (exact) {
        pop.innerHTML = `
          <div class="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <span class="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-oro-100 text-oro-900 border border-oro-300">Diccionario · ${exact.origin}</span>
              <h4 class="font-serif font-bold text-base text-tinta-900 mt-1">${exact.term}</h4>
            </div>
            <button type="button" id="close-dict-pop" class="w-6 h-6 rounded-lg bg-pergamino-200 hover:bg-pergamino-300 text-tinta-700 text-xs font-bold shrink-0" aria-label="Cerrar">&times;</button>
          </div>
          <p class="text-xs text-tinta-700 leading-relaxed">${exact.meaning}</p>
          <div class="mt-3 pt-2 border-t border-pergamino-200 flex items-center justify-between text-[11px]">
            <span class="font-mono text-cafetal-700">${exact.era || 'Histórico'}</span>
            <a href="personajes-y-fuentes.html#glosario" class="font-semibold text-cafetal-700 hover:underline">Abrir Diccionario completo &rarr;</a>
          </div>
        `;
        positionPopover(rect);
      } else if (related.length) {
        pop.innerHTML = `
          <div class="flex items-start justify-between gap-2 mb-1.5">
            <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cafetal-800">Sugerencia del Diccionario de la Época</span>
            <button type="button" id="close-dict-pop" class="w-6 h-6 rounded-lg bg-pergamino-200 hover:bg-pergamino-300 text-tinta-700 text-xs font-bold shrink-0" aria-label="Cerrar">&times;</button>
          </div>
          <div class="space-y-2">
            ${related.map((r) => `
              <div class="p-2.5 rounded-xl bg-pergamino-100 border border-pergamino-300">
                <div class="font-serif font-bold text-xs text-tinta-900">${r.term} <span class="font-mono font-normal text-[10px] text-tinta-500">· ${r.origin}</span></div>
                <p class="text-[11px] text-tinta-700 mt-0.5 leading-snug">${r.meaning}</p>
              </div>
            `).join('')}
          </div>
          <div class="mt-2.5 pt-2 border-t border-pergamino-200 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="flex items-center gap-2">
              <button type="button" id="dict-search-selected" class="font-semibold text-arcilla-700 hover:underline">Buscar aquí</button>
              <a href="https://www.google.com/search?q=${encodeURIComponent(text + ' significado')}" target="_blank" rel="noopener noreferrer" class="font-semibold text-oro-800 hover:underline">Google &#8599;</a>
            </div>
            <a href="personajes-y-fuentes.html#glosario" class="font-semibold text-cafetal-700 hover:underline">Diccionario &rarr;</a>
          </div>
        `;
        positionPopover(rect);
      } else {
        const googleUrl = 'https://www.google.com/search?q=' + encodeURIComponent(text + ' significado');
        pop.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs text-tinta-700">
              <span class="font-semibold text-tinta-900">«${text.slice(0, 24)}»</span> no figura en el diccionario histórico.
            </div>
            <button type="button" id="close-dict-pop" class="w-6 h-6 rounded-lg bg-pergamino-200 hover:bg-pergamino-300 text-tinta-700 text-xs font-bold shrink-0" aria-label="Cerrar">&times;</button>
          </div>
          <div class="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
            <a href="${googleUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-oro-500 hover:bg-oro-600 text-tinta-900 font-bold transition-colors">Buscar en Google &#8599;</a>
            <button type="button" id="dict-search-selected" class="px-2.5 py-1.5 rounded-lg bg-cafetal-700 hover:bg-cafetal-800 text-pergamino-50 font-semibold transition-colors">Buscar aquí</button>
            <a href="personajes-y-fuentes.html#glosario" class="ml-auto font-semibold text-cafetal-700 hover:underline">Diccionario</a>
          </div>
        `;
        positionPopover(rect);
      }

      const closeP = document.getElementById('close-dict-pop');
      if (closeP) {
        closeP.addEventListener('click', (e) => {
          e.stopPropagation();
          hidePopover();
          try { window.getSelection().removeAllRanges(); } catch (_) {}
        });
      }
      const searchSel = document.getElementById('dict-search-selected');
      if (searchSel) {
        searchSel.addEventListener('click', (e) => {
          e.stopPropagation();
          hidePopover();
          try { window.getSelection().removeAllRanges(); } catch (_) {}
          const btn = document.getElementById('open-search-btn');
          const inp = document.getElementById('global-search-input');
          if (btn) btn.click();
          if (inp) {
            setTimeout(() => {
              inp.value = text;
              inp.dispatchEvent(new Event('input', { bubbles: true }));
            }, 60);
          }
        });
      }
    }

    document.addEventListener('mouseup', (e) => {
      if (e.target && e.target.closest('#dict-selection-popover')) return;
      setTimeout(handleSelection, 15);
    });
    document.addEventListener('keyup', (e) => {
      if (e.key === 'Escape') hidePopover();
    });
    document.addEventListener('mousedown', (e) => {
      if (!e.target.closest('#dict-selection-popover')) hidePopover();
    });
  }

  // Índice flotante automático a la izquierda (escritorio) + Bottom Sheet translúcido (móvil)
  function initSectionOutline() {
    const main = document.querySelector('main');
    if (!main) return;

    const sections = Array.from(main.querySelectorAll('section'));
    const items = [];
    sections.forEach((sec, idx) => {
      const heading = sec.querySelector('h2, h1');
      if (!heading) return;
      let label = heading.textContent.replace(/\s+/g, ' ').trim();
      if (!label) return;
      if (label.length > 42) label = label.slice(0, 40).trim() + '…';
      if (!sec.id) sec.id = `sec-hito-${idx + 1}`;
      sec.style.scrollMarginTop = '86px';
      items.push({ id: sec.id, label, el: sec });
    });

    if (items.length < 2) return;

    const desktopLinks = items.map((it, i) => `
      <a href="#${it.id}" data-outline-id="${it.id}" class="outline-link block px-2.5 py-1.5 rounded-lg text-[11px] leading-snug text-tinta-700 hover:bg-oro-100 hover:text-tinta-900 transition-colors border-l-2 border-transparent">
        <span class="font-mono text-[9.5px] text-oro-700 mr-1">${String(i + 1).padStart(2, '0')}</span>${it.label}
      </a>
    `).join('');

    const mobileLinks = items.map((it, i) => `
      <a href="#${it.id}" class="mobile-outline-link flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-pergamino-100 hover:bg-oro-100 border border-pergamino-300 text-xs font-semibold text-tinta-900 transition-colors">
        <span class="font-mono text-[10px] font-bold text-oro-700 w-5 shrink-0">${String(i + 1).padStart(2, '0')}</span>
        <span class="leading-snug">${it.label}</span>
      </a>
    `).join('');

    const html = `
      <!-- Índice flotante izquierdo (Escritorio): pestaña translúcida pegada al borde, sin tapar contenido -->
      <aside id="desktop-outline-rail" class="hidden lg:flex fixed left-0 top-24 z-30 items-start">
        <button id="toggle-desktop-outline" type="button" title="Mostrar u ocultar índice de esta página"
          class="outline-tab-btn px-2 py-2.5 rounded-r-xl bg-pergamino-50/75 hover:bg-oro-100 text-tinta-800 border border-l-0 border-pergamino-300 shadow-md backdrop-blur-md text-[11px] font-bold flex flex-col items-center gap-1 opacity-75 hover:opacity-100 transition-all">
          <svg class="w-4 h-4 text-cafetal-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h10M4 18h14"/></svg>
          <span class="font-mono text-[9px] uppercase tracking-tighter">Índice</span>
        </button>
        <div id="desktop-outline-panel" class="outline-glass-panel hidden ml-1.5 w-56 max-h-[70vh] overflow-y-auto rounded-2xl border border-pergamino-300 shadow-xl p-3 space-y-1">
          <div class="flex items-center justify-between pb-2 mb-1 border-b border-pergamino-200">
            <span class="font-mono text-[10px] font-bold uppercase tracking-wider text-cafetal-700">En esta página</span>
            <button type="button" id="outline-scroll-top" class="text-[10px] font-bold text-oro-800 hover:underline">&uarr; Arriba</button>
          </div>
          ${desktopLinks}
        </div>
      </aside>

      <!-- Botón flotante translúcido en esquina inferior izquierda (Móvil / Tablet) -->
      <button id="mobile-outline-btn" type="button" aria-label="Abrir índice de secciones" title="Ir rápido a una sección"
        class="lg:hidden fixed bottom-5 left-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-tinta-900/65 hover:bg-tinta-900/90 text-oro-300 border border-oro-300/50 shadow-xl backdrop-blur-md transition-all">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h10M4 18h14"/></svg>
      </button>

      <!-- Bottom Sheet móvil para saltar rápido a cualquier hito -->
      <div id="mobile-outline-sheet" class="hidden fixed inset-0 z-50 lightbox-backdrop flex items-end justify-center">
        <div class="w-full max-w-lg max-h-[75vh] bg-pergamino-50 rounded-t-3xl border-t-2 border-oro-400 shadow-2xl flex flex-col overflow-hidden">
          <div class="p-4 border-b border-pergamino-200 flex items-center justify-between">
            <div>
              <span class="font-mono text-[10px] font-bold uppercase tracking-wider text-cafetal-700">Navegación rápida</span>
              <h4 class="font-serif font-bold text-base text-tinta-900">Hitos y secciones de esta página</h4>
            </div>
            <button id="close-mobile-outline" type="button" class="w-8 h-8 rounded-xl bg-pergamino-200 text-tinta-800 font-bold text-lg">&times;</button>
          </div>
          <div class="p-4 overflow-y-auto space-y-2">
            <button type="button" id="mobile-scroll-top" class="w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-cafetal-700 text-pergamino-50 text-xs font-bold">
              <span>&uarr; Volver al inicio de la página</span>
              <span class="font-mono text-[10px]">TOP</span>
            </button>
            ${mobileLinks}
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    const toggleDesk = document.getElementById('toggle-desktop-outline');
    const deskPanel = document.getElementById('desktop-outline-panel');
    const deskRail = document.getElementById('desktop-outline-rail');
    const deskTop = document.getElementById('outline-scroll-top');

    // Solo abrir por defecto en pantallas ultrawide (>= 1860px) donde NO se remonta sobre el contenido
    const hasWideMargin = () => window.innerWidth >= 1860;
    if (hasWideMargin() && deskPanel) {
      deskPanel.classList.remove('hidden');
    }

    if (toggleDesk && deskPanel) {
      toggleDesk.addEventListener('click', (e) => {
        e.stopPropagation();
        deskPanel.classList.toggle('hidden');
      });
    }
    if (deskPanel) {
      deskPanel.querySelectorAll('.outline-link').forEach((a) => {
        a.addEventListener('click', () => {
          if (!hasWideMargin()) deskPanel.classList.add('hidden');
        });
      });
    }
    document.addEventListener('click', (e) => {
      if (deskPanel && !deskPanel.classList.contains('hidden') && !hasWideMargin()) {
        if (!deskRail || !deskRail.contains(e.target)) {
          deskPanel.classList.add('hidden');
        }
      }
    });
    if (deskTop) {
      deskTop.addEventListener('click', () => {
        if (!hasWideMargin() && deskPanel) deskPanel.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const mobBtn = document.getElementById('mobile-outline-btn');
    const mobSheet = document.getElementById('mobile-outline-sheet');
    const mobClose = document.getElementById('close-mobile-outline');
    const mobTop = document.getElementById('mobile-scroll-top');

    if (mobBtn && mobSheet) mobBtn.addEventListener('click', () => mobSheet.classList.remove('hidden'));
    if (mobClose && mobSheet) mobClose.addEventListener('click', () => mobSheet.classList.add('hidden'));
    if (mobSheet) mobSheet.addEventListener('click', (e) => { if (e.target === mobSheet) mobSheet.classList.add('hidden'); });
    if (mobTop && mobSheet) {
      mobTop.addEventListener('click', () => {
        mobSheet.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    document.querySelectorAll('.mobile-outline-link').forEach((a) => {
      a.addEventListener('click', () => { if (mobSheet) mobSheet.classList.add('hidden'); });
    });

    // Scroll-spy para resaltar la sección activa en el índice izquierdo
    if ('IntersectionObserver' in window) {
      const links = document.querySelectorAll('.outline-link');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) => {
              const active = l.getAttribute('data-outline-id') === id;
              l.classList.toggle('outline-active', active);
            });
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 });
      items.forEach((it) => io.observe(it.el));
    }
  }

  // Ventana modal de Sugerencias y Aportes Históricos (conectada a Netlify Function SMTP)
  function injectSuggestionsModal() {
    const html = `
      <div id="suggestions-modal" class="hidden fixed inset-0 z-50 lightbox-backdrop flex items-center justify-center p-4">
        <div class="w-full max-w-lg max-h-[90vh] bg-pergamino-50 rounded-3xl shadow-2xl border border-oro-400/70 flex flex-col overflow-hidden">
          <div class="p-5 border-b border-pergamino-300 flex items-start justify-between gap-3 bg-pergamino-100/80">
            <div>
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cafetal-700">Buzón Ciudadano e Histórico</span>
              <h3 class="font-serif text-xl font-bold text-tinta-900 mt-0.5">Enviar una Sugerencia</h3>
              <p class="text-xs text-tinta-600 mt-1">¿Tienes un dato inédito, corrección, fotografía o mejora para la historia de Anserma? Escríbenos.</p>
            </div>
            <button id="close-suggestions-modal" type="button" class="w-9 h-9 rounded-xl bg-pergamino-200 hover:bg-pergamino-300 text-tinta-800 font-bold text-lg flex items-center justify-center shrink-0" aria-label="Cerrar ventana de sugerencias">&times;</button>
          </div>

          <form id="suggestions-form" class="p-5 overflow-y-auto space-y-3.5 text-sm">
            <!-- Campo oculto anti-bots (honeypot) -->
            <div class="hidden" aria-hidden="true">
              <label for="sug-website">Sitio web</label>
              <input id="sug-website" name="website" type="text" tabindex="-1" autocomplete="off">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="sug-nombre" class="block text-xs font-semibold text-tinta-800 mb-1">Tu nombre *</label>
                <input id="sug-nombre" name="nombre" type="text" required maxlength="120" placeholder="Ej. María Gómez"
                  class="w-full px-3.5 py-2 rounded-xl text-sm bg-pergamino-100 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600">
              </div>
              <div>
                <label for="sug-correo" class="block text-xs font-semibold text-tinta-800 mb-1">Tu correo (opcional)</label>
                <input id="sug-correo" name="correo" type="email" maxlength="160" placeholder="correo@ejemplo.com"
                  class="w-full px-3.5 py-2 rounded-xl text-sm bg-pergamino-100 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600">
              </div>
            </div>

            <div>
              <label for="sug-categoria" class="block text-xs font-semibold text-tinta-800 mb-1">Tipo de sugerencia</label>
              <select id="sug-categoria" name="categoria"
                class="w-full px-3.5 py-2 rounded-xl text-sm bg-pergamino-100 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600">
                <option value="Aporte o dato histórico">Aporte o dato histórico</option>
                <option value="Corrección de fecha, lugar o texto">Corrección de fecha, lugar o texto</option>
                <option value="Fotografía o documento para compartir">Fotografía o documento para compartir</option>
                <option value="Sugerencia de diseño o funcionalidad">Sugerencia de diseño o funcionalidad</option>
                <option value="Otro comentario">Otro comentario</option>
              </select>
            </div>

            <div>
              <label for="sug-mensaje" class="block text-xs font-semibold text-tinta-800 mb-1">Tu sugerencia *</label>
              <textarea id="sug-mensaje" name="mensaje" required minlength="10" maxlength="3000" rows="3"
                placeholder="Cuéntanos tu sugerencia, corrección o historia relacionada con Anserma..."
                class="w-full px-3.5 py-2 rounded-xl text-sm bg-pergamino-100 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600 resize-y"></textarea>
            </div>

            <!-- Adjuntar fotografía o documento (con límite de 3 MB) -->
            <div id="sug-upload-wrap" class="p-3.5 rounded-2xl bg-pergamino-100 border border-pergamino-300 space-y-2 transition-colors">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label for="sug-archivo" class="text-xs font-semibold text-tinta-800">📷 Adjuntar fotografía o documento <span id="sug-archivo-hint" class="font-normal text-tinta-500">(opcional)</span></label>
                <span class="font-mono text-[10px] font-bold text-oro-800">JPG · PNG · WEBP · PDF · Máx. 3 MB</span>
              </div>
              <input id="sug-archivo" name="archivo" type="file" accept="image/jpeg,image/png,image/webp,application/pdf"
                class="block w-full text-xs text-tinta-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border file:border-pergamino-300 file:text-xs file:font-bold file:bg-pergamino-50 file:text-tinta-900 hover:file:bg-oro-100 cursor-pointer">
              <div id="sug-archivo-preview" class="hidden flex items-center justify-between gap-3 p-2 rounded-xl bg-pergamino-50 border border-pergamino-300">
                <div class="flex items-center gap-2.5 min-w-0">
                  <img id="sug-archivo-thumb" src="" alt="Vista previa" class="hidden w-11 h-11 rounded-lg object-cover border border-pergamino-300 shrink-0">
                  <span id="sug-archivo-pdf-icon" class="hidden w-11 h-11 rounded-lg bg-arcilla-100 text-arcilla-800 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">PDF</span>
                  <div class="min-w-0">
                    <div id="sug-archivo-name" class="text-xs font-semibold text-tinta-900 truncate"></div>
                    <div id="sug-archivo-size" class="font-mono text-[10px] text-tinta-500"></div>
                  </div>
                </div>
                <button id="sug-archivo-clear" type="button" class="px-2.5 py-1 rounded-lg bg-pergamino-200 hover:bg-arcilla-100 text-xs font-bold text-tinta-800 shrink-0" title="Quitar archivo">Quitar &times;</button>
              </div>
            </div>

            <!-- Verificación anti-bots (Captcha matemático) -->
            <div class="p-3.5 rounded-2xl bg-pergamino-100 border border-oro-300/80 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono font-bold uppercase text-oro-800">Verificación:</span>
                <span id="sug-captcha-question" class="font-mono text-sm font-extrabold text-tinta-900"></span>
                <button id="sug-captcha-refresh" type="button" class="px-2 py-0.5 rounded-lg bg-pergamino-200 hover:bg-oro-100 text-xs font-bold text-tinta-700" title="Cambiar pregunta">&#8635;</button>
              </div>
              <input id="sug-captcha-answer" name="captchaAnswer" type="number" inputmode="numeric" required placeholder="Respuesta"
                class="w-28 px-3 py-1.5 rounded-xl text-sm font-mono font-bold bg-pergamino-50 border border-pergamino-300 text-tinta-900 focus:outline-none focus:border-cafetal-600">
            </div>

            <div id="sug-status" class="hidden p-3 rounded-xl text-xs font-semibold"></div>

            <div class="pt-1 flex items-center justify-end gap-2">
              <button id="cancel-suggestions-btn" type="button" class="px-4 py-2 rounded-xl bg-pergamino-200 hover:bg-pergamino-300 text-tinta-800 text-xs font-bold transition-colors">Cancelar</button>
              <button id="submit-suggestions-btn" type="submit" class="px-5 py-2.5 rounded-xl bg-cafetal-700 hover:bg-cafetal-800 text-pergamino-50 text-xs font-bold shadow-sm transition-colors">Enviar sugerencia</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    const modal = document.getElementById('suggestions-modal');
    const closeBtn = document.getElementById('close-suggestions-modal');
    const cancelBtn = document.getElementById('cancel-suggestions-btn');
    const form = document.getElementById('suggestions-form');
    const statusBox = document.getElementById('sug-status');
    const submitBtn = document.getElementById('submit-suggestions-btn');
    const qEl = document.getElementById('sug-captcha-question');
    const ansEl = document.getElementById('sug-captcha-answer');
    const refreshBtn = document.getElementById('sug-captcha-refresh');
    const catSel = document.getElementById('sug-categoria');
    const uploadWrap = document.getElementById('sug-upload-wrap');
    const archivoHint = document.getElementById('sug-archivo-hint');
    const fileInp = document.getElementById('sug-archivo');
    const filePrev = document.getElementById('sug-archivo-preview');
    const fileThumb = document.getElementById('sug-archivo-thumb');
    const filePdfIcon = document.getElementById('sug-archivo-pdf-icon');
    const fileNameEl = document.getElementById('sug-archivo-name');
    const fileSizeEl = document.getElementById('sug-archivo-size');
    const fileClearBtn = document.getElementById('sug-archivo-clear');

    const MAX_FILE_BYTES = 3 * 1024 * 1024; // 3 MB máximo
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    let selectedAttachment = null;

    function clearAttachment() {
      selectedAttachment = null;
      if (fileInp) fileInp.value = '';
      if (filePrev) filePrev.classList.add('hidden');
      if (fileThumb) { fileThumb.src = ''; fileThumb.classList.add('hidden'); }
      if (filePdfIcon) filePdfIcon.classList.add('hidden');
    }

    function syncUploadHighlight() {
      if (!catSel || !uploadWrap) return;
      const isPhotoCat = catSel.value === 'Fotografía o documento para compartir';
      uploadWrap.classList.toggle('border-oro-400', isPhotoCat);
      uploadWrap.classList.toggle('border-pergamino-300', !isPhotoCat);
      if (archivoHint) {
        archivoHint.textContent = isPhotoCat ? '(recomendado para esta categoría)' : '(opcional)';
      }
    }

    if (catSel) catSel.addEventListener('change', syncUploadHighlight);
    if (fileClearBtn) fileClearBtn.addEventListener('click', clearAttachment);

    if (fileInp) {
      fileInp.addEventListener('change', () => {
        const f = fileInp.files && fileInp.files[0];
        if (!f) {
          clearAttachment();
          return;
        }
        if (!ALLOWED_TYPES.includes(f.type)) {
          clearAttachment();
          showStatus('Formato no permitido. Usa únicamente imágenes JPG, PNG, WEBP o documentos PDF.', true);
          return;
        }
        if (f.size > MAX_FILE_BYTES) {
          const mb = (f.size / (1024 * 1024)).toFixed(2);
          clearAttachment();
          showStatus(`El archivo pesa ${mb} MB y supera el límite máximo permitido de 3 MB.`, true);
          return;
        }
        if (statusBox) statusBox.classList.add('hidden');
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result || '');
          const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
          selectedAttachment = {
            filename: f.name,
            contentType: f.type,
            contentBase64: base64
          };
          if (fileNameEl) fileNameEl.textContent = f.name;
          if (fileSizeEl) {
            fileSizeEl.textContent = f.size >= 1024 * 1024
              ? `${(f.size / (1024 * 1024)).toFixed(2)} MB`
              : `${Math.max(1, Math.round(f.size / 1024))} KB`;
          }
          if (f.type.startsWith('image/') && fileThumb) {
            fileThumb.src = dataUrl;
            fileThumb.classList.remove('hidden');
            if (filePdfIcon) filePdfIcon.classList.add('hidden');
          } else {
            if (fileThumb) fileThumb.classList.add('hidden');
            if (filePdfIcon) filePdfIcon.classList.remove('hidden');
          }
          if (filePrev) filePrev.classList.remove('hidden');
        };
        reader.readAsDataURL(f);
      });
    }

    let capA = 3;
    let capB = 4;

    function generateCaptcha() {
      capA = Math.floor(Math.random() * 9) + 2;
      capB = Math.floor(Math.random() * 9) + 1;
      if (qEl) qEl.textContent = `¿Cuánto es ${capA} + ${capB}?`;
      if (ansEl) ansEl.value = '';
    }

    function showStatus(msg, isError) {
      if (!statusBox) return;
      statusBox.textContent = msg;
      statusBox.classList.remove('hidden', 'bg-cafetal-100', 'text-cafetal-900', 'border-cafetal-300', 'bg-arcilla-100', 'text-arcilla-900', 'border-arcilla-300', 'border');
      statusBox.classList.add('border');
      if (isError) {
        statusBox.classList.add('bg-arcilla-100', 'text-arcilla-900', 'border-arcilla-300');
      } else {
        statusBox.classList.add('bg-cafetal-100', 'text-cafetal-900', 'border-cafetal-300');
      }
    }

    function openModal() {
      if (!modal) return;
      generateCaptcha();
      syncUploadHighlight();
      if (statusBox) statusBox.classList.add('hidden');
      modal.classList.remove('hidden');
      const nombreInp = document.getElementById('sug-nombre');
      if (nombreInp) setTimeout(() => nombreInp.focus(), 60);
    }

    function closeModal() {
      if (modal) modal.classList.add('hidden');
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-suggestions]')) {
        e.preventDefault();
        openModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    if (refreshBtn) refreshBtn.addEventListener('click', generateCaptcha);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeModal();
    });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ansVal = parseInt(ansEl.value, 10);
        if (ansVal !== capA + capB) {
          showStatus('La suma de verificación no coincide. Intenta de nuevo.', true);
          generateCaptcha();
          return;
        }

        const payload = {
          nombre: document.getElementById('sug-nombre').value.trim(),
          correo: document.getElementById('sug-correo').value.trim(),
          categoria: document.getElementById('sug-categoria').value,
          mensaje: document.getElementById('sug-mensaje').value.trim(),
          website: document.getElementById('sug-website').value,
          captchaA: capA,
          captchaB: capB,
          captchaAnswer: ansVal,
          pagina: document.title || window.location.pathname,
          adjunto: selectedAttachment
        };

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Enviando...';
        }
        showStatus('Enviando tu sugerencia...', false);

        try {
          const resp = await fetch('/.netlify/functions/enviar-sugerencia', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.ok) {
            throw new Error(data.error || 'No se pudo enviar la sugerencia en este momento.');
          }
          showStatus(data.message || '¡Gracias! Tu sugerencia fue enviada correctamente.', false);
          form.reset();
          clearAttachment();
          syncUploadHighlight();
          generateCaptcha();
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'sugerencia_enviada', { categoria: payload.categoria });
          }
        } catch (err) {
          showStatus(err.message || 'Ocurrió un error al enviar. Si estás en modo local sin Netlify Functions, pruébalo en el sitio publicado en Netlify.', true);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar sugerencia';
          }
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectFooter();
    injectSearchAndLightbox();
    injectFloatingDictionary();
    injectSuggestionsModal();
    initSectionOutline();
    initScrollAndReveal();
    initTabs();
    initSelectionDictionary();
    initLocationLinks();
    if (window.ANSERMA_I18N) window.ANSERMA_I18N.init();
  });
})();
