/* ==========================================================================
   ANSERMA HISTÓRICA — Atlas Interactivo Satelital, Relieve y Vista de Época
   Basado en Leaflet (local) + Coordenadas reales de Anserma y el Cauca Medio
   ========================================================================== */

(function () {
  const ANSERMA_CENTER = [5.2296, -75.7878];

  // Polígono aproximado del antiguo Territorio Umbra / Provincia de Anserma
  const UMBRA_POLYGON = [
    [5.54, -75.86], // Cerro Caramanta
    [5.50, -75.60], // Río Arquía / Marmato
    [5.35, -75.62], // Cañón del Cauca norte
    [5.18, -75.66], // Irra / Cauca
    [4.90, -75.88], // La Virginia / Sopinga
    [4.96, -75.98], // Río Cañaveral
    [5.16, -76.05], // Cerro Tatamá (Cordillera Occidental)
    [5.36, -75.96]  // Filo Cordillera Occidental
  ];

  const ATLAS_LAYERS = {
    umbra: {
      title: 'Capa I · Territorio Umbra / Anserma (Prehispánico, hasta 1535)',
      badge: 'Mundo Indígena',
      eraSimLabel: 'Simulación Satelital Prehispánica (~1535): selva andina densa, cerros sagrados y rutas de sal (Ancer)',
      simClass: 'era-sim-umbra',
      center: [5.26, -75.80],
      zoom: 11,
      summary: 'Del Cerro Caramanta y el río Arquía al río Cañaveral, y de la Cordillera Occidental (Tatamá) al cañón del Cauca: 14 parcialidades articuladas por la sal (Ancer), el oro y sus cerros sagrados.',
      legend: [
        { color: '#DFB036', label: 'Cerros Sagrados (Tatamá, Batero, Ingrumá, Tacón)' },
        { color: '#247D5B', label: 'Parcialidades Umbra / Anserma' },
        { color: '#C55236', label: 'Fuentes de Sal (Ancer) y Rutas de Tianguez' },
        { color: '#4A7589', label: 'Frontera con Irras (río Cauca)' }
      ],
      routes: [
        { coords: [[5.4483, -75.6494], [5.3392, -75.7306], [5.2296, -75.7878], [5.1950, -75.7890], [5.1067, -75.9436]], color: '#ECC95C', label: 'Ruta ancestral del Tianguez (Sal, Oro y Mantas)' },
        { coords: [[5.2296, -75.7878], [5.2020, -75.8550], [5.1580, -76.0500]], color: '#52B788', label: 'Corredor ceremonial hacia el Cerro Tatamá' }
      ],
      points: [
        { id: 'loma-umbra', lat: 5.2296, lng: -75.7878, alt: '1.790 m', main: true, color: '#DFB036', shortLabel: 'Loma de Umbra (Anserma)', name: 'Loma de Umbra (Anserma)', sub: 'Centro Ceremonial Funerario · 1.790 m s. n. m.', desc: 'Colina sagrada entre el río Risaralda y la quebrada Cauya. Lugar de bóvedas cacicales (Alto de las Huacas, Guaca Bonga) y dominio del gran cacique Ocuzca.' },
        { id: 'tabuyo', lat: 5.2506, lng: -75.7942, alt: '1.580 m', color: '#247D5B', shortLabel: 'Tabuyo (San Pedro)', name: 'Tabuyo (Vereda San Pedro)', sub: 'Petroglifos y parcialidad Tabuya', desc: 'Hogar de los Tabuyos y sus petroglifos en piedra (espirales, figuras antropo-zoomorfas y piedra piramidal). En 1547 su cacique firmó una histórica denuncia ante la Corona.' },
        { id: 'salados', lat: 5.1950, lng: -75.7890, alt: '1.420 m', color: '#C55236', shortLabel: 'Los Salados (Ancer)', name: 'Cerros de los Salados (Partidas)', sub: 'Manantiales de Ancer (Sal)', desc: 'Fuentes de agua salada evaporada en grandes vasijas de barro al fuego; corazón del comercio regional que dio nombre a la provincia.' },
        { id: 'batero', lat: 5.3392, lng: -75.7306, alt: '2.050 m', color: '#DFB036', shortLabel: 'Cerro Batero', name: 'Cerro Batero / Carambá (Quinchía)', sub: 'Morada de Xixaraca y Michuá', desc: '«Cabeza de Águila», montaña tutelar de los dioses Xixaraca y Michuá. En sus alrededores sobrevivió en secreto la lengua Umbra hasta el siglo XXI.' },
        { id: 'ingruma', lat: 5.4214, lng: -75.7025, alt: '1.783 m', color: '#DFB036', shortLabel: 'Cerro Ingrumá', name: 'Cerro Ingrumá (Riosucio)', sub: '«Roca Dura»', desc: 'Atalaya sagrada del norte de la provincia Umbra, territorio de los pueblos de La Montaña y Pirza.' },
        { id: 'tacon', lat: 5.4483, lng: -75.6494, alt: '1.183 m', color: '#DFB036', shortLabel: 'Cerro Tacón (Supía)', name: 'Cerro Tacón / Cauroma (Supía)', sub: '«El que gobierna»', desc: 'Gran foco alfarero y minero prehispánico, aliado comercial de las parcialidades del valle.' },
        { id: 'tatama', lat: 5.1649, lng: -76.0946, alt: '4.100 m', color: '#DFB036', shortLabel: 'Cerro Tatamá (4.100 m)', name: 'Cerro Tatamá (Cordillera Occidental)', sub: '«Abuela de la Montaña»', desc: 'Límite occidental sagrado (4.100 m s. n. m.), «Sitio de las sepulturas» y frontera natural con los pueblos del Chocó.' },
        { id: 'guarma', lat: 5.2020, lng: -75.8550, alt: '1.150 m', color: '#247D5B', shortLabel: 'Valle de Guarma', name: 'Valle de Guarma (Belén / Risaralda)', sub: 'Parcialidad Guarma', desc: 'Tierras fértiles sobre el río Risaralda donde Robledo haría luego el primer asiento efímero el 15 de agosto de 1539.' },
        { id: 'irra', lat: 5.2856, lng: -75.6672, alt: '790 m', color: '#4A7589', shortLabel: 'Irra (Río Cauca)', name: 'Pueblo de Irra (Cañón del Cauca)', sub: 'Vecinos y rivales de lengua distinta', desc: 'Gobernados por el cacique Cananao sobre el río Cauca; guerreaban periódicamente con los Ansermas según las crónicas de Sarmiento y Robledo.' },
        { id: 'apia', lat: 5.1067, lng: -75.9436, alt: '1.630 m', color: '#247D5B', shortLabel: 'Apía', name: 'Apía Alta y Baja', sub: 'Parcialidades del sur del valle', desc: 'Poblados agrícolas de maíz, yuca y algodón en las laderas que miran al río Risaralda.' }
      ]
    },
    conquista: {
      title: 'Capa II · Expediciones de Conquista y Disputas (1535–1546)',
      badge: 'Choque de Culturas',
      eraSimLabel: 'Simulación Satelital s. XVI (1535–1546): rutas de Robledo, Vadillo y Cieza sobre la cordillera real',
      simClass: 'era-sim-conquista',
      center: [5.18, -75.72],
      zoom: 10,
      summary: 'De Cali a la Loma de Pozo y Antioquia: las rutas reales de Belalcázar (1536), Vadillo y Cieza de León (1538) y Jorge Robledo (1539–1546), haciendo de Anserma la ciudad madre del Occidente.',
      legend: [
        { color: '#C55236', label: 'Expedición fundacional de Jorge Robledo (1539)' },
        { color: '#DFB036', label: 'Expansión desde Anserma a Cartago, Pozo y Antioquia (1540–41)' },
        { color: '#6793A6', label: 'Descenso famélico de Juan Vadillo y Cieza de León (1538)' }
      ],
      routes: [
        { coords: [[4.7464, -75.9117], [4.8997, -75.8825], [5.0631, -75.8736], [5.2020, -75.8550], [5.2296, -75.7878]], color: '#C55236', label: 'Ruta de Robledo desde Cali y Gorrones hasta Guarma y Loma Umbra (jul–sep 1539)' },
        { coords: [[5.2296, -75.7878], [5.2856, -75.6672], [5.5275, -75.4600]], color: '#ECC95C', label: 'Campaña a Irra, Carrapa y Loma de Pozo (1540–1546)' },
        { coords: [[5.2296, -75.7878], [5.05, -75.74], [4.8133, -75.6961]], color: '#DFB036', label: 'Marcha para fundar San Jorge de Cartago (hoy Pereira, 9 ago 1540)' },
        { coords: [[5.62, -75.85], [5.4214, -75.7025], [5.3392, -75.7306], [5.2296, -75.7878]], color: '#94B6C4', label: 'Ruta de Juan Vadillo y Pedro Cieza de León desde Caramanta (1538)' }
      ],
      points: [
        { id: 'guarma-1539', lat: 5.2020, lng: -75.8550, alt: '1.150 m', color: '#C55236', shortLabel: 'Guarma (15 ago 1539)', name: 'Guarma · 15 de agosto de 1539', sub: 'Primera Misa y 1.ª Fundación', desc: 'Fray Martín de Robledo oficia la primera misa del Gran Caldas y Jorge Robledo funda Santa Ana de los Caballeros. Primeros alcaldes: Suero de Nava y Martín de Amoroto.' },
        { id: 'anserma-1539', lat: 5.2296, lng: -75.7878, alt: '1.790 m', main: true, color: '#C55236', shortLabel: 'Santa Ana / Ancerma', name: 'Santa Ana / Villa de Ancerma (sep 1539)', sub: 'Asiento definitivo en la Loma Umbra', desc: 'Cuatro leguas adelante de Guarma, orientada norte-sur. Desde esta colina estratégica Robledo observaba todo el valle con catalejo y despachó las expediciones hacia Cartago y Antioquia.' },
        { id: 'chatapa', lat: 5.2150, lng: -75.8150, alt: '1.350 m', color: '#863220', shortLabel: 'Chátapa (Tucarma)', name: 'Chátapa · Noviembre de 1540', sub: 'Martirio del Cacique Tucarma', desc: 'Territorio del joven cacique Tucarma (20 años), ahorcado por orden de Robledo tras encabezar alzamientos indígenas contra la ocupación.' },
        { id: 'cartago-1540', lat: 4.8133, lng: -75.6961, alt: '1.411 m', color: '#DFB036', shortLabel: 'Cartago Antigua (1540)', name: 'San Jorge de Cartago (hoy Pereira)', sub: 'Fundada 9 de agosto de 1540', desc: 'Fundada por Robledo en el valle del Otún (Quimbaya) partiendo desde Anserma; en 1691 se trasladaría a su sitio actual en el Valle del Cauca.' },
        { id: 'pozo-1546', lat: 5.5275, lng: -75.4600, alt: '1.819 m', color: '#6C291C', shortLabel: 'Loma de Pozo (1546)', name: 'Loma de Pozo (actual Pácora)', sub: 'Ejecución de Robledo · 5 oct 1546', desc: 'En 1540 los guerreros Pozo hirieron a Robledo; seis años después, Belalcázar lo capturó aquí y lo ejecutó por garrote junto a tres capitanes.' },
        { id: 'irra-1540', lat: 5.2856, lng: -75.6672, alt: '790 m', color: '#4A7589', shortLabel: 'Paso de Irra (Cananao)', name: 'Paso de Irra (Cacique Cananao)', sub: 'Cruce del río Cauca · Marzo 1540', desc: 'El cacique Cananao recibió a Robledo con una corona de oro antes del cruce hacia Carrapa, Pícara y Pozo.' }
      ]
    },
    colonia: {
      title: 'Capa III · Provincia Colonial, Minas Afro y Traslado de 1722 (1550–1810)',
      badge: 'Oro, Esclavitud y Dualidad',
      eraSimLabel: 'Simulación Satelital Colonial (1550–1793): Camino Real, triángulo minero afro y traslado a Ansermanuevo (1722)',
      simClass: 'era-sim-colonia',
      center: [5.14, -75.79],
      zoom: 10,
      summary: 'La Casa de Fundición de Anserma, el eje esclavista minero Quiebralomo–Supía–Marmato, los resguardos de 1627 y la dramática mudanza del Cabildo hacia Ansermanuevo (1722).',
      legend: [
        { color: '#DFB036', label: 'Camino Real de Occidente y eje aurífero' },
        { color: '#C55236', label: 'Traslado de Cartago (1691) y Anserma (1722) al Valle' },
        { color: '#247D5B', label: 'Resguardos Indígenas (Visita Lesmes de Espinosa, 1627)' }
      ],
      routes: [
        { coords: [[5.4750, -75.5992], [5.4483, -75.6494], [5.4214, -75.7025], [5.3392, -75.7306], [5.2296, -75.7878], [5.1642, -75.7681], [4.9964, -75.8136], [4.8997, -75.8825]], color: '#ECC95C', label: 'Camino Real de Occidente (Marmato–Supía–Anserma–La Virginia)' },
        { coords: [[5.2296, -75.7878], [5.0631, -75.8736], [4.8997, -75.8825], [4.7975, -75.9936]], color: '#C55236', label: 'Traslado de cabildo, archivos y campanas a Ansermanuevo (1722–1723)' },
        { coords: [[4.8133, -75.6961], [4.7464, -75.9117]], color: '#DF7154', label: 'Traslado de San Jorge de Cartago al río de La Vieja (1691)' }
      ],
      points: [
        { id: 'anserma-viejo', lat: 5.2296, lng: -75.7878, alt: '1.790 m', main: true, color: '#DFB036', shortLabel: 'Anserma Viejo', name: 'Anserma Viejo (Santa Bárbara)', sub: 'Persistió pese al traslado de 1722', desc: 'Entre 1559 y 1589 tuvo Casa de Fundición y >1.000 esclavos negros (70.000 pesos de oro/año). Tras 1722 sobrevivió como aldea mestiza e indígena (414 adultos en 1793). Consagrada a Santa Bárbara en 1750.' },
        { id: 'resguardo-tabuya', lat: 5.2506, lng: -75.7942, alt: '1.580 m', color: '#247D5B', shortLabel: 'Resguardo Tabuya (1627)', name: 'Resguardo de Tabuya y Convento San Luis', sub: 'Convento 1572 · Resguardo 6 mar 1627', desc: 'Lesmes de Espinosa congregó aquí a 166 indios útiles (cacique Bartolo Tabarquino). En esta zona estuvo probablemente el Convento Franciscano de San Luis (1572–1777).' },
        { id: 'quiebralomo', lat: 5.4214, lng: -75.7025, alt: '1.783 m', color: '#863220', shortLabel: 'Quiebralomo / La Montaña', name: 'Quiebralomo y La Montaña (Riosucio)', sub: 'Real de Minas Afro y Resguardo Indígena', desc: 'Dos comunidades vecinas en conflicto secular: Quiebralomo (cuadrillas africanas esclavizadas, mulatos y blancos) y La Montaña (resguardo Umbra de 1627).' },
        { id: 'marmato-supia', lat: 5.4750, lng: -75.5992, alt: '1.310 m', color: '#DFB036', shortLabel: 'Marmato y Supía', name: 'Marmato y Vega de Supía', sub: 'Corazón minero esclavista (ss. XVII–XVIII)', desc: 'Absorbieron el relevo aurífero de la provincia con cuadrillas de naciones Mina, Congo, Angola y Carabalí, más comunidades de negros libres y mazamorreros.' },
        { id: 'ansermanuevo-1722', lat: 4.7975, lng: -75.9936, alt: '1.035 m', color: '#C55236', shortLabel: 'Ansermanuevo (1722)', name: 'Ansermanuevo (Valle del Cauca)', sub: 'Receptora del traslado (1722–1723)', desc: 'Recibió el título colonial de Santa Ana de los Caballeros, los archivos, el rollo y las familias pudientes que buscaron ganadería y comercio en el norte vallecaucano.' },
        { id: 'cartago-nueva', lat: 4.7464, lng: -75.9117, alt: '917 m', color: '#4A7589', shortLabel: 'Cartago (1691)', name: 'Cartago (trasladada en 1691)', sub: 'Nuevo eje hacia Popayán y el Quindío', desc: 'Al mudarse desde el valle del Otún en 1691, desplazó el polo comercial hacia el sur y precipitó el traslado de Anserma.' }
      ]
    },
    siglo19: {
      title: 'Capa IV · Colonización, Viajeros Europeos y Guerras Civiles (1819–1905)',
      badge: 'Refundación y Café',
      eraSimLabel: 'Simulación Satelital s. XIX (1819–1905): frentes colonizadores, Comisión Corográfica y creación de Caldas',
      simClass: 'era-sim-siglo19',
      center: [5.21, -75.72],
      zoom: 10,
      summary: 'Choque y abrazo de la colonización antioqueña y caucana sobre la Cuchilla de Todos los Santos, expediciones de Boussingault (1825) y Codazzi (1852), batallas de 1877 y 1900, y nacimiento de Caldas (1905).',
      legend: [
        { color: '#247D5B', label: 'Oleada de colonos antioqueños (suroeste paisa)' },
        { color: '#4A7589', label: 'Corredor caucano (Popayán–La Virginia–Riosucio)' },
        { color: '#C55236', label: 'Escenarios de Guerras Civiles (1877 y 1900)' }
      ],
      routes: [
        { coords: [[5.54, -75.86], [5.3175, -75.7989], [5.2008, -75.8692], [5.2296, -75.7878]], color: '#52B788', label: 'Avance de colonos antioqueños (Sonsón, Jardín, Támesis, Belén)' },
        { coords: [[4.7975, -75.9936], [4.8997, -75.8825], [4.9964, -75.8136], [5.1642, -75.7681], [5.2296, -75.7878]], color: '#6793A6', label: 'Corredor caucano por la Cuchilla de Todos los Santos' },
        { coords: [[5.2296, -75.7878], [5.18, -75.65], [5.0689, -75.5174]], color: '#ECC95C', label: 'Camino a Manizales (1870) y eje del Departamento de Caldas (1905)' }
      ],
      points: [
        { id: 'anserma-1882', lat: 5.2296, lng: -75.7878, alt: '1.790 m', main: true, color: '#247D5B', shortLabel: 'Anserma (1882)', name: 'Anserma · Refundación (7 dic 1882)', sub: 'Municipio del Estado del Cauca · Primer café (1880)', desc: 'Colonos antioqueños (finqueros/arrieros) y familias caucanas (comercio/administración) junto a inmigrantes sajones (Eastman, Branch, Costain, Nicholls) refundan el municipio.' },
        { id: 'la-pradera-1900', lat: 5.2490, lng: -75.7860, alt: '1.760 m', color: '#C55236', shortLabel: 'La Pradera (1900)', name: 'La Pradera · 7 de enero de 1900', sub: 'Combate de la Guerra de los Mil Días', desc: 'El Cnel. José María Rincón detiene una columna liberal venida del Chocó y perdona a los prisioneros; en cercanías, guerrillas de Quinchía emboscan fuerzas de Riosucio.' },
        { id: 'batero-1877', lat: 5.3392, lng: -75.7306, alt: '2.050 m', color: '#C55236', shortLabel: 'Cerro Batero (1877)', name: 'Cerro Batero (Quinchía) · 1877', sub: 'Batalla de la Guerra Civil de 1876–77', desc: 'Derrota de las tropas conservadoras de Sergio Arboleda frente a las fuerzas liberales del Gral. Eliseo Payán, quien luego incentivaría el café en 1879.' },
        { id: 'riosucio-1819', lat: 5.4214, lng: -75.7025, alt: '1.783 m', color: '#4A7589', shortLabel: 'Riosucio (1819)', name: 'Riosucio (Fundada 7 ago 1819)', sub: 'Baluarte caucano y minero', desc: 'Unión de Quiebralomo y La Montaña el mismo día de Boyacá; sede de las incursiones científicas de Boussingault y Agustín Codazzi.' },
        { id: 'marmato-1825', lat: 5.4750, lng: -75.5992, alt: '1.310 m', color: '#DFB036', shortLabel: 'Marmato (Boussingault)', name: 'Marmato y Supía (1825–1852)', sub: 'Boussingault, Comisión Corográfica y minería inglesa', desc: 'Base de ingenieros franceses, alemanes, suecos e ingleses contratados por la República y la Colombian Mining Association.' },
        { id: 'manizales-1905', lat: 5.0689, lng: -75.5174, alt: '2.150 m', color: '#DFB036', shortLabel: 'Manizales (Caldas 1905)', name: 'Manizales (Capital de Caldas, 1905)', sub: 'Nueva capital departamental', desc: 'Conectada a Anserma por el camino abierto en 1870; en 1905 ambos municipios se integran en el naciente Departamento de Caldas.' },
        { id: 'virginia-1882', lat: 4.8997, lng: -75.8825, alt: '899 m', color: '#4A7589', shortLabel: 'La Virginia (1882)', name: 'La Virginia / Sopinga (1882)', sub: 'Puerto fluvial sobre el río Cauca', desc: 'Camino abierto en 1882; puerto por donde llegaban mercancías, correo, pianos y en 1928 las campanas italianas de Santa Bárbara.' }
      ]
    },
    moderno: {
      title: 'Capa V · Anserma Contemporánea y Occidente Próspero (1966–2026)',
      badge: 'Patrimonio UNESCO',
      eraSimLabel: 'Vista Satelital Actual (2026): Troncal de Occidente, Paisaje Cultural Cafetero UNESCO y Bajo Occidente',
      simClass: 'era-sim-moderno',
      center: [5.15, -75.76],
      zoom: 10,
      summary: 'Anserma ratifica su permanencia en Caldas (1965), ingresa al Paisaje Cultural Cafetero UNESCO (2011) y se consolida como «La Abuela de Caldas» y «Capital Nacional de la Seda».',
      legend: [
        { color: '#247D5B', label: 'Troncal de Occidente y conectividad regional' },
        { color: '#DFB036', label: 'Municipios del Paisaje Cultural Cafetero (UNESCO 2011)' },
        { color: '#4A7589', label: 'Nodos metropolitanos vecinos (Pereira y Manizales)' }
      ],
      routes: [
        { coords: [[5.4214, -75.7025], [5.3392, -75.7306], [5.2296, -75.7878], [5.0631, -75.8736], [4.8997, -75.8825], [4.8133, -75.6961]], color: '#52B788', label: 'Troncal de Occidente (Riosucio–Anserma–Viterbo–La Virginia–Pereira)' },
        { coords: [[5.2296, -75.7878], [5.1642, -75.7681], [5.0689, -75.5174]], color: '#ECC95C', label: 'Conexión Bajo Occidente – Manizales' }
      ],
      points: [
        { id: 'anserma-hoy', lat: 5.2296, lng: -75.7878, alt: '1.790 m', main: true, color: '#247D5B', shortLabel: 'Anserma · Abuela de Caldas', name: 'Anserma · La Abuela de Caldas (2026)', sub: '1.790 m s. n. m. · ~35.500 hab. · UNESCO PCCC', desc: 'Capital Nacional de la Seda, epicentro del Teatro Experimental de Anserma (TEAN), cafés especiales, Templo de Santa Bárbara en ladrillo a la vista y Mirador de Cristo Rey.' },
        { id: 'risaralda-sanjose', lat: 5.1642, lng: -75.7681, alt: '1.743 m', color: '#DFB036', shortLabel: 'Risaralda / San José', name: 'Risaralda, San José y Belalcázar', sub: 'Bajo Occidente de Caldas (PCCC)', desc: 'Corredor cafetero y miradores sobre los valles del Risaralda y del Cauca; unidos por historia común con Anserma.' },
        { id: 'viterbo', lat: 5.0631, lng: -75.8736, alt: '998 m', color: '#247D5B', shortLabel: 'Viterbo', name: 'Viterbo (Caldas)', sub: 'Puerta del Valle del Risaralda', desc: 'Municipio vecino en el valle cálido del río Risaralda, clave en la integración del Bajo Occidente caldense.' },
        { id: 'belen-quinchia-hoy', lat: 5.2008, lng: -75.8692, alt: '1.525 m', color: '#DFB036', shortLabel: 'Belén de Umbría', name: 'Belén de Umbría, Guática y Quinchía', sub: 'Occidente de Risaralda (1966)', desc: 'Desde la creación de Risaralda en 1966 pertenecen al departamento vecino, conservando profundos lazos comerciales, familiares y culturales con Anserma.' },
        { id: 'riosucio-hoy', lat: 5.4214, lng: -75.7025, alt: '1.783 m', color: '#DFB036', shortLabel: 'Riosucio / Supía', name: 'Riosucio, Supía y Marmato', sub: 'Alto Occidente de Caldas', desc: 'Patrimonio minero, resguardos indígenas vivos (Escopetera y Pirza, Cañamomo y Lomaprieta, La Montaña) y Carnaval de Riosucio.' },
        { id: 'pereira-hoy', lat: 4.8133, lng: -75.6961, alt: '1.411 m', color: '#4A7589', shortLabel: 'Pereira', name: 'Pereira (Capital de Risaralda)', sub: 'Polo metropolitano del Eje Cafetero', desc: 'Situada sobre el primer asiento de Cartago (1540); principal nodo aeroportuario y comercial al sur de Anserma.' },
        { id: 'manizales-hoy', lat: 5.0689, lng: -75.5174, alt: '2.150 m', color: '#4A7589', shortLabel: 'Manizales', name: 'Manizales (Capital de Caldas)', sub: 'Sede departamental y universitaria', desc: 'Universidad de Caldas (cuna de las 5 Cartillas de Luis Gabriel Montoya) y capital del departamento al que Anserma pertenece desde 1905.' }
      ]
    }
  };

  function initLeafletAtlas() {
    const mapEl = document.getElementById('anserma-leaflet-map');
    if (!mapEl || typeof L === 'undefined') return;

    const map = L.map(mapEl, {
      center: ANSERMA_CENTER,
      zoom: 11,
      zoomControl: false, // Usamos controles propios elegantes en la esquina
      attributionControl: true
    });

    // 3 mapas base reales: Satelital, Relieve/Altura y Satelital de la Época
    const tileSatellite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 18, attribution: 'Imágenes satelitales &copy; Esri, Maxar, Earthstar Geographics' }
    );

    const tileLabelsOverlay = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 18, opacity: 0.85, attribution: '' }
    );

    const tileTopo = L.tileLayer(
      'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      { maxZoom: 17, attribution: 'Relieve y altura &copy; OpenTopoMap (CC-BY-SA) &middot; OpenStreetMap' }
    );

    // Iniciamos en Satelital + etiquetas actuales para ubicación inmediata
    let currentBasemap = 'satellite';
    let showLabels = true;
    let showRoutes = true;
    let showTerritory = true;
    let currentEraKey = 'umbra';

    tileSatellite.addTo(map);
    tileLabelsOverlay.addTo(map);

    const territoryGroup = L.layerGroup().addTo(map);
    const routesGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    // Polígono del Territorio Umbra / Provincia de Anserma (doble trazo para alto contraste en Relieve y Satelital)
    const umbraPolyHalo = L.polygon(UMBRA_POLYGON, {
      color: '#1C130D',
      weight: 5.5,
      opacity: 0.72,
      fill: false,
      interactive: false
    });
    const umbraPoly = L.polygon(UMBRA_POLYGON, {
      color: '#F4DF95',
      weight: 2.6,
      dashArray: '8 6',
      fillColor: '#C88D22',
      fillOpacity: 0.14
    }).bindTooltip('Antigua Provincia de Anserma / Territorio Umbra', { sticky: true });
    territoryGroup.addLayer(umbraPolyHalo);
    territoryGroup.addLayer(umbraPoly);

    // Referencias DOM
    const layerTitle = document.getElementById('atlas-layer-title');
    const layerBadge = document.getElementById('atlas-layer-badge');
    const layerSummary = document.getElementById('atlas-layer-summary');
    const legendBox = document.getElementById('atlas-legend');
    const detailCard = document.getElementById('atlas-detail-card');
    const simBanner = document.getElementById('atlas-sim-banner');
    const coordsReadout = document.getElementById('atlas-coords-readout');
    const eraButtons = document.querySelectorAll('[data-atlas-layer]');
    const basemapButtons = document.querySelectorAll('[data-basemap]');

    // =========================================================================
    // RADAR DE UBICACIÓN EN COLOMBIA (Minimapa Leaflet sincronizado)
    // =========================================================================
    const radarEl = document.getElementById('atlas-colombia-radar');
    const radarBody = document.getElementById('atlas-radar-body');
    const radarToggle = document.getElementById('atlas-radar-toggle');
    const radarCaption = document.getElementById('atlas-radar-caption');
    const radarCard = document.getElementById('atlas-radar-card');

    let radarMap = null;
    let radarPingMarker = null;
    let radarViewportBox = null;

    if (radarEl) {
      radarMap = L.map(radarEl, {
        center: [4.55, -73.85],
        zoom: 4.3,
        zoomSnap: 0.1,
        minZoom: 4,
        maxZoom: 5,
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        tap: false
      });

      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 6 }
      ).addTo(radarMap);

      const radarIcon = L.divIcon({
        className: 'radar-ping-wrapper',
        html: '<div class="radar-ping-marker"><span class="radar-ring"></span><span class="radar-ring radar-ring-2"></span><span class="radar-dot"></span></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      radarPingMarker = L.marker(ANSERMA_CENTER, { icon: radarIcon, interactive: false }).addTo(radarMap);

      radarViewportBox = L.rectangle(map.getBounds(), {
        color: '#C55236',
        weight: 1.8,
        fillColor: '#DFB036',
        fillOpacity: 0.25,
        interactive: false
      }).addTo(radarMap);

      // Al hacer clic en el radar, centrar el mapa principal en esa zona
      radarMap.on('click', (e) => {
        map.panTo(e.latlng, { animate: true, duration: 0.6 });
      });

      map.on('moveend zoomend', () => {
        if (radarViewportBox) {
          radarViewportBox.setBounds(map.getBounds());
        }
      });

      // En pantallas muy pequeñas iniciamos contraído para no tapar el mapa
      if (window.innerWidth < 640 && radarBody && radarToggle && radarCard) {
        radarBody.classList.add('hidden');
        radarCard.classList.add('is-collapsed');
        radarToggle.textContent = '+';
        radarToggle.setAttribute('aria-expanded', 'false');
      }

      if (radarToggle && radarBody && radarCard) {
        radarToggle.addEventListener('click', () => {
          const collapsed = radarBody.classList.toggle('hidden');
          radarCard.classList.toggle('is-collapsed', collapsed);
          radarToggle.textContent = collapsed ? '+' : '−';
          radarToggle.setAttribute('aria-expanded', String(!collapsed));
          if (!collapsed && radarMap) {
            setTimeout(() => radarMap.invalidateSize(), 60);
          }
        });
      }
    }

    function updateColombiaRadar(lat, lng, label) {
      if (radarPingMarker) {
        radarPingMarker.setLatLng([lat, lng]);
      }
      if (radarCaption && label) {
        radarCaption.textContent = label;
      }
      if (radarViewportBox) {
        radarViewportBox.setBounds(map.getBounds());
      }
    }

    function applyBasemapMode(mode) {
      currentBasemap = mode;
      basemapButtons.forEach((b) => {
        const active = b.getAttribute('data-basemap') === mode;
        b.classList.toggle('bg-cafetal-700', active);
        b.classList.toggle('text-pergamino-50', active);
        b.classList.toggle('bg-pergamino-50/90', !active);
        b.classList.toggle('text-tinta-800', !active);
      });

      mapEl.classList.remove('era-sim-umbra', 'era-sim-conquista', 'era-sim-colonia', 'era-sim-siglo19', 'era-sim-moderno');

      if (map.hasLayer(tileSatellite)) map.removeLayer(tileSatellite);
      if (map.hasLayer(tileTopo)) map.removeLayer(tileTopo);
      if (map.hasLayer(tileLabelsOverlay)) map.removeLayer(tileLabelsOverlay);

      const era = ATLAS_LAYERS[currentEraKey];

      if (mode === 'satellite') {
        tileSatellite.addTo(map);
        if (showLabels) tileLabelsOverlay.addTo(map);
        umbraPoly.setStyle({ color: '#F4DF95', fillColor: '#C88D22', fillOpacity: 0.14 });
        if (simBanner) simBanner.classList.add('hidden');
      } else if (mode === 'topo') {
        tileTopo.addTo(map);
        // En Relieve y Altura usamos un color más profundo para contrastar sobre el mapa beige
        umbraPoly.setStyle({ color: '#B4321E', fillColor: '#A53F28', fillOpacity: 0.12 });
        if (simBanner) simBanner.classList.add('hidden');
      } else if (mode === 'historical') {
        tileSatellite.addTo(map);
        mapEl.classList.add(era.simClass);
        umbraPoly.setStyle({ color: '#F4DF95', fillColor: '#C88D22', fillOpacity: 0.16 });
        // En vista de época ocultamos nombres de vías modernas salvo que el usuario los active
        if (showLabels && currentEraKey === 'moderno') tileLabelsOverlay.addTo(map);
        if (simBanner) {
          simBanner.textContent = era.eraSimLabel;
          simBanner.classList.remove('hidden');
        }
      }
    }

    function resolveWikiForPoint(pt) {
      const mapIds = {
        'loma-umbra': 'https://es.wikipedia.org/wiki/Anserma',
        'tabuyo': 'https://es.wikipedia.org/wiki/Anserma',
        'salados': 'https://es.wikipedia.org/wiki/Anserma',
        'batero': 'https://es.wikipedia.org/wiki/Quinch%C3%ADa',
        'ingruma': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
        'tacon': 'https://es.wikipedia.org/wiki/Sup%C3%ADa',
        'tatama': 'https://es.wikipedia.org/wiki/Parque_nacional_natural_Tatam%C3%A1',
        'guarma': 'https://es.wikipedia.org/wiki/Bel%C3%A9n_de_Umbr%C3%ADa',
        'irra': 'https://es.wikipedia.org/wiki/R%C3%ADo_Cauca',
        'apia': 'https://es.wikipedia.org/wiki/Ap%C3%ADa',
        'guarma-1539': 'https://es.wikipedia.org/wiki/Bel%C3%A9n_de_Umbr%C3%ADa',
        'anserma-1539': 'https://es.wikipedia.org/wiki/Anserma',
        'chatapa': 'https://es.wikipedia.org/wiki/Anserma',
        'cartago-1540': 'https://es.wikipedia.org/wiki/Pereira',
        'pozo-1546': 'https://es.wikipedia.org/wiki/P%C3%A1cora',
        'irra-1540': 'https://es.wikipedia.org/wiki/R%C3%ADo_Cauca',
        'anserma-viejo': 'https://es.wikipedia.org/wiki/Anserma',
        'resguardo-tabuya': 'https://es.wikipedia.org/wiki/Anserma',
        'quiebralomo': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
        'marmato-supia': 'https://es.wikipedia.org/wiki/Marmato',
        'ansermanuevo-1722': 'https://es.wikipedia.org/wiki/Ansermanuevo',
        'cartago-nueva': 'https://es.wikipedia.org/wiki/Cartago_(Valle_del_Cauca)',
        'anserma-1882': 'https://es.wikipedia.org/wiki/Anserma',
        'la-pradera-1900': 'https://es.wikipedia.org/wiki/Anserma',
        'batero-1877': 'https://es.wikipedia.org/wiki/Quinch%C3%ADa',
        'riosucio-1819': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
        'marmato-1825': 'https://es.wikipedia.org/wiki/Marmato',
        'manizales-1905': 'https://es.wikipedia.org/wiki/Manizales',
        'virginia-1882': 'https://es.wikipedia.org/wiki/La_Virginia',
        'anserma-hoy': 'https://es.wikipedia.org/wiki/Anserma',
        'risaralda-sanjose': 'https://es.wikipedia.org/wiki/Risaralda_(Caldas)',
        'viterbo': 'https://es.wikipedia.org/wiki/Viterbo_(Caldas)',
        'belen-quinchia-hoy': 'https://es.wikipedia.org/wiki/Bel%C3%A9n_de_Umbr%C3%ADa',
        'riosucio-hoy': 'https://es.wikipedia.org/wiki/Riosucio_(Caldas)',
        'pereira-hoy': 'https://es.wikipedia.org/wiki/Pereira',
        'manizales-hoy': 'https://es.wikipedia.org/wiki/Manizales'
      };
      return pt.wikiUrl || mapIds[pt.id] || 'https://es.wikipedia.org/wiki/Anserma';
    }

    function resolveMapsUrl(pt) {
      const placeQueries = {
        'loma-umbra': 'Anserma, Caldas, Colombia',
        'tabuyo': 'Vereda San Pedro, Anserma, Caldas, Colombia',
        'salados': `${pt.lat},${pt.lng}`,
        'batero': 'Cerro Batero, Quinchía, Risaralda, Colombia',
        'ingruma': 'Cerro Ingrumá, Riosucio, Caldas, Colombia',
        'tacon': 'Supía, Caldas, Colombia',
        'tatama': 'Cerro Tatamá, Colombia',
        'guarma': 'Belén de Umbría, Risaralda, Colombia',
        'irra': 'Irra, Quinchía, Risaralda, Colombia',
        'apia': 'Apía, Risaralda, Colombia',
        'guarma-1539': 'Belén de Umbría, Risaralda, Colombia',
        'anserma-1539': 'Parque Jorge Robledo, Anserma, Caldas, Colombia',
        'chatapa': `${pt.lat},${pt.lng}`,
        'cartago-1540': 'Pereira, Risaralda, Colombia',
        'pozo-1546': 'Pácora, Caldas, Colombia',
        'irra-1540': 'Irra, Quinchía, Risaralda, Colombia',
        'anserma-viejo': 'Parroquia Santa Bárbara, Anserma, Caldas, Colombia',
        'resguardo-tabuya': 'Vereda San Pedro, Anserma, Caldas, Colombia',
        'quiebralomo': 'Riosucio, Caldas, Colombia',
        'marmato-supia': 'Marmato, Caldas, Colombia',
        'ansermanuevo-1722': 'Ansermanuevo, Valle del Cauca, Colombia',
        'cartago-nueva': 'Cartago, Valle del Cauca, Colombia',
        'anserma-1882': 'Anserma, Caldas, Colombia',
        'la-pradera-1900': 'Anserma, Caldas, Colombia',
        'batero-1877': 'Cerro Batero, Quinchía, Risaralda, Colombia',
        'riosucio-1819': 'Riosucio, Caldas, Colombia',
        'marmato-1825': 'Marmato, Caldas, Colombia',
        'manizales-1905': 'Manizales, Caldas, Colombia',
        'virginia-1882': 'La Virginia, Risaralda, Colombia',
        'anserma-hoy': 'Anserma, Caldas, Colombia',
        'risaralda-sanjose': 'Risaralda, Caldas, Colombia',
        'viterbo': 'Viterbo, Caldas, Colombia',
        'belen-quinchia-hoy': 'Belén de Umbría, Risaralda, Colombia',
        'riosucio-hoy': 'Riosucio, Caldas, Colombia',
        'pereira-hoy': 'Pereira, Risaralda, Colombia',
        'manizales-hoy': 'Manizales, Caldas, Colombia'
      };
      const q = pt.mapsQuery || placeQueries[pt.id] || `${pt.lat},${pt.lng}`;
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    }

    function showPointDetail(pt, layerObj) {
      if (!detailCard) return;
      updateColombiaRadar(pt.lat, pt.lng, pt.shortLabel || pt.name);
      const wikiUrl = resolveWikiForPoint(pt);
      const mapsUrl = resolveMapsUrl(pt);
      detailCard.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-oro-100 text-oro-800 border border-oro-300 mb-2">${layerObj.badge}</span>
            <h4 class="font-serif font-bold text-xl text-tinta-900">${pt.name}</h4>
            <p class="text-xs font-semibold text-cafetal-700 mt-0.5">${pt.sub}</p>
          </div>
          <span class="w-4 h-4 rounded-full shrink-0 mt-1 border-2 border-white shadow" style="background:${pt.color}"></span>
        </div>
        <p class="text-sm text-tinta-700 leading-relaxed mt-3">${pt.desc}</p>
        <div class="mt-4 pt-3 border-t border-pergamino-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-tinta-500">
          <span class="font-mono font-semibold text-cafetal-800">Altitud aprox.: ${pt.alt}</span>
          <span class="font-mono">${pt.lat.toFixed(4)}° N, ${Math.abs(pt.lng).toFixed(4)}° O</span>
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          <a href="${wikiUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cafetal-700 hover:bg-cafetal-800 text-pergamino-50 text-xs font-semibold transition-colors">
            <span>Wikipedia</span>
            <span>&#8599;</span>
          </a>
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-oro-500 hover:bg-oro-600 text-tinta-900 text-xs font-bold transition-colors">
            <span>Ver en Google Maps</span>
            <span>&#8599;</span>
          </a>
        </div>
      `;
    }

    function renderEra(key) {
      const layer = ATLAS_LAYERS[key];
      if (!layer) return;
      currentEraKey = key;

      eraButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-atlas-layer') === key));
      if (layerTitle) layerTitle.textContent = layer.title;
      if (layerBadge) layerBadge.textContent = layer.badge;
      if (layerSummary) layerSummary.textContent = layer.summary;

      if (legendBox) {
        legendBox.innerHTML = layer.legend.map((item) => `
          <div class="flex items-center gap-2 text-xs text-tinta-700">
            <span class="w-3 h-3 rounded-full shrink-0" style="background:${item.color}"></span>
            <span>${item.label}</span>
          </div>
        `).join('');
      }

      // Actualizar rutas históricas con halo oscuro de alto contraste (visibles en Relieve y Satelital)
      routesGroup.clearLayers();
      layer.routes.forEach((r) => {
        L.polyline(r.coords, { color: '#1A120C', weight: 7.5, opacity: 0.82, lineCap: 'round', lineJoin: 'round' }).addTo(routesGroup);
        L.polyline(r.coords, { color: r.color, weight: 3.4, opacity: 1, className: 'leaflet-route-animated', lineCap: 'round', lineJoin: 'round' })
          .bindTooltip(r.label, { sticky: true })
          .addTo(routesGroup);
      });
      if (showRoutes && !map.hasLayer(routesGroup)) routesGroup.addTo(map);

      // Actualizar marcadores con coordenadas reales
      markersGroup.clearLayers();
      const markerEls = [];

      layer.points.forEach((pt, idx) => {
        const icon = L.divIcon({
          className: 'anserma-pin-wrapper',
          html: `
            <div class="anserma-pin ${pt.main ? 'is-main' : ''} ${idx === 0 ? 'is-active' : ''}" data-pin-idx="${idx}">
              <div class="anserma-pin-dot" style="background:${pt.color}"></div>
              <div class="anserma-pin-label">${pt.shortLabel}</div>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const m = L.marker([pt.lat, pt.lng], { icon, title: pt.name, alt: pt.name }).addTo(markersGroup);
        m.on('click', () => {
          markerEls.forEach((el) => el && el.classList.remove('is-active'));
          const pinDom = m.getElement() && m.getElement().querySelector('.anserma-pin');
          if (pinDom) pinDom.classList.add('is-active');
          showPointDetail(pt, layer);
          map.panTo([pt.lat, pt.lng], { animate: true, duration: 0.5 });
        });
        m.on('add', () => {
          const pinDom = m.getElement() && m.getElement().querySelector('.anserma-pin');
          markerEls[idx] = pinDom;
        });
      });

      // Ajustar vista a la capa suavemente
      map.setView(layer.center, layer.zoom, { animate: true });

      if (currentBasemap === 'historical') {
        applyBasemapMode('historical');
      }

      if (layer.points.length) {
        showPointDetail(layer.points[0], layer);
      }
    }

    // Eventos de botones de época
    eraButtons.forEach((btn) => {
      btn.addEventListener('click', () => renderEra(btn.getAttribute('data-atlas-layer')));
    });

    // Eventos de controles en esquina del mapa (Basemap)
    basemapButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyBasemapMode(btn.getAttribute('data-basemap')));
    });

    // Controles de zoom, centrar y pantalla completa en la esquina
    const btnZoomIn = document.getElementById('atlas-zoom-in');
    const btnZoomOut = document.getElementById('atlas-zoom-out');
    const btnReset = document.getElementById('atlas-zoom-reset');
    const btnFs = document.getElementById('atlas-fullscreen');
    const mapShell = document.getElementById('atlas-map-shell');

    if (btnZoomIn) btnZoomIn.addEventListener('click', () => map.zoomIn());
    if (btnZoomOut) btnZoomOut.addEventListener('click', () => map.zoomOut());
    if (btnReset) btnReset.addEventListener('click', () => map.setView(ANSERMA_CENTER, 12, { animate: true }));
    if (btnFs && mapShell) {
      btnFs.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          mapShell.requestFullscreen && mapShell.requestFullscreen();
        } else {
          document.exitFullscreen && document.exitFullscreen();
        }
        setTimeout(() => map.invalidateSize(), 260);
      });
    }

    // Checkboxes de capas en la esquina
    const chkRoutes = document.getElementById('toggle-routes');
    const chkTerritory = document.getElementById('toggle-territory');
    const chkLabels = document.getElementById('toggle-labels');

    if (chkRoutes) {
      chkRoutes.addEventListener('change', () => {
        showRoutes = chkRoutes.checked;
        if (showRoutes) routesGroup.addTo(map);
        else map.removeLayer(routesGroup);
      });
    }
    if (chkTerritory) {
      chkTerritory.addEventListener('change', () => {
        showTerritory = chkTerritory.checked;
        if (showTerritory) territoryGroup.addTo(map);
        else map.removeLayer(territoryGroup);
      });
    }
    if (chkLabels) {
      chkLabels.addEventListener('change', () => {
        showLabels = chkLabels.checked;
        if (currentBasemap === 'satellite' || (currentBasemap === 'historical' && currentEraKey === 'moderno')) {
          if (showLabels) tileLabelsOverlay.addTo(map);
          else map.removeLayer(tileLabelsOverlay);
        }
      });
    }

    // Lectura en vivo de coordenadas al mover el ratón
    map.on('mousemove', (e) => {
      if (coordsReadout) {
        coordsReadout.textContent = `${e.latlng.lat.toFixed(4)}° N, ${Math.abs(e.latlng.lng).toFixed(4)}° O · Zoom ${map.getZoom()}`;
      }
    });

    applyBasemapMode('satellite');
    renderEra('umbra');

    // Exponer ayudante para centrar el mapa desde el perfil topográfico
    window.focusAtlasPoint = function (lat, lng, zoom) {
      map.setView([lat, lng], zoom || 12, { animate: true });
      updateColombiaRadar(lat, lng, `${lat.toFixed(2)}° N, ${Math.abs(lng).toFixed(2)}° O`);
      const shell = document.getElementById('atlas-map-shell');
      if (shell) shell.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  }

  document.addEventListener('DOMContentLoaded', initLeafletAtlas);
})();
