/* ==========================================================================
   ANSERMA HISTÓRICA — Motor de Internacionalización (i18n)
   Idiomas: Español (Colombia) · English (USA) · Umbrá / Raíz (Anserma)
   Vocabulario Umbra basado en Rendón & Gelemur (2011) y crónicas del s. XVI
   ========================================================================== */

(function () {
  const LANG_KEY = 'anserma_lang';
  const SUPPORTED = ['es', 'en', 'umbra'];

  // Banderas SVG nítidas para Colombia, USA y Anserma (1953)
  const FLAGS_SVG = {
    es: `<svg class="w-4 h-3 rounded-[2px] shadow-sm border border-black/15 shrink-0" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="8" fill="#FCD116"/>
      <rect y="8" width="24" height="4" fill="#003893"/>
      <rect y="12" width="24" height="4" fill="#CE1126"/>
    </svg>`,
    en: `<svg class="w-4 h-3 rounded-[2px] shadow-sm border border-black/15 shrink-0" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" fill="#FFFFFF"/>
      <g fill="#B22234">
        <rect y="0" width="24" height="1.3"/><rect y="2.6" width="24" height="1.3"/>
        <rect y="5.2" width="24" height="1.3"/><rect y="7.8" width="24" height="1.3"/>
        <rect y="10.4" width="24" height="1.3"/><rect y="13" width="24" height="1.3"/>
        <rect y="14.7" width="24" height="1.3"/>
      </g>
      <rect width="10.5" height="8.5" fill="#3C3B6E"/>
      <g fill="#FFFFFF">
        <circle cx="2" cy="2" r="0.6"/><circle cx="4.5" cy="2" r="0.6"/><circle cx="7" cy="2" r="0.6"/><circle cx="9" cy="2" r="0.6"/>
        <circle cx="3.2" cy="4.2" r="0.6"/><circle cx="5.7" cy="4.2" r="0.6"/><circle cx="8.2" cy="4.2" r="0.6"/>
        <circle cx="2" cy="6.4" r="0.6"/><circle cx="4.5" cy="6.4" r="0.6"/><circle cx="7" cy="6.4" r="0.6"/><circle cx="9" cy="6.4" r="0.6"/>
      </g>
    </svg>`,
    umbra: `<svg class="w-4 h-3 rounded-[2px] shadow-sm border border-black/15 shrink-0" viewBox="0 0 25 16" aria-hidden="true">
      <rect width="25" height="8" fill="#FFFFFF"/>
      <rect x="0" y="8" width="5" height="8" fill="#ECC95C"/>
      <rect x="5" y="8" width="5" height="8" fill="#C53B2B"/>
      <rect x="10" y="8" width="5" height="8" fill="#ECC95C"/>
      <rect x="15" y="8" width="5" height="8" fill="#C53B2B"/>
      <rect x="20" y="8" width="5" height="8" fill="#ECC95C"/>
    </svg>`
  };

  const LANG_META = {
    es: { code: 'ES', name: 'Español', sub: 'Colombia' },
    en: { code: 'EN', name: 'English', sub: 'United States' },
    umbra: { code: 'UMB', name: 'Umbrá (Raíz)', sub: 'Anserma · Ancestral' }
  };

  // Diccionario exacto de interfaz y textos principales (ES -> EN / Umbrá-glosa)
  const EXACT_MAP = {
    // Cabecera y navegación (etiquetas compactas para evitar desbordes)
    'Anserma Histórica': { en: 'Historic Anserma', umbra: 'Humbra · Anserma' },
    'La Abuela de Caldas · 1539–2026': { en: 'Grandmother of Caldas · 1539–2026', umbra: 'Tierra de Ancer · 1539–2026' },
    'Inicio': { en: 'Home', umbra: 'Humbra' },
    'I. Umbra': { en: 'I. Umbra', umbra: 'I. Umbrá' },
    'I. Prehispánica': { en: 'I. Umbra', umbra: 'I. Umbrá' },
    'II. Conquista': { en: 'II. Conquest', umbra: 'II. Choque' },
    'III. Colonia': { en: 'III. Colony', umbra: 'III. Colonia' },
    'IV. s. XIX': { en: 'IV. 19th C.', umbra: 'IV. s. XIX' },
    'IV. Siglo XIX': { en: 'IV. 19th C.', umbra: 'IV. s. XIX' },
    'V–VI. s. XX–XXI': { en: 'V–VI. Modern', umbra: 'V–VI. Hoy' },
    'V–VI. XX–XXI': { en: 'V–VI. Modern', umbra: 'V–VI. Hoy' },
    'Atlas': { en: 'Atlas', umbra: 'Tatamá' },
    'Cronología': { en: 'Timeline', umbra: 'Ãchú' },
    'Símbolos': { en: 'Symbols', umbra: 'Símbolos' },
    'Patrimonio': { en: 'Heritage', umbra: 'Tianguez' },
    'Archivo': { en: 'Archive', umbra: 'Archivo' },
    'Sugerencias': { en: 'Suggestions', umbra: 'Voces' },
    'Buscar': { en: 'Search', umbra: 'Buscar' },
    'Diccionario': { en: 'Dictionary', umbra: 'Voces Umbrá' },

    // Índice flotante
    'Índice': { en: 'Index', umbra: 'Guía Umbrá' },
    'En esta página': { en: 'On this page', umbra: 'En esta loma' },
    '↑ Arriba': { en: '↑ Top', umbra: '↑ Cima' },
    '↑ Subir al inicio': { en: '↑ Back to top', umbra: '↑ Subir a la cima' },

    // Modal de sugerencias
    'Buzón Ciudadano e Histórico': { en: 'Citizen & Historical Inbox', umbra: 'Voces de la Cordillera · Buzón' },
    'Enviar una Sugerencia': { en: 'Send a Suggestion', umbra: 'Compartir tu Palabra (Sugerencia)' },
    '¿Tienes un dato inédito, corrección, fotografía o mejora para la historia de Anserma? Escríbenos.': {
      en: 'Do you have an unpublished fact, correction, photograph, or improvement for the history of Anserma? Write to us.',
      umbra: '¿Guardas una memoria, corrección o fotografía de la tierra de Humbra / Anserma? Compártela con la comunidad.'
    },
    'Tu nombre *': { en: 'Your name *', umbra: 'Tu nombre *' },
    'Tu correo (opcional)': { en: 'Your email (optional)', umbra: 'Tu correo (opcional)' },
    'Tipo de sugerencia': { en: 'Suggestion type', umbra: 'Tipo de aporte' },
    'Aporte o dato histórico': { en: 'Historical fact or contribution', umbra: 'Memoria o dato histórico' },
    'Corrección de fecha, lugar o texto': { en: 'Date, place, or text correction', umbra: 'Corrección de fecha o lugar' },
    'Fotografía o documento para compartir': { en: 'Photograph or document to share', umbra: 'Fotografía o documento ancestral' },
    'Sugerencia de diseño o funcionalidad': { en: 'Design or feature suggestion', umbra: 'Mejora de la plataforma' },
    'Otro comentario': { en: 'Other comment', umbra: 'Otra palabra' },
    'Tu sugerencia *': { en: 'Your suggestion *', umbra: 'Tu mensaje *' },
    'Verificación:': { en: 'Verification:', umbra: 'Verificación:' },
    'Cancelar': { en: 'Cancel', umbra: 'Cancelar' },
    'Enviar sugerencia': { en: 'Send suggestion', umbra: 'Enviar palabra' },
    '✉ Enviar sugerencia o aporte histórico': { en: '✉ Send a suggestion or historical note', umbra: '✉ Compartir memoria o sugerencia' },
    '✉ Buzón de sugerencias': { en: '✉ Suggestions inbox', umbra: '✉ Buzón de voces' },

    // Footer y créditos
    'Anserma Histórica · Tratado Digital Ampliado': { en: 'Historic Anserma · Expanded Digital Treatise', umbra: 'Humbra · Anserma Histórica (Tratado Ampliado)' },
    'Santa Ana de los Caballeros · Tierra de Sal (Ancer)': { en: 'Santa Ana de los Caballeros · Land of Salt (Ancer)', umbra: 'Tierra de Ancer (Sal) · Gente Umbrá de la Cordillera' },
    'Nota Editorial de Homenaje y Complemento': { en: 'Editorial Note of Tribute & Complement', umbra: 'Homenaje a las Cartillas y Raíz Umbrá' },
    'Capítulos Históricos': { en: 'Historical Chapters', umbra: 'Épocas de Humbra' },
    'Herramientas Interactivas': { en: 'Interactive Tools', umbra: 'Caminos Interactivos' },
    'I. Anserma Prehispánica y Mundo Umbra': { en: 'I. Pre-Hispanic Anserma & Umbra World', umbra: 'I. Nación Umbrá (De la Cordillera)' },
    'II. Choque de Culturas (1535–1549)': { en: 'II. Clash of Cultures (1535–1549)', umbra: 'II. Encuentro y Resistencia (Ocuzca · 1535–1549)' },
    'III. Anserma Colonial y Traslado (1550–1810)': { en: 'III. Colonial Anserma & Relocation (1550–1810)', umbra: 'III. Colonia, Tabuya y Traslado (1550–1810)' },
    'IV. Siglo XIX, Colonos y Café (1810–1904)': { en: 'IV. 19th Century, Settlers & Coffee (1810–1904)', umbra: 'IV. Colonos, Café y Refundación (1810–1904)' },
    'V–VI. Siglos XX y XXI (1905–2026)': { en: 'V–VI. 20th & 21st Centuries (1905–2026)', umbra: 'V–VI. La Abuela de Caldas Hoy (1905–2026)' },
    'Atlas Satelital, Relieve y Municipios Hermanos': { en: 'Satellite Atlas, Relief & Sister Towns', umbra: 'Atlas del Territorio Umbrá y Vecinos' },
    'Gran Línea del Tiempo (Anserma · Colombia · Mundo)': { en: 'Grand Timeline (Anserma · Colombia · World)', umbra: 'Línea del Tiempo (Humbra · Colombia · Mundo)' },
    'Patrimonio Vivo: Documentos, Apellidos, Ruta y Quiz': { en: 'Living Heritage: Documents, Surnames, Route & Quiz', umbra: 'Patrimonio Vivo: Documentos, Raíces y Tianguez' },
    'Símbolos Patrios: Escudo (1545), Bandera (1953) e Himno': { en: 'Civic Symbols: Coat of Arms (1545), Flag (1953) & Anthem', umbra: 'Símbolos de Anserma: Escudo, Bandera e Himno' },
    'Galería de Personajes, Diccionario y Cartillas PDF': { en: 'Historical Figures, Dictionary & Original PDFs', umbra: 'Personajes, Vocabulario Umbrá y Cartillas PDF' },
    'Desarrollado por': { en: 'Developed by', umbra: 'Desarrollado por' },
    'Ingeniero de Sistemas y Computación.': { en: 'Systems and Computing Engineer.', umbra: 'Ingeniero de Sistemas y Computación.' },
    'Universidad Tecnológica de Pereira · 2026': { en: 'Technological University of Pereira (UTP) · 2026', umbra: 'Universidad Tecnológica de Pereira · 2026' },
    '15 de agosto de 1539 — 487 años de historia viva': { en: 'August 15, 1539 — 487 years of living history', umbra: '15 ago 1539 — 487 ciclos de Ãchú (Sol) en Humbra' },

    // Portada (index.html)
    'Explorar Capítulo I: Mundo Umbra': { en: 'Explore Chapter I: Umbra World', umbra: 'Explorar Cap. I: Nación Umbrá' },
    'Abrir Atlas Satelital': { en: 'Open Satellite Atlas', umbra: 'Abrir Atlas de Humbra' },
    'Descargar 5 Cartillas PDF': { en: 'Download 5 Original PDFs', umbra: 'Descargar 5 Cartillas PDF' },
    'Mañana': { en: 'Morning', umbra: 'Ãchú · Mañana' },
    'Tarde': { en: 'Afternoon', umbra: 'Tarde' },
    'Noche': { en: 'Night', umbra: 'Noche' },
    'Sol': { en: 'Sun', umbra: 'Ãchú (Sol)' },
    'Nubes': { en: 'Clouds', umbra: 'Niebla' },
    'Lluvia': { en: 'Rain', umbra: 'Dokureima (Lluvia)' },
    'Rayos': { en: 'Storm', umbra: 'Centellas' },
    'En vivo': { en: 'Live', umbra: 'En vivo' },
    'Explorar corte →': { en: 'Explore elevation →', umbra: 'Explorar loma →' },
    'Un homenaje vivo a las Cartillas de Historia de Anserma': { en: 'A Living Tribute to the History Booklets of Anserma', umbra: 'Homenaje vivo a las Cartillas y la memoria Umbrá' },
    'Seis épocas, una memoria viva': { en: 'Six Eras, One Living Memory', umbra: 'Seis ciclos de la Cordillera Umbrá' },
    'Descarga las 5 Cartillas Originales (PDF)': { en: 'Download the 5 Original Booklets (PDF)', umbra: 'Descarga las 5 Cartillas Originales (PDF)' },

    // Atlas y Cronología controles
    'Vista del Mapa': { en: 'Map View', umbra: 'Mirada del Territorio' },
    '🛰️ Satelital Actual': { en: '🛰️ Current Satellite', umbra: '🛰️ Satelital Actual' },
    '⛰️ Relieve y Altura': { en: '⛰️ Relief & Elevation', umbra: '⛰️ Relieve (Cordillera)' },
    '⏳ Satelital de la Época': { en: '⏳ Historical Era View', umbra: '⏳ Mirada de la Época' },
    'Rutas históricas': { en: 'Historical routes', umbra: 'Caminos del Tianguez' },
    'Territorio Umbra': { en: 'Umbra Territory', umbra: 'Territorio Umbrá' },
    'Nombres actuales': { en: 'Current labels', umbra: 'Nombres actuales' },
    'Radar · Colombia': { en: 'Radar · Colombia', umbra: 'Radar · Colombia' },
    'Convenciones de la capa activa': { en: 'Active layer legend', umbra: 'Señales de la capa activa' },
    'Ver en Google Maps': { en: 'View on Google Maps', umbra: 'Ver en Google Maps' },
    'Ver en Google Maps ↗': { en: 'View on Google Maps ↗', umbra: 'Ver en Google Maps ↗' },
    'Ver en Atlas ↑': { en: 'Focus on Atlas ↑', umbra: 'Ver en Atlas ↑' },
    '🇨🇴 Mientras tanto en Colombia': { en: '🇨🇴 Meanwhile in Colombia', umbra: '🇨🇴 Mientras tanto en Colombia' },
    '🌍 Mientras tanto en el Mundo': { en: '🌍 Meanwhile in the World', umbra: '🌍 Mientras tanto en el Mundo' },
    'Leer en contexto del capítulo →': { en: 'Read in chapter context →', umbra: 'Leer en su capítulo →' },
    '💡 Clic en cualquier miniatura para ampliar': { en: '💡 Click any thumbnail to enlarge', umbra: '💡 Clic en cualquier imagen para ampliar' },
    'Todos': { en: 'All', umbra: 'Todos' },
    'Indígena y Umbra': { en: 'Indigenous & Umbra', umbra: 'Umbrá · Indígena' },
    'Conquista y España': { en: 'Conquest & Spain', umbra: 'Conquista y España' },
    'Colonia y Afro': { en: 'Colonial & Afro', umbra: 'Colonia y Afro' },
    'Municipios Vecinos': { en: 'Neighboring Towns', umbra: 'Pueblos Hermanos' },
    'República y Guerras': { en: 'Republic & Wars', umbra: 'República y Guerras' },
    'Modernidad y Café': { en: 'Modernity & Coffee', umbra: 'Café y Modernidad' },
    'Cartillas Originales': { en: 'Original Booklets', umbra: 'Cartillas Originales' },
    'Archivo Complementario': { en: 'Expanded Archive', umbra: 'Archivo Complementario' },
    'Cartillas + Archivo': { en: 'Booklets + Archive', umbra: 'Cartillas + Archivo' },
    '↔ Deslizar': { en: '↔ Slide', umbra: '↔ Deslizar' },
    '✏️ Original': { en: '✏️ Original', umbra: '✏️ Original' },
    '✨ Moderna': { en: '✨ Modern', umbra: '✨ Moderna' },
    '◫ Lado a Lado': { en: '◫ Side by Side', umbra: '◫ Lado a Lado' },
    '🔍 Ampliar Original': { en: '🔍 Zoom Original', umbra: '🔍 Ampliar Original' },
    '🔍 Ampliar Moderna': { en: '🔍 Zoom Modern', umbra: '🔍 Ampliar Moderna' }
  };

  // Reemplazos por frases clave para títulos y textos largos cuando el idioma es EN o UMBRA
  const PHRASE_RULES_EN = [
    ['Anserma, Tierra de Sal y Abuela de Caldas', 'Anserma, Land of Salt and Grandmother of Caldas'],
    ['Anserma Prehispánica:', 'Pre-Hispanic Anserma:'],
    ['Los Hijos de la Sal', 'The Children of Salt'],
    ['y la Nación Umbra', 'and the Umbra Nation'],
    ['Diez milenios en el Cauca Medio: dos horizontes distintos', 'Ten Millennia in the Middle Cauca: Two Distinct Horizons'],
    ['El territorio «Humbra» y sus 14 parcialidades', 'The "Humbra" Territory and Its 14 Chiefdoms'],
    ['«Aquí Vivían…» — Mapa Boceto de las Tribus y Parcialidades', '"Here They Lived…" — Sketch Map of the Tribes & Chiefdoms'],
    ['La Colina Sagrada y los Túneles Subterráneos de Anserma', 'The Sacred Hill and Underground Tunnels of Anserma'],
    ['Galería Comparativa: Dibujos Originales vs. Recreación Moderna', 'Comparative Gallery: Original Booklet Drawings vs. Modern Recreation'],
    ['Galería Comparativa: El Encuentro de Dos Mundos', 'Comparative Gallery: The Encounter of Two Worlds'],
    ['Galería Comparativa: Sociedad Colonial y Traslado de 1722', 'Comparative Gallery: Colonial Society & the 1722 Relocation'],
    ['Galería Comparativa: Colonización y Arquitectura del Siglo XIX', 'Comparative Gallery: 19th-Century Colonization & Architecture'],
    ['Galería Comparativa: Memoria Visual del Siglo XX', 'Comparative Gallery: Visual Memory of the 20th Century'],
    ['Atlas Histórico Satelital, Relieve y Municipios Hermanos', 'Historical Satellite Atlas, Relief & Sister Municipalities'],
    ['Gran Línea del Tiempo de Anserma', 'Grand Timeline of Anserma'],
    ['Escudo, Bandera, Himno y Evolución Simbólica', 'Coat of Arms, Flag, Anthem & Symbolic Evolution'],
    ['Patrimonio Vivo de Anserma', 'Living Heritage of Anserma'],
    ['Personajes Históricos, Diccionario y Fuentes', 'Historical Figures, Dictionary & Sources'],
    ['Vocabulario Umbra, Colonial, Minero y Republicano', 'Umbra, Colonial, Mining & Republican Vocabulary'],
    ['Ruta Patrimonial Caminable de Anserma', 'Walkable Heritage Route of Anserma'],
    ['Desafío Pedagógico «Cátedra de Anserma»', '"Chair of Anserma" Educational Quiz'],
    ['Abrir ruta urbana en Google Maps', 'Open walking route in Google Maps'],
    ['Ver información actual en Wikipedia', 'View current info on Wikipedia'],
    ['Ver en el Atlas Interactivo', 'View in Interactive Atlas'],
    ['Continuar al Cap.', 'Continue to Ch.'],
    ['Volver a Portada', 'Back to Home'],
    ['Descargar Cartilla', 'Download Booklet']
  ];

  // Glosa cultural Umbrá (solo términos documentados de Rendón & Gelemur 2011 y crónicas)
  const PHRASE_RULES_UMBRA = [
    ['Anserma, Tierra de Sal y Abuela de Caldas', 'Humbra · Anserma, Tierra de Ancer (Sal) y Abuela de Caldas'],
    ['Los Hijos de la Sal', 'Los Hijos de Ancer (Sal)'],
    ['y la Nación Umbra', 'y la Nación Umbrá (De la Cordillera)'],
    ['Río Risaralda', 'Río Cupinga (Risaralda)'],
    ['río Risaralda', 'río Cupinga (Risaralda)'],
    ['Cerro Tatamá', 'Cerro Tatamá (Abuela de la Montaña)'],
    ['Cerro Batero', 'Cerro Carambá / Batero (Morada de Xixaraca y Michuá)'],
    ['Cerro Ingrumá', 'Cerro Ingrumá (Roca Dura)'],
    ['Cerro Tacón', 'Cerro Cauroma / Tacón (El que gobierna)'],
    ['Anserma en vivo', 'Humbra · Ãchú en vivo']
  ];

  // Guardamos el texto original de cada nodo de texto para restaurar a Español al 100%
  const originalTextMap = new WeakMap();

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return 'es';
  }

  function translateString(raw, lang) {
    if (lang === 'es' || !raw) return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;

    const exact = EXACT_MAP[trimmed];
    if (exact && exact[lang]) {
      return raw.replace(trimmed, exact[lang]);
    }

    let out = raw;
    const rules = lang === 'en' ? PHRASE_RULES_EN : PHRASE_RULES_UMBRA;
    for (let i = 0; i < rules.length; i++) {
      if (out.includes(rules[i][0])) {
        out = out.split(rules[i][0]).join(rules[i][1]);
      }
    }
    return out;
  }

  function applyTranslationsToRoot(root, lang) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE') {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest('[data-no-i18n]')) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);

    nodes.forEach((n) => {
      if (!originalTextMap.has(n)) {
        originalTextMap.set(n, n.nodeValue);
      }
      const orig = originalTextMap.get(n);
      const nextVal = lang === 'es' ? orig : translateString(orig, lang);
      if (n.nodeValue !== nextVal) {
        n.nodeValue = nextVal;
      }
    });
  }

  function ensureUmbraBanner(lang) {
    let banner = document.getElementById('umbra-cultural-banner');
    if (lang !== 'umbra') {
      if (banner) banner.classList.add('hidden');
      return;
    }
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'umbra-cultural-banner';
      banner.setAttribute('data-no-i18n', 'true');
      banner.className = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4';
      banner.innerHTML = `
        <div class="rounded-2xl bg-oro-50 border border-oro-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-tinta-800 shadow-sm">
          <div class="flex items-center gap-2.5">
            ${FLAGS_SVG.umbra}
            <div>
              <strong class="text-oro-900">Modo Raíz Umbrá (Anserma) · Revitalización Lingüística:</strong>
              Integra vocabulario auténtico documentado de la lengua <em>Umbrá</em> («de la cordillera», Rendón &amp; Gelemur 2011) —como <em>Ancer</em> (sal), <em>Ãchú</em> (sol), <em>Dokureima</em> (aguas), <em>Cupinga</em> (río Risaralda), <em>Tatamá</em>, <em>Ingrumá</em>, <em>Tianguez</em> y <em>Mauré</em>— en glosa bilingüe junto al español.
            </div>
          </div>
          <a href="prehispanica.html" class="font-semibold text-cafetal-700 hover:underline shrink-0">Conocer la Lengua Umbra &rarr;</a>
        </div>
      `;
      const main = document.querySelector('main');
      if (main && main.parentNode) {
        main.parentNode.insertBefore(banner, main);
      }
    }
    banner.classList.remove('hidden');
  }

  function updateSwitcherUI(lang) {
    const flagSlot = document.getElementById('lang-active-flag');
    const codeSlot = document.getElementById('lang-active-code');
    if (flagSlot) flagSlot.innerHTML = FLAGS_SVG[lang] || FLAGS_SVG.es;
    if (codeSlot) codeSlot.textContent = (LANG_META[lang] && LANG_META[lang].code) || 'ES';

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const isAct = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('bg-cafetal-700', isAct);
      btn.classList.toggle('text-pergamino-50', isAct);
      btn.setAttribute('aria-checked', String(isAct));
      const check = btn.querySelector('.lang-check');
      if (check) check.classList.toggle('opacity-0', !isAct);
    });
  }

  function setLang(lang) {
    const target = SUPPORTED.includes(lang) ? lang : 'es';
    try { localStorage.setItem(LANG_KEY, target); } catch (_) {}
    document.documentElement.setAttribute('lang', target === 'en' ? 'en' : 'es');
    document.documentElement.setAttribute('data-lang', target);
    applyTranslationsToRoot(document.body, target);
    ensureUmbraBanner(target);
    updateSwitcherUI(target);
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'cambio_idioma', { idioma: target });
    }
  }

  function renderLanguageSwitcherHTML() {
    const cur = getLang();
    return `
      <div id="lang-switcher-wrap" class="relative" data-no-i18n="true">
        <button id="lang-switcher-btn" type="button" aria-haspopup="true" aria-expanded="false"
          class="inline-flex items-center gap-1 h-8 px-2 rounded-xl text-xs font-semibold bg-pergamino-200/80 hover:bg-oro-100 text-tinta-800 border border-pergamino-300 transition-colors"
          title="Cambiar idioma / Change language / Lengua Umbrá">
          <span class="text-sm leading-none" aria-hidden="true">🌐</span>
          <span id="lang-active-flag" class="inline-flex items-center">${FLAGS_SVG[cur]}</span>
          <span id="lang-active-code" class="hidden 2xl:inline font-mono text-[10.5px] font-bold">${LANG_META[cur].code}</span>
        </button>

        <div id="lang-switcher-menu" class="hidden absolute right-0 mt-2 w-56 rounded-2xl bg-pergamino-50 border border-pergamino-300 shadow-2xl p-1.5 z-50 space-y-1">
          <div class="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-tinta-500">🌐 Idioma · Language</div>
          ${SUPPORTED.map((k) => `
            <button type="button" data-set-lang="${k}" role="menuitemradio" aria-checked="${cur === k}"
              class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs font-semibold transition-colors hover:bg-oro-100 ${cur === k ? 'bg-cafetal-700 text-pergamino-50' : 'text-tinta-800'}">
              <span class="flex items-center gap-2.5 min-w-0">
                ${FLAGS_SVG[k]}
                <span class="min-w-0">
                  <span class="block font-bold leading-tight">${LANG_META[k].name}</span>
                  <span class="block text-[10px] opacity-75 leading-tight">${LANG_META[k].sub}</span>
                </span>
              </span>
              <span class="lang-check font-bold text-xs ${cur === k ? '' : 'opacity-0'}">&#10003;</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function wireLanguageSwitcher() {
    const btn = document.getElementById('lang-switcher-btn');
    const menu = document.getElementById('lang-switcher-menu');
    const wrap = document.getElementById('lang-switcher-wrap');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('[data-set-lang]').forEach((item) => {
      item.addEventListener('click', () => {
        setLang(item.getAttribute('data-set-lang'));
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (wrap && !wrap.contains(e.target) && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Re-aplica traducción si algún componente dinámico (cronología, atlas, comparador) vuelve a renderizar
  let observerTimer = null;
  function initDynamicObserver() {
    if (!('MutationObserver' in window)) return;
    const obs = new MutationObserver(() => {
      const lang = getLang();
      if (lang === 'es') return;
      clearTimeout(observerTimer);
      observerTimer = setTimeout(() => applyTranslationsToRoot(document.body, lang), 80);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  window.ANSERMA_I18N = {
    getLang,
    setLang,
    renderLanguageSwitcherHTML,
    wireLanguageSwitcher,
    init() {
      wireLanguageSwitcher();
      const lang = getLang();
      if (lang !== 'es') {
        setLang(lang);
      } else {
        updateSwitcherUI('es');
      }
      initDynamicObserver();
    }
  };
})();
