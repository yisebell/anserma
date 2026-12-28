/* ==========================================================================
   ANSERMA HISTÓRICA — Motor Completo de Internacionalización (i18n v2)
   Idiomas: Español (Colombia) · English (USA) · Umbrá / Raíz (Anserma)
   Traduce textos, bloques con <span>, tooltips (title), placeholders,
   aria-label, título de pestaña y componentes dinámicos en tiempo real.
   ========================================================================== */

(function () {
  const LANG_KEY = 'anserma_lang';
  const SUPPORTED = ['es', 'en', 'umbra'];

  // Banderas SVG nítidas: Colombia (ES), Estados Unidos (EN) y Anserma 1953 (Umbrá)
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

  // Diccionario Umbrá (glosa bilingüe auténtica: Rendón & Gelemur 2011 + crónicas s. XVI)
  const UMBRA_EXACT = {
    'Anserma Histórica': 'Humbra · Anserma',
    'La Abuela de Caldas · 1539–2026': 'Tierra de Ancer · 1539–2026',
    'Inicio': 'Humbra',
    'I. Umbra': 'I. Umbrá',
    'II. Conquista': 'II. Choque',
    'III. Colonia': 'III. Colonia',
    'IV. s. XIX': 'IV. s. XIX',
    'V–VI. s. XX–XXI': 'V–VI. Hoy',
    'Atlas': 'Tatamá',
    'Cronología': 'Ãchú',
    'Símbolos': 'Símbolos',
    'Patrimonio': 'Tianguez',
    'Archivo': 'Archivo',
    'Diccionario': 'Voces Umbrá',
    'Índice': 'Guía Umbrá',
    'En esta página': 'En esta loma',
    '↑ Arriba': '↑ Cima',
    'Arriba': 'Cima',
    '↑ Subir al inicio': '↑ Subir a la cima',
    'Tierra de Sal': 'Tierra de Ancer (Sal)',
    'Abuela de Caldas': 'Tatamá · Abuela de Caldas',
    'Iniciar el viaje desde los orígenes →': 'Iniciar el camino de Humbra →',
    'Atlas Interactivo': 'Atlas de Humbra y Tatamá',
    'Línea del Tiempo': 'Ciclos de Ãchú (Cronología)',
    'FUNDACIÓN': 'ORIGEN',
    'ALTITUD': 'CORDILLERA (UMBRÁ)',
    'ETIMOLOGÍA': 'VOZ UMBRÁ',
    'PATRIMONIO': 'LEGADO VIVO',
    'Cuchilla de Umbra': 'Loma de Humbra (Umbrá)',
    'Sal en lengua Umbra': '«Ancer» = Sal en lengua Umbrá',
    'Mañana': 'Ãchú · Mañana',
    'Tarde': 'Tarde',
    'Noche': 'Noche',
    'Sol': 'Ãchú (Sol)',
    'Nubes': 'Niebla andina',
    'Lluvia': 'Dokureima (Lluvia)',
    'Rayos': 'Centellas',
    'En vivo': 'En vivo',
    'Explorar corte →': 'Explorar loma →',
    'RELIEVE SIMBÓLICO · CUCHILLA DE TODOS LOS SANTOS': 'RELIEVE UMBRÁ · LOMA DE HUMBRA',
    'Santa Bárbara, Parque Robledo y el subsuelo ceremonial Umbra': 'Santa Bárbara, Loma de Humbra y bóvedas ceremoniales Umbrá',
    // Tooltips de navegación en modo Umbrá
    'Portada · Anserma Histórica': 'Humbra (Inicio) · Tierra de Ancer y la Cordillera',
    'Capítulo I · Anserma Prehispánica y Mundo Umbra': 'Cap. I · Nación Umbrá («de la cordillera») y tierra de Ancer',
    'Capítulo II · Choque de Culturas (1535–1549)': 'Cap. II · Encuentro y resistencia del cacique Ocuzca y Tucarma',
    'Capítulo III · Anserma Colonial y Traslado (1550–1810)': 'Cap. III · Resguardo de Tabuya, minas y traslado colonial',
    'Capítulo IV · Siglo XIX, Colonos y Café (1810–1904)': 'Cap. IV · Caminos de la cordillera, café y refundación (1882)',
    'Capítulos V–VI · Siglos XX y XXI (1905–2026)': 'Cap. V–VI · La Abuela de Caldas y memoria viva Umbrá',
    'Atlas Satelital, Relieve, Radar Colombia y Municipios Hermanos': 'Tatamá · Atlas del territorio Umbrá (Cupinga, Cauca y cerros sagrados)',
    'Gran Línea del Tiempo (Anserma · Colombia · Mundo)': 'Ãchú · Ciclos del tiempo (Humbra · Colombia · Mundo)',
    'Escudo (1545), Bandera (1953) e Himno de Anserma': 'Emblemas de Humbra · Escudo (1545), Bandera (1953) e Himno',
    'Patrimonio Vivo: Documentos, Apellidos, Ruta y Quiz': 'Tianguez · Documentos primarios, raíces, ruta y reto escolar',
    'Personajes Históricos, Diccionario y 5 Cartillas PDF': 'Archivo · Personajes (Ocuzca, Tucarma), Voces Umbrá y 5 Cartillas PDF',
    'Ir a la portada de Anserma Histórica': 'Volver a Humbra · Portada de Anserma Histórica',
    'Enviar sugerencia o aporte histórico': 'Compartir tu palabra o memoria de Humbra (Sugerencias)',
    'Cambiar entre modo claro y modo oscuro': 'Alternar luz de Ãchú (claro) y noche (oscuro)',
    'Cambiar a modo claro': 'Cambiar a luz de Ãchú (modo claro)',
    'Cambiar a modo oscuro': 'Cambiar a cielo nocturno (modo oscuro)',
    'Buscar personajes, fechas, lugares o palabras Umbra (Ctrl+K)': 'Indagar voces Umbrá, fechas, personajes o lugares (Ctrl+K)',
    'Abrir Diccionario de la Época': 'Abrir Voces Umbrá y Diccionario de la Época',
    'Diccionario Histórico de la Época (44 términos)': 'Voces Umbrá y Diccionario Histórico (44 términos)'
  };

  // Reemplazos culturales Umbrá aplicados sobre frases largas y texto dinámico
  const UMBRA_PHRASES = [
    ['Anserma en vivo', 'Humbra · Ãchú en vivo'],
    ['Mañana despejada', 'Ãchú despejado (mañana)'],
    ['Tarde soleada', 'Ãchú de tarde (soleada)'],
    ['Mañana lluviosa', 'Dokureima de mañana (lluvia)'],
    ['Tarde lluviosa', 'Dokureima de tarde (lluvia)'],
    ['Noche lluviosa', 'Dokureima nocturna (lluvia)'],
    ['Tierra de Sal', 'Tierra de Ancer (Sal)'],
    ['Abuela de Caldas', 'Tatamá · Abuela de Caldas'],
    ['cuchilla de Umbra', 'loma de Humbra (Umbrá)'],
    ['Cuchilla de Umbra', 'Loma de Humbra (Umbrá)'],
    ['río Risaralda', 'río Cupinga (Risaralda)'],
    ['Río Risaralda', 'Río Cupinga (Risaralda)'],
    ['Cerro Tatamá', 'Cerro Tatamá (Abuela de la Montaña)'],
    ['Cerro Batero', 'Cerro Carambá / Batero'],
    ['Cerro Ingrumá', 'Cerro Ingrumá (Roca Dura)'],
    ['Cerro Tacón', 'Cerro Cauroma / Tacón'],
    ['lengua Umbra', 'lengua Umbrá («de la cordillera»)'],
    ['Lengua Umbra', 'Lengua Umbrá («de la cordillera»)'],
    ['nación Umbra', 'nación Umbrá (de la cordillera)'],
    ['Nación Umbra', 'Nación Umbrá (de la cordillera)'],
    ['Diccionario interactivo activo:', 'Voces Umbrá activas:'],
    ['trueque regional', 'tianguez (trueque regional)'],
    ['el sol ', 'Ãchú (el sol) '],
    [' la sal ', ' Ancer (la sal) ']
  ];

  // Reemplazos dinámicos para cadenas con horas/números en inglés (ej. clima en vivo)
  const EN_DYNAMIC_PHRASES = [
    ['Anserma en vivo', 'Anserma live'],
    ['Hora local', 'Local time'],
    ['Vista simulada', 'Simulated view'],
    ['Mañana despejada', 'Clear morning'],
    ['Mañana nublada', 'Cloudy morning'],
    ['Mañana lluviosa', 'Rainy morning'],
    ['Tormenta eléctrica', 'Thunderstorm'],
    ['Tarde soleada', 'Sunny afternoon'],
    ['Tarde nublada', 'Cloudy afternoon'],
    ['Tarde lluviosa', 'Rainy afternoon'],
    ['Tormenta de tarde', 'Afternoon storm'],
    ['Noche despejada', 'Clear night'],
    ['Noche nublada', 'Cloudy night'],
    ['Noche lluviosa', 'Rainy night'],
    ['Tormenta nocturna', 'Night storm'],
    ['Mostrando ', 'Showing '],
    [' de ', ' of '],
    [' hitos históricos', ' historical milestones'],
    ['Altitud aprox.:', 'Approx. elevation:'],
    ['Ubicación actual:', 'Current location:'],
    ['Clic para ampliar:', 'Click to enlarge:'],
    ['Lámina ', 'Plate '],
    ['¿Cuánto es ', 'What is '],
    ['Diccionario Histórico de la Época', 'Historical Period Dictionary'],
    ['Anserma Histórica', 'Historic Anserma']
  ];

  const EMOJI_PREFIX_RE = /^([\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B50\u2190-\u21FF\u25A0-\u25FF\u2700-\u27BF]+(?:\uFE0F)?\s*)+/u;

  const originalTextMap = new WeakMap();
  const originalAttrMap = new WeakMap();
  const originalBlockHTMLMap = new WeakMap();
  let originalDocTitle = null;

  function norm(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return 'es';
  }

  function lookupEN(clean) {
    const dict = window.ANSERMA_I18N_EN || {};
    if (dict[clean]) return dict[clean];
    // Prueba quitando prefijo de emoji (ej: "🌅 Mañana" -> "🌅 " + dict["Mañana"])
    const m = clean.match(EMOJI_PREFIX_RE);
    if (m) {
      const prefix = m[0];
      const rest = clean.slice(prefix.length).trim();
      if (rest && dict[rest]) return prefix + dict[rest];
    }
    // Prueba quitando flechas finales ("→", "↗", "↑", "←")
    const arrowM = clean.match(/^(.*?)(\s*[→←↑↓↗]+)$/);
    if (arrowM && dict[arrowM[1].trim()]) {
      return dict[arrowM[1].trim()] + arrowM[2];
    }
    // Reemplazos dinámicos (clima en vivo, contadores, etc.)
    let out = clean;
    for (let i = 0; i < EN_DYNAMIC_PHRASES.length; i++) {
      if (out.includes(EN_DYNAMIC_PHRASES[i][0])) {
        out = out.split(EN_DYNAMIC_PHRASES[i][0]).join(EN_DYNAMIC_PHRASES[i][1]);
      }
    }
    return out;
  }

  function lookupUmbra(clean) {
    if (UMBRA_EXACT[clean]) return UMBRA_EXACT[clean];
    const m = clean.match(EMOJI_PREFIX_RE);
    if (m) {
      const prefix = m[0];
      const rest = clean.slice(prefix.length).trim();
      if (rest && UMBRA_EXACT[rest]) return prefix + UMBRA_EXACT[rest];
    }
    let out = clean;
    for (let i = 0; i < UMBRA_PHRASES.length; i++) {
      if (out.includes(UMBRA_PHRASES[i][0])) {
        out = out.split(UMBRA_PHRASES[i][0]).join(UMBRA_PHRASES[i][1]);
      }
    }
    return out;
  }

  function translateValue(raw, lang) {
    if (lang === 'es' || !raw) return raw;
    const clean = norm(raw);
    if (!clean) return raw;
    const translated = lang === 'en' ? lookupEN(clean) : lookupUmbra(clean);
    if (translated === clean) return raw;
    // Preserva espacios iniciales/finales del nodo original
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return lead + translated + trail;
  }

  // Traduce atributos (title/tooltips, placeholder, aria-label)
  function translateAttributes(root, lang) {
    if (!root) return;
    if (originalDocTitle === null) originalDocTitle = document.title;
    document.title = lang === 'es' ? originalDocTitle : translateValue(originalDocTitle, lang);

    const els = root.querySelectorAll('[title], [placeholder], [aria-label]');
    els.forEach((el) => {
      if (el.closest('[data-no-i18n]')) return;
      let saved = originalAttrMap.get(el);
      if (!saved) {
        saved = {};
        ['title', 'placeholder', 'aria-label'].forEach((a) => {
          if (el.hasAttribute(a)) saved[a] = el.getAttribute(a);
        });
        originalAttrMap.set(el, saved);
      }
      Object.keys(saved).forEach((a) => {
        const orig = saved[a];
        const next = lang === 'es' ? orig : translateValue(orig, lang);
        if (el.getAttribute(a) !== next) {
          el.setAttribute(a, next);
        }
      });
    });
  }

  // Traduce bloques con texto enriquecido (ej. <p> con <strong>/<em>/<a> sin perder botones/inputs)
  function translateRichBlocks(root, lang) {
    if (!root) return;
    const dict = window.ANSERMA_I18N_EN || {};
    const blocks = root.querySelectorAll('p, li, figcaption, blockquote, h2, h3, h4');
    blocks.forEach((el) => {
      if (el.closest('[data-no-i18n]')) return;
      // No tocar bloques que contengan controles interactivos o enlaces con lógica compleja
      if (el.querySelector('button, input, select, textarea, svg, img, div, article, section, ul, ol')) return;
      // Solo intervenir si el bloque tiene hijos inline (strong/em/span/a) cuya combinación completa está en el diccionario
      if (!el.children.length) return;

      if (!originalBlockHTMLMap.has(el)) {
        originalBlockHTMLMap.set(el, {
          html: el.innerHTML,
          text: norm(el.textContent)
        });
      }
      const saved = originalBlockHTMLMap.get(el);

      if (lang === 'es') {
        if (el.innerHTML !== saved.html) el.innerHTML = saved.html;
        return;
      }

      if (lang === 'en') {
        const tr = dict[saved.text];
        if (tr && tr !== saved.text) {
          el.textContent = tr;
        }
      } else if (lang === 'umbra') {
        // En Umbrá restauramos primero el HTML con negritas/enlaces y luego el walker aplica las glosas
        if (el.innerHTML !== saved.html) el.innerHTML = saved.html;
      }
    });
  }

  // Traduce todos los nodos de texto individuales (conservando spans de color en h1, botones, SVG, etc.)
  function translateTextNodes(root, lang) {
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
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);

    nodes.forEach((n) => {
      if (!originalTextMap.has(n)) {
        originalTextMap.set(n, n.nodeValue);
      }
      const orig = originalTextMap.get(n);
      const nextVal = lang === 'es' ? orig : translateValue(orig, lang);
      if (n.nodeValue !== nextVal) {
        n.nodeValue = nextVal;
      }
    });
  }

  function applyAllTranslations(lang) {
    translateAttributes(document.body, lang);
    translateRichBlocks(document.body, lang);
    translateTextNodes(document.body, lang);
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
              Integra vocabulario auténtico documentado de la lengua <em>Umbrá</em> («de la cordillera», Rendón &amp; Gelemur 2011) —<em>Humbra</em>, <em>Ancer</em> (sal), <em>Ãchú</em> (sol), <em>Dokureima</em> (aguas/lluvia), <em>Cupinga</em> (río Risaralda), <em>Tatamá</em>, <em>Ingrumá</em>, <em>Tianguez</em> y <em>Mauré</em>— en glosa bilingüe junto al español.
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

  let isApplying = false;

  function setLang(lang) {
    const target = SUPPORTED.includes(lang) ? lang : 'es';
    try { localStorage.setItem(LANG_KEY, target); } catch (_) {}
    document.documentElement.setAttribute('lang', target === 'en' ? 'en' : 'es');
    document.documentElement.setAttribute('data-lang', target);

    isApplying = true;
    try {
      applyAllTranslations(target);
      ensureUmbraBanner(target);
      updateSwitcherUI(target);
    } finally {
      setTimeout(() => { isApplying = false; }, 120);
    }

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

  let observerTimer = null;
  function initDynamicObserver() {
    if (!('MutationObserver' in window)) return;
    const obs = new MutationObserver(() => {
      if (isApplying) return;
      const lang = getLang();
      if (lang === 'es') return;
      clearTimeout(observerTimer);
      observerTimer = setTimeout(() => {
        isApplying = true;
        try {
          applyAllTranslations(lang);
        } finally {
          setTimeout(() => { isApplying = false; }, 80);
        }
      }, 90);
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
