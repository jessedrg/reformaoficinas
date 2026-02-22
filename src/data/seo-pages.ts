export interface SeoPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  city: string | null;
  service: string | null;
  bodyBlocks: ContentBlock[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export interface ContentBlock {
  heading: string;
  text: string;
}

// ─── CITIES ───────────────────────────────────────────────
const cities = [
  {
    id: "madrid",
    name: "Madrid",
    demonym: "madrileña",
    zones: "Salamanca, Chamberí, AZCA, Las Tablas, Campo de las Naciones y Méndez Álvaro",
    intro:
      "Madrid concentra la mayor densidad de sedes corporativas de España. Desde los rascacielos de AZCA hasta los edificios señoriales de Salamanca, cada zona exige un enfoque de reforma diferente. Conocemos las normativas del Ayuntamiento de Madrid, los plazos de licencia de cada distrito y las particularidades constructivas de la capital.",
    fact: "Madrid cuenta con más de 40.000 oficinas registradas y una tasa de ocupación del 91 %.",
    neighborhoods:
      "Operamos en todos los distritos: Centro, Retiro, Salamanca, Chamartín, Tetuán, Chamberí, Fuencarral-El Pardo, Moncloa-Aravaca, Latina, Carabanchel, Usera, Puente de Vallecas, Moratalaz, Ciudad Lineal, Hortaleza, Villaverde, Villa de Vallecas, Vicálvaro, San Blas-Canillejas, Barajas.",
  },
  {
    id: "barcelona",
    name: "Barcelona",
    demonym: "barcelonesa",
    zones: "22@, Diagonal, Eixample, Zona Franca, Sant Cugat y Esplugues",
    intro:
      "Barcelona es el polo tecnológico y creativo del Mediterráneo. El distrito 22@ ha transformado el concepto de oficina en la ciudad, y la demanda de espacios de trabajo contemporáneos no deja de crecer. Nuestro equipo conoce los trámites del Ajuntament de Barcelona y la normativa urbanística catalana.",
    fact: "El distrito 22@ de Barcelona ha atraído más de 4.500 empresas desde su creación, con una demanda de reforma en constante crecimiento.",
    neighborhoods:
      "Cubrimos toda el área metropolitana: Ciutat Vella, Eixample, Sants-Montjuïc, Les Corts, Sarrià-Sant Gervasi, Gràcia, Horta-Guinardó, Nou Barris, Sant Andreu, Sant Martí, y municipios como L'Hospitalet, Badalona y Sant Cugat del Vallès.",
  },
  {
    id: "valencia",
    name: "Valencia",
    demonym: "valenciana",
    zones: "Ciudad de las Artes, Ensanche, Ruzafa, Patraix y el Puerto",
    intro:
      "Valencia combina un coste operativo competitivo con una calidad de vida que atrae talento internacional. La ciudad está viviendo un boom de coworkings y sedes corporativas, especialmente en torno a la Ciudad de las Artes y el ensanche. Gestionamos proyectos adaptados a la normativa del Ayuntamiento de Valencia.",
    fact: "Valencia ha experimentado un incremento del 35 % en la demanda de espacios de oficina premium en los últimos tres años.",
    neighborhoods:
      "Trabajamos en Ciutat Vella, Eixample, Extramurs, Campanar, La Saïdia, El Pla del Real, L'Olivereta, Patraix, Jesús, Quatre Carreres, Poblats Marítims, Camins al Grau, Algirós, Benimaclet, Rascanya y Benicalap.",
  },
  {
    id: "sevilla",
    name: "Sevilla",
    demonym: "sevillana",
    zones: "Cartuja, Nervión, Centro, Los Remedios y Palmas Altas",
    intro:
      "Sevilla se consolida como hub empresarial del sur de España. El Parque Científico y Tecnológico Cartuja y las nuevas áreas de negocio de Palmas Altas generan una demanda creciente de oficinas corporativas de alto nivel. Conocemos las particularidades climáticas y normativas de la capital andaluza.",
    fact: "Sevilla es la cuarta ciudad española en volumen de contratación de oficinas, con una clara tendencia hacia espacios reformados de calidad.",
    neighborhoods:
      "Operamos en Casco Antiguo, Macarena, Nervión, Cerro-Amate, Sur, Triana, Norte, San Pablo-Santa Justa, Este-Alcosa-Torreblanca, Palmera-Bellavista y el Parque Empresarial Nuevo Torneo.",
  },
  {
    id: "bilbao",
    name: "Bilbao",
    demonym: "bilbaína",
    zones: "Abandoibarra, Gran Vía, Ensanche, Deusto y Basurto",
    intro:
      "Bilbao ha experimentado una transformación urbana ejemplar. La zona de Abandoibarra, el Ensanche y las nuevas áreas empresariales demandan oficinas que estén a la altura de la arquitectura icónica de la ciudad. Nuestro equipo conoce la normativa foral vasca y los requisitos técnicos específicos del clima cantábrico.",
    fact: "El efecto Guggenheim ha impulsado la renovación de más del 60 % del parque de oficinas de Bilbao en las últimas dos décadas.",
    neighborhoods:
      "Cubrimos Abando, Indautxu, Deusto, Basurto-Zorroza, Rekalde, Begoña, Ibaiondo, Uríbarri y municipios cercanos como Getxo, Barakaldo y Leioa.",
  },
  {
    id: "zaragoza",
    name: "Zaragoza",
    demonym: "zaragozana",
    zones: "Expo, Centro, Delicias, Actur y Parque Tecnológico Walqa",
    intro:
      "Zaragoza, situada estratégicamente entre Madrid y Barcelona, ofrece un ecosistema empresarial en auge. La zona de la Expo, el centro histórico y los nuevos parques empresariales necesitan espacios de trabajo que atraigan y retengan talento en la capital aragonesa.",
    fact: "Zaragoza es la quinta ciudad española en PIB per cápita, con un tejido empresarial diversificado que demanda oficinas de calidad.",
    neighborhoods:
      "Trabajamos en Centro, Casco Histórico, Delicias, Universidad, San José, Las Fuentes, La Almozara, Oliver-Valdefierro, Torrero-La Paz, Actur-Rey Fernando y la zona Expo.",
  },
  {
    id: "malaga",
    name: "Málaga",
    demonym: "malagueña",
    zones: "PTA, Soho, Centro, Teatinos y Málaga TechPark",
    intro:
      "Málaga se ha convertido en el Silicon Valley europeo. Google, Vodafone y decenas de startups han elegido la ciudad, generando una demanda sin precedentes de oficinas corporativas modernas. El PTA (Parque Tecnológico de Andalucía) y el centro histórico son los epicentros de esta transformación.",
    fact: "Málaga TechPark alberga más de 630 empresas y 20.000 profesionales, con una tasa de crecimiento anual del 12 % en demanda de espacios reformados.",
    neighborhoods:
      "Operamos en Centro, Malagueta, Soho, Teatinos, Carretera de Cádiz, Cruz de Humilladero, Bailén-Miraflores, Palma-Palmilla, Puerto de la Torre, Churriana y el PTA.",
  },
];

// ─── SERVICES ─────────────────────────────────────────────
const services = [
  {
    id: "reforma-integral-oficinas",
    name: "Reforma integral de oficinas",
    shortName: "reforma integral",
    description:
      "Una reforma integral de oficinas abarca la totalidad del proyecto: desde la demolición y replanteamiento del espacio hasta la entrega final con mobiliario instalado. Incluye obra civil, instalaciones eléctricas, climatización, telecomunicaciones, acabados, pintura, suelos, carpintería y equipamiento.",
    benefits: [
      "Un único contrato y un único responsable de todo el proyecto",
      "Presupuesto cerrado desde el primer día, sin desviaciones",
      "Coordinación integral de todos los gremios y proveedores",
      "Plazos garantizados por contrato con penalizaciones",
      "Garantía post-obra de 2 años sobre todos los trabajos",
    ],
    process:
      "El proceso comienza con una visita gratuita de diagnóstico donde evaluamos el estado actual del espacio, las necesidades del equipo y los objetivos de la empresa. A partir de ahí, desarrollamos un proyecto detallado con renders 3D, planimetría y presupuesto cerrado. Una vez aprobado, un project manager dedicado supervisa la ejecución diaria hasta la entrega final.",
  },
  {
    id: "diseno-oficinas",
    name: "Diseño de oficinas",
    shortName: "diseño",
    description:
      "El diseño de oficinas corporativas va mucho más allá de la estética. Un espacio bien diseñado mejora la productividad, refuerza la cultura de empresa, facilita la colaboración y atrae talento. Nuestro equipo de interioristas y arquitectos crea espacios funcionales que comunican los valores de tu marca.",
    benefits: [
      "Estudio de flujos de trabajo y necesidades del equipo",
      "Diseño biofílico que mejora el bienestar de los empleados",
      "Renders 3D fotorrealistas para visualizar el resultado final",
      "Selección de materiales sostenibles y certificados",
      "Branding espacial integrado en el diseño del espacio",
    ],
    process:
      "Comenzamos con un workshop de briefing donde entendemos la cultura de la empresa, los flujos de trabajo y los objetivos del espacio. Desarrollamos un concepto de diseño con moodboards, planos y renders 3D. Iteramos con el cliente hasta alcanzar la solución perfecta, que luego ejecutamos con nuestro equipo de obra.",
  },
  {
    id: "reforma-llave-en-mano",
    name: "Reforma llave en mano",
    shortName: "llave en mano",
    description:
      "El servicio llave en mano significa que tú solo tienes que darnos la llave de tu oficina actual y nosotros te la devolvemos completamente reformada. Nos encargamos de absolutamente todo: diseño, permisos, obra, instalaciones, mobiliario, decoración y limpieza final.",
    benefits: [
      "Cero preocupaciones: nos encargamos de cada detalle",
      "Un solo interlocutor para todo el proyecto",
      "Precio cerrado que incluye TODO, sin extras ocultos",
      "Gestión integral de permisos y licencias de obra",
      "Coordinación de mudanza y logística si es necesario",
    ],
    process:
      "Tras la visita inicial gratuita, presentamos una propuesta integral que incluye diseño, cronograma y presupuesto definitivo. Una vez firmado el contrato, gestionamos las licencias, ejecutamos la obra con supervisión diaria, realizamos un control de calidad exhaustivo y entregamos las llaves del nuevo espacio.",
  },
  {
    id: "interiorismo-oficinas",
    name: "Interiorismo de oficinas",
    shortName: "interiorismo",
    description:
      "El interiorismo corporativo transforma oficinas funcionales en espacios memorables. No se trata solo de muebles bonitos: es la ciencia de crear ambientes que potencian la productividad, transmiten profesionalidad y hacen que empleados y clientes quieran estar ahí.",
    benefits: [
      "Espacios que reflejan la identidad y valores de tu marca",
      "Diseño acústico para reducir distracciones y mejorar la concentración",
      "Iluminación estudiada para cada tipo de actividad",
      "Zonas diferenciadas: concentración, colaboración, descanso y reunión",
      "Materiales premium que combinan estética, durabilidad y sostenibilidad",
    ],
    process:
      "Nuestro equipo de interioristas realiza un análisis exhaustivo del espacio y las necesidades del equipo. Creamos un concepto integral que abarca distribución, iluminación, acústica, materialidad y mobiliario. Presentamos el proyecto con renders fotorrealistas y, una vez aprobado, supervisamos la ejecución para asegurar que cada detalle se ejecute según el diseño.",
  },
  {
    id: "reformas-corporativas",
    name: "Reformas corporativas",
    shortName: "reformas corporativas",
    description:
      "Las reformas corporativas requieren un enfoque especializado que entienda las necesidades de las empresas: minimizar la interrupción de la actividad, cumplir normativas específicas del sector, reflejar la imagen corporativa y adaptarse a presupuestos aprobados por comités de dirección.",
    benefits: [
      "Planificación por fases para no interrumpir la actividad",
      "Experiencia con empresas de todos los sectores y tamaños",
      "Cumplimiento de normativas específicas sectoriales",
      "Reporting periódico para comités de dirección",
      "Flexibilidad para adaptarse a cambios durante la ejecución",
    ],
    process:
      "Entendemos que una reforma corporativa no es solo una obra, es un proyecto estratégico. Por eso empezamos con una reunión de alto nivel donde participan los decisores de la empresa. Diseñamos un plan que minimiza la interrupción, incluye fases de ejecución claras y mecanismos de reporting para que la dirección tenga visibilidad total del avance.",
  },
];

// ─── SECTORS ──────────────────────────────────────────────
const sectors = [
  { id: "abogados", name: "despacho de abogados", plural: "despachos de abogados", desc: "Los despachos de abogados necesitan transmitir confianza, confidencialidad y profesionalidad. Cada sala de reuniones, cada despacho y cada zona de recepción debe comunicar solidez y discreción. Diseñamos espacios jurídicos con materiales nobles, insonorización profesional y una distribución que garantiza la privacidad del cliente." },
  { id: "consultoria", name: "consultora", plural: "consultoras", desc: "Las consultoras operan con ritmos intensos, equipos rotativos y reuniones constantes con clientes de alto nivel. El espacio debe transmitir capacidad analítica y visión estratégica. Creamos oficinas con zonas flexibles de proyecto, salas de war room, áreas de concentración y espacios de presentación que impresionan." },
  { id: "tecnologia", name: "empresa tecnológica", plural: "empresas tecnológicas", desc: "Las empresas tecnológicas necesitan espacios que fomenten la innovación, la colaboración ágil y la retención de talento. Diseñamos oficinas tech con zonas de deep work, áreas de pair programming, espacios de descompresión y una infraestructura de telecomunicaciones de última generación." },
  { id: "financiero", name: "entidad financiera", plural: "entidades financieras", desc: "El sector financiero exige espacios que proyecten solidez, seguridad y cumplimiento normativo. Cada detalle cuenta: desde las salas de trading hasta las áreas de atención al cliente VIP. Implementamos soluciones con control de acceso, insonorización certificada y acabados premium." },
  { id: "salud", name: "clínica o centro de salud", plural: "clínicas y centros de salud", desc: "Los espacios de salud requieren cumplir normativas estrictas de higiene, accesibilidad y seguridad. Diseñamos consultas, clínicas y centros médicos que combinan funcionalidad clínica con una experiencia de paciente excepcional. Materiales antibacterianos, iluminación circadiana y flujos de circulación optimizados." },
  { id: "farmaceutica", name: "empresa farmacéutica", plural: "empresas farmacéuticas", desc: "Las farmacéuticas operan con estándares de calidad extremos. Sus oficinas deben reflejar la precisión y el rigor científico de la compañía. Creamos espacios que integran laboratorios, oficinas y áreas comunes con un diseño que cumple las normativas del sector y proyecta innovación." },
  { id: "seguros", name: "aseguradora", plural: "aseguradoras", desc: "Las aseguradoras necesitan espacios que transmitan confianza y cercanía al cliente. Diseñamos oficinas con zonas de atención personalizada, áreas de back office eficientes y salas de formación. Cada espacio refleja la solidez de la marca y facilita procesos de trabajo complejos." },
  { id: "inmobiliaria", name: "inmobiliaria", plural: "inmobiliarias", desc: "Las inmobiliarias venden espacios, y su propia oficina es su mejor carta de presentación. Diseñamos showrooms corporativos que impresionan a compradores e inversores. Zonas de exposición, salas de presentación con tecnología inmersiva y una estética que refleja el producto que se ofrece." },
  { id: "marketing", name: "agencia de marketing", plural: "agencias de marketing", desc: "Las agencias creativas necesitan espacios que inspiren. Zonas de brainstorming, estudios de fotografía y vídeo, áreas de presentación a clientes y rincones de inspiración. Diseñamos oficinas que son una extensión de la creatividad de la agencia, con personalidad y flexibilidad." },
  { id: "arquitectura", name: "estudio de arquitectura", plural: "estudios de arquitectura", desc: "Los estudios de arquitectura exigen espacios que reflejen su propia filosofía de diseño. Mesas de maquetas, zonas de plotter, bibliotecas de materiales y áreas de revisión de proyectos. Creamos oficinas que son un manifiesto del diseño del propio estudio." },
  { id: "ingenieria", name: "ingeniería", plural: "ingenierías", desc: "Las ingenierías necesitan espacios técnicos de alto rendimiento: estaciones de trabajo para software de diseño, salas de revisión de planos a gran formato, laboratorios de ensayo y zonas de prototipado. Diseñamos oficinas que potencian la precisión técnica del equipo." },
  { id: "coworking", name: "coworking", plural: "coworkings", desc: "Los espacios de coworking requieren máxima flexibilidad, eficiencia en el uso del espacio y una estética que atraiga a profesionales y startups. Diseñamos coworkings con zonas hot-desking, despachos privados, salas de reuniones, phone booths y áreas de networking." },
  { id: "startup", name: "startup", plural: "startups", desc: "Las startups crecen rápido y necesitan oficinas que escalen con ellas. Diseñamos espacios modulares, flexibles y con identidad propia que ayudan a atraer talento e inversores. Zonas de trabajo abierto, huddle rooms y una estética que refleja la cultura de la empresa." },
  { id: "educacion", name: "centro educativo", plural: "centros educativos", desc: "Los centros de formación corporativa y academias necesitan aulas flexibles, zonas de estudio individual, bibliotecas y espacios de trabajo en grupo. Diseñamos entornos de aprendizaje que potencian la concentración y la colaboración." },
  { id: "logistica", name: "empresa de logística", plural: "empresas de logística", desc: "Las empresas logísticas combinan oficinas de gestión con centros de control operativo. Diseñamos espacios que integran pantallas de seguimiento, zonas de coordinación y oficinas de dirección que permiten supervisar operaciones complejas con eficiencia." },
  { id: "retail", name: "empresa de retail", plural: "empresas de retail", desc: "Las sedes corporativas de retail necesitan showrooms, zonas de merchandising visual y oficinas de compras con buena iluminación natural para evaluar producto. Diseñamos espacios que conectan la experiencia de tienda con la estrategia de oficina." },
  { id: "hotel", name: "empresa hotelera", plural: "empresas hoteleras", desc: "Las sedes corporativas hoteleras deben reflejar la hospitalidad de la marca. Diseñamos oficinas que combinan la elegancia del sector con la funcionalidad operativa: salas de revenue management, zonas de formación para personal y showrooms de concepto." },
  { id: "energia", name: "empresa energética", plural: "empresas energéticas", desc: "El sector energético opera con estándares de seguridad y sostenibilidad exigentes. Diseñamos oficinas con certificación energética optimizada, materiales sostenibles y espacios que reflejan el compromiso medioambiental de la compañía." },
  { id: "telecomunicaciones", name: "empresa de telecomunicaciones", plural: "empresas de telecomunicaciones", desc: "Las telecos necesitan infraestructura técnica de primer nivel integrada en un diseño corporativo atractivo. Salas de servidores, NOCs, zonas de demostración de producto y oficinas con conectividad redundante." },
  { id: "recursos-humanos", name: "consultora de RRHH", plural: "consultoras de RRHH", desc: "Las consultoras de recursos humanos reciben candidatos y clientes constantemente. El espacio es parte de la experiencia: salas de entrevistas acogedoras, zonas de assessment center, despachos privados y una recepción que transmite profesionalidad y cercanía." },
];

// ─── SPACE TYPES (long-tail) ──────────────────────────────
const spaceTypes = [
  { id: "sala-reuniones", name: "sala de reuniones", desc: "Las salas de reuniones son el punto de contacto con clientes, inversores y partners. Una sala bien diseñada proyecta profesionalidad, facilita la comunicación y está equipada con tecnología de videoconferencia, acústica optimizada y una estética acorde a la imagen de la empresa." },
  { id: "recepcion-oficina", name: "recepción de oficina", desc: "La recepción es la primera impresión que recibe cualquier visitante. Un diseño de recepción profesional combina branding corporativo, iluminación estudiada, materiales premium y una funcionalidad que agiliza el flujo de visitas." },
  { id: "open-space", name: "oficina open space", desc: "Los espacios abiertos de trabajo requieren un diseño acústico cuidadoso, iluminación zonal, mobiliario ergonómico y zonas de concentración individual para equilibrar colaboración y productividad." },
  { id: "despacho-direccion", name: "despacho de dirección", desc: "El despacho de dirección debe reflejar liderazgo y visión. Materiales nobles, insonorización, iluminación personalizada y un diseño que combine representatividad con funcionalidad ejecutiva." },
  { id: "office-kitchen", name: "office y cocina de oficina", desc: "El office o cocina de oficina es un espacio clave para el bienestar del equipo. Diseñamos cocinas corporativas con zonas de comedor, máquinas de café de diseño, iluminación cálida y materiales fáciles de mantener." },
  { id: "zona-relax", name: "zona de relax y descanso", desc: "Las zonas de descanso mejoran la productividad y retienen talento. Diseñamos áreas de relax con mobiliario orgánico, iluminación suave, vegetación y materiales que invitan a desconectar." },
  { id: "phone-booth", name: "phone booth y cabina acústica", desc: "Las cabinas acústicas son imprescindibles en oficinas abiertas. Diseñamos e instalamos phone booths integradas en el diseño general de la oficina con aislamiento acústico certificado." },
  { id: "sala-formacion", name: "sala de formación", desc: "Las salas de formación corporativa necesitan flexibilidad de configuración, equipamiento audiovisual profesional, buena acústica y mobiliario ergonómico para sesiones prolongadas." },
];

// ─── SIZE CATEGORIES ──────────────────────────────────────
const sizes = [
  { id: "pequena", name: "oficina pequeña", range: "50 a 150 m²", desc: "Las oficinas pequeñas de 50 a 150 m² requieren maximizar cada metro cuadrado. Un diseño inteligente puede transformar un espacio compacto en una oficina funcional y profesional. Soluciones de mobiliario integrado, almacenaje oculto y distribuciones que aprovechan cada rincón." },
  { id: "mediana", name: "oficina mediana", range: "150 a 500 m²", desc: "Las oficinas de 150 a 500 m² permiten una zonificación completa: áreas de trabajo, reuniones, dirección, office y recepción. Es el rango donde el diseño marca la mayor diferencia entre una oficina funcional y un espacio excepcional." },
  { id: "grande", name: "oficina grande", range: "500 a 2.000 m²", desc: "Los proyectos de 500 a 2.000 m² requieren planificación por fases, coordinación de múltiples gremios y una gestión de proyecto rigurosa. Nuestro equipo de project management garantiza plazos y presupuesto en proyectos de gran envergadura." },
  { id: "sede-corporativa", name: "sede corporativa", range: "más de 2.000 m²", desc: "Las sedes corporativas de más de 2.000 m² son proyectos estratégicos que definen la imagen de la empresa. Requieren un equipo multidisciplinar, planificación a largo plazo y una ejecución impecable que minimice la interrupción de la actividad." },
];

// ─── HELPER: slugify ──────────────────────────────────────
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ─── PAGE GENERATORS ──────────────────────────────────────

function generateCityPages(): SeoPage[] {
  return cities.map((city) => ({
    slug: `reforma-oficinas-${city.id}`,
    title: `Reforma de Oficinas en ${city.name}`,
    metaTitle: `Reforma de Oficinas en ${city.name} | Llave en Mano — FORMA Studio`,
    metaDescription: `Especialistas en reforma integral de oficinas en ${city.name}. Proyectos de 100 a 5.000 m² llave en mano en ${city.zones}. Presupuesto cerrado. Llama al 919 934 658.`,
    h1: `Reforma de oficinas en ${city.name}`,
    city: city.name, service: null,
    intro: city.intro,
    bodyBlocks: [
      { heading: `Por qué FORMA Studio en ${city.name}`, text: `${city.fact}\n\nCon más de 47 proyectos completados y 120.000 m² reformados en toda España, FORMA Studio es el partner de referencia para reformas corporativas en ${city.name}. Nuestro equipo conoce a fondo las particularidades de la ciudad ${city.demonym}: normativas municipales, plazos de licencias, proveedores locales de confianza y las características constructivas de cada zona.\n\nOfrecemos un servicio integral que cubre diseño, proyecto técnico, gestión de permisos, ejecución de obra y garantía post-obra de 2 años. Todo con un presupuesto cerrado desde el primer día y un project manager dedicado.` },
      { heading: `Zonas de actuación en ${city.name}`, text: `Operamos en las principales zonas empresariales de ${city.name}: ${city.zones}.\n\n${city.neighborhoods}\n\nCada zona tiene sus propias características: antigüedad de los edificios, normativas de comunidad, accesos para carga y descarga, restricciones horarias de obra. Nuestro equipo local gestiona todas estas variables.` },
      { heading: `Tipos de reforma en ${city.name}`, text: `En ${city.name} realizamos todo tipo de reformas corporativas:\n\n• Reforma integral llave en mano\n• Diseño e interiorismo corporativo\n• Reforma parcial: salas de reuniones, recepción, zonas comunes\n• Adecuación de locales a oficinas\n• Ampliación de oficinas existentes\n\nCada proyecto se adapta a las necesidades de tu empresa, tu sector y tu presupuesto.` },
      { heading: `¿Cuánto cuesta reformar una oficina en ${city.name}?`, text: `El coste depende del alcance del proyecto:\n\n• Reforma básica: desde 400 €/m²\n• Reforma media: desde 600 €/m²\n• Reforma premium: desde 900 €/m²\n\nPresupuestos cerrados: el precio que te damos es el precio que pagas. Llámanos al 919 934 658.` },
    ],
    faqs: [
      { q: `¿Cuánto tarda una reforma de oficinas en ${city.name}?`, a: `200-300 m² en 6-8 semanas. Proyectos de 500-1.000 m² en 10-14 semanas. Plazos garantizados por contrato.` },
      { q: `¿Gestionáis las licencias en ${city.name}?`, a: `Sí, tramitamos licencias de obra, permisos de actividad y certificados técnicos ante el Ayuntamiento de ${city.name}.` },
      { q: `¿Cuánto cuesta reformar una oficina en ${city.name}?`, a: `Desde 400 €/m² (básica) hasta 900+ €/m² (premium). Presupuestos cerrados. Llámanos al 919 934 658.` },
    ],
    relatedSlugs: services.slice(0, 3).map((s) => `${s.id}-${city.id}`),
  }));
}

function generateServicePages(): SeoPage[] {
  return services.map((service) => ({
    slug: service.id,
    title: service.name,
    metaTitle: `${service.name} en España | Llave en Mano — FORMA Studio`,
    metaDescription: `${service.name} para empresas en toda España. +47 proyectos, 120.000 m² reformados. Presupuesto cerrado. 919 934 658.`,
    h1: service.name,
    city: null, service: service.name,
    intro: service.description,
    bodyBlocks: [
      { heading: `¿Qué incluye nuestro servicio de ${service.shortName}?`, text: `${service.process}\n\n${service.benefits.map((b) => `• ${b}`).join("\n")}` },
      { heading: `¿Por qué FORMA Studio?`, text: `Con más de 47 proyectos completados y 120.000 m² reformados, somos referencia en ${service.shortName} en España. Equipo multidisciplinar de arquitectos, ingenieros, interioristas y project managers.\n\nOperamos en Madrid, Barcelona, Valencia, Sevilla, Bilbao, Zaragoza y Málaga.` },
      { heading: `Ciudades`, text: cities.map((c) => `• ${service.name} en ${c.name}: zonas de ${c.zones}.`).join("\n") },
      { heading: `Inversión`, text: `Presupuestos siempre cerrados: el precio que te damos es el precio final. Llámanos al 919 934 658.` },
    ],
    faqs: [
      { q: `¿Qué incluye ${service.shortName}?`, a: service.description.slice(0, 250) + "..." },
      { q: `¿Cuánto cuesta?`, a: `Depende del alcance. Presupuestos cerrados. Llama al 919 934 658.` },
      { q: `¿En qué ciudades?`, a: `Madrid, Barcelona, Valencia, Sevilla, Bilbao, Zaragoza y Málaga.` },
    ],
    relatedSlugs: cities.slice(0, 4).map((c) => `${service.id}-${c.id}`),
  }));
}

function generateServiceCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  for (const service of services) {
    for (const city of cities) {
      pages.push({
        slug: `${service.id}-${city.id}`,
        title: `${service.name} en ${city.name}`,
        metaTitle: `${service.name} en ${city.name} | 100 a 5.000 m² — FORMA Studio`,
        metaDescription: `${service.name} en ${city.name}. Llave en mano en ${city.zones}. +47 proyectos. Presupuesto cerrado. 919 934 658.`,
        h1: `${service.name} en ${city.name}`,
        city: city.name, service: service.name,
        intro: `${service.description}\n\nEn ${city.name}, adaptamos este enfoque a la ciudad ${city.demonym}. ${city.intro}`,
        bodyBlocks: [
          { heading: `¿Por qué FORMA Studio para ${service.shortName} en ${city.name}?`, text: `${city.fact}\n\n${service.benefits.map((b) => `• ${b}`).join("\n")}` },
          { heading: `Proceso de ${service.shortName} en ${city.name}`, text: `${service.process}\n\nEn ${city.name}, gestionamos licencias ante el Ayuntamiento, coordinamos proveedores locales y planificamos la logística en ${city.zones}.` },
          { heading: `Zonas en ${city.name}`, text: city.neighborhoods },
          { heading: `Inversión en ${service.shortName} en ${city.name}`, text: `Presupuestos cerrados desde el primer día. Llámanos al 919 934 658.` },
        ],
        faqs: [
          { q: `¿Cuánto cuesta ${service.shortName} en ${city.name}?`, a: `Presupuestos cerrados. Llama al 919 934 658 para valoración gratuita.` },
          { q: `¿Cuánto tarda en ${city.name}?`, a: `200-300 m² en 6-8 semanas. Más de 500 m² en 10-14 semanas.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`, ...services.filter((s) => s.id !== service.id).slice(0, 2).map((s) => `${s.id}-${city.id}`)],
      });
    }
  }
  return pages;
}

// ─── SECTOR × CITY PAGES ──────────────────────────────────
function generateSectorCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  for (const sector of sectors) {
    for (const city of cities) {
      const slug = `reforma-oficinas-${sector.id}-${city.id}`;
      pages.push({
        slug,
        title: `Reforma de oficinas para ${sector.plural} en ${city.name}`,
        metaTitle: `Reforma Oficinas ${sector.name} en ${city.name} | FORMA Studio`,
        metaDescription: `Reforma de oficinas especializada para ${sector.plural} en ${city.name}. Diseño corporativo, obra llave en mano y garantía 2 años. Llama al 919 934 658.`,
        h1: `Reforma de oficinas para ${sector.plural} en ${city.name}`,
        city: city.name, service: `Reforma para ${sector.plural}`,
        intro: `${sector.desc}\n\nEn ${city.name}, ${city.intro}`,
        bodyBlocks: [
          { heading: `Especialistas en oficinas para ${sector.plural} en ${city.name}`, text: `${sector.desc}\n\nNuestro equipo en ${city.name} ha trabajado con ${sector.plural} de todos los tamaños. Conocemos las necesidades específicas del sector y las adaptamos a la realidad de la ciudad ${city.demonym}.\n\n${city.fact}` },
          { heading: `¿Qué incluye la reforma de oficinas para ${sector.name}?`, text: `• Análisis de necesidades específicas del sector\n• Diseño funcional adaptado a los flujos de trabajo de ${sector.plural}\n• Cumplimiento de normativas sectoriales\n• Insonorización y acústica profesional\n• Selección de materiales y acabados acordes a la imagen del sector\n• Instalaciones técnicas especializadas\n• Mobiliario de contrato seleccionado para el sector\n• Branding espacial integrado\n• Garantía post-obra de 2 años` },
          { heading: `Zonas en ${city.name} para ${sector.plural}`, text: `Operamos en todas las zonas empresariales de ${city.name}: ${city.zones}.\n\n${city.neighborhoods}` },
          { heading: `Presupuesto para reforma de oficinas de ${sector.name} en ${city.name}`, text: `El coste varía según el alcance y las necesidades específicas del sector. Las ${sector.plural} suelen requerir acabados y soluciones técnicas que se reflejan en el presupuesto, pero siempre ofrecemos un precio cerrado sin sorpresas.\n\nLlámanos al 919 934 658 para una valoración gratuita.` },
        ],
        faqs: [
          { q: `¿Tenéis experiencia con ${sector.plural}?`, a: `Sí, hemos realizado proyectos para ${sector.plural} en varias ciudades de España. Conocemos las necesidades específicas del sector.` },
          { q: `¿Cuánto cuesta reformar una oficina de ${sector.name} en ${city.name}?`, a: `Depende del alcance. Presupuestos cerrados. Llámanos al 919 934 658.` },
          { q: `¿Cumplís normativas sectoriales?`, a: `Sí, nuestro equipo técnico conoce y aplica las normativas específicas de cada sector.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`, `reforma-integral-oficinas-${city.id}`],
      });
    }
    // Also generate sector-only pages (no city)
    pages.push({
      slug: `reforma-oficinas-${sector.id}`,
      title: `Reforma de oficinas para ${sector.plural}`,
      metaTitle: `Reforma Oficinas para ${sector.plural} en España | FORMA Studio`,
      metaDescription: `Reforma de oficinas especializada para ${sector.plural} en toda España. Diseño, obra llave en mano, presupuesto cerrado. 919 934 658.`,
      h1: `Reforma de oficinas para ${sector.plural}`,
      city: null, service: `Reforma para ${sector.plural}`,
      intro: sector.desc,
      bodyBlocks: [
        { heading: `Especialistas en oficinas para ${sector.plural}`, text: sector.desc },
        { heading: `Ciudades donde realizamos reformas para ${sector.plural}`, text: cities.map((c) => `• Reforma de oficinas para ${sector.plural} en ${c.name}: ${c.zones}.`).join("\n") },
        { heading: `Nuestro proceso para ${sector.plural}`, text: `1. Análisis de necesidades sectoriales\n2. Diseño especializado con renders 3D\n3. Presupuesto cerrado\n4. Ejecución con PM dedicado\n5. Garantía post-obra 2 años` },
      ],
      faqs: [
        { q: `¿En qué ciudades reformáis oficinas de ${sector.plural}?`, a: `Madrid, Barcelona, Valencia, Sevilla, Bilbao, Zaragoza y Málaga.` },
        { q: `¿Cuánto cuesta?`, a: `Presupuestos cerrados. Llama al 919 934 658.` },
      ],
      relatedSlugs: cities.slice(0, 3).map((c) => `reforma-oficinas-${sector.id}-${c.id}`),
    });
  }
  return pages;
}

// ─── SPACE TYPE PAGES ─────────────────────────────────────
function generateSpaceTypePages(): SeoPage[] {
  const pages: SeoPage[] = [];
  for (const space of spaceTypes) {
    // Space type × city
    for (const city of cities) {
      pages.push({
        slug: `${slugify(space.name)}-${city.id}`,
        title: `Diseño de ${space.name} en ${city.name}`,
        metaTitle: `${space.name.charAt(0).toUpperCase() + space.name.slice(1)} en ${city.name} | FORMA Studio`,
        metaDescription: `Diseño y reforma de ${space.name} en ${city.name}. Soluciones corporativas a medida. Presupuesto cerrado. 919 934 658.`,
        h1: `Diseño de ${space.name} en ${city.name}`,
        city: city.name, service: `Diseño de ${space.name}`,
        intro: `${space.desc}\n\nEn ${city.name}, diseñamos ${space.name}s que se adaptan a las necesidades de cada empresa y al estilo de la ciudad ${city.demonym}.`,
        bodyBlocks: [
          { heading: `${space.name.charAt(0).toUpperCase() + space.name.slice(1)}: claves del diseño`, text: space.desc },
          { heading: `Nuestro enfoque en ${city.name}`, text: `Cada ${space.name} que diseñamos en ${city.name} parte de un análisis de las necesidades del equipo y la cultura de la empresa. ${city.fact}` },
          { heading: `Zonas en ${city.name}`, text: city.neighborhoods },
        ],
        faqs: [
          { q: `¿Cuánto cuesta diseñar una ${space.name} en ${city.name}?`, a: `Depende del tamaño y acabados. Presupuestos cerrados. 919 934 658.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`, `diseno-oficinas-${city.id}`],
      });
    }
    // Space type general
    pages.push({
      slug: slugify(space.name),
      title: `Diseño de ${space.name}`,
      metaTitle: `Diseño de ${space.name} Corporativa | FORMA Studio`,
      metaDescription: `Especialistas en diseño de ${space.name} corporativa. Soluciones a medida en toda España. 919 934 658.`,
      h1: `Diseño de ${space.name}`,
      city: null, service: `Diseño de ${space.name}`,
      intro: space.desc,
      bodyBlocks: [
        { heading: `Claves del diseño de ${space.name}`, text: space.desc },
        { heading: `Ciudades`, text: cities.map((c) => `• ${space.name.charAt(0).toUpperCase() + space.name.slice(1)} en ${c.name}`).join("\n") },
      ],
      faqs: [{ q: `¿Diseñáis ${space.name}s a medida?`, a: `Sí, cada proyecto es único. Llama al 919 934 658.` }],
      relatedSlugs: cities.slice(0, 3).map((c) => `${slugify(space.name)}-${c.id}`),
    });
  }
  return pages;
}

// ─── SIZE × CITY PAGES ────────────────────────────────────
function generateSizeCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  for (const size of sizes) {
    for (const city of cities) {
      pages.push({
        slug: `reforma-${size.id}-${city.id}`,
        title: `Reforma de ${size.name} en ${city.name}`,
        metaTitle: `Reforma ${size.name} ${size.range} en ${city.name} | FORMA Studio`,
        metaDescription: `Reforma de ${size.name} de ${size.range} en ${city.name}. Llave en mano, presupuesto cerrado. 919 934 658.`,
        h1: `Reforma de ${size.name} en ${city.name} (${size.range})`,
        city: city.name, service: `Reforma de ${size.name}`,
        intro: `${size.desc}\n\nEn ${city.name}, adaptamos cada proyecto al tamaño y las necesidades específicas de tu espacio. ${city.intro}`,
        bodyBlocks: [
          { heading: `Reforma de ${size.name} en ${city.name}: ${size.range}`, text: size.desc },
          { heading: `Proceso en ${city.name}`, text: `1. Visita gratuita y diagnóstico\n2. Proyecto con renders 3D\n3. Presupuesto cerrado\n4. Ejecución con PM dedicado\n5. Entrega y garantía 2 años` },
          { heading: `Zonas en ${city.name}`, text: city.neighborhoods },
        ],
        faqs: [
          { q: `¿Cuánto cuesta reformar una ${size.name} en ${city.name}?`, a: `Depende del alcance. Presupuestos cerrados. Llama al 919 934 658.` },
          { q: `¿Cuánto tarda?`, a: `Varía según el tamaño. Plazos garantizados por contrato.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`],
      });
    }
    // Size-only page
    pages.push({
      slug: `reforma-${size.id}`,
      title: `Reforma de ${size.name} en España`,
      metaTitle: `Reforma de ${size.name} (${size.range}) | FORMA Studio`,
      metaDescription: `Reforma de ${size.name} de ${size.range} en toda España. Llave en mano. 919 934 658.`,
      h1: `Reforma de ${size.name} (${size.range})`,
      city: null, service: `Reforma de ${size.name}`,
      intro: size.desc,
      bodyBlocks: [
        { heading: `Especialistas en ${size.name}`, text: size.desc },
        { heading: `Ciudades`, text: cities.map((c) => `• Reforma de ${size.name} en ${c.name}`).join("\n") },
      ],
      faqs: [{ q: `¿Cuánto cuesta reformar una ${size.name}?`, a: `Presupuestos cerrados. 919 934 658.` }],
      relatedSlugs: cities.slice(0, 4).map((c) => `reforma-${size.id}-${c.id}`),
    });
  }
  return pages;
}

// ─── SECTOR × SERVICE × CITY (mega long-tail) ────────────
function generateSectorServiceCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  // Only for top 3 services × top 10 sectors × all cities = 210 pages
  const topServices = services.slice(0, 3);
  const topSectors = sectors.slice(0, 10);
  for (const sector of topSectors) {
    for (const service of topServices) {
      for (const city of cities) {
        const slug = `${service.id}-${sector.id}-${city.id}`;
        pages.push({
          slug,
          title: `${service.name} para ${sector.plural} en ${city.name}`,
          metaTitle: `${service.name} ${sector.plural} en ${city.name} | FORMA Studio`,
          metaDescription: `${service.name} especializada para ${sector.plural} en ${city.name}. Diseño sectorial, obra llave en mano. 919 934 658.`,
          h1: `${service.name} para ${sector.plural} en ${city.name}`,
          city: city.name, service: `${service.name} para ${sector.plural}`,
          intro: `${service.description}\n\n${sector.desc}\n\nEn ${city.name}, combinamos nuestra experiencia en ${service.shortName} con el conocimiento específico del sector de ${sector.plural}. ${city.fact}`,
          bodyBlocks: [
            { heading: `${service.name} para ${sector.plural} en ${city.name}`, text: `${sector.desc}\n\n${service.benefits.map((b) => `• ${b}`).join("\n")}` },
            { heading: `Proceso de trabajo`, text: service.process },
            { heading: `Zonas en ${city.name}`, text: `Operamos en ${city.zones}.\n\n${city.neighborhoods}` },
          ],
          faqs: [
            { q: `¿Tenéis experiencia con ${sector.plural} en ${city.name}?`, a: `Sí, trabajamos con ${sector.plural} en ${city.name} y toda España. 919 934 658.` },
            { q: `¿Cuánto cuesta?`, a: `Presupuestos cerrados. Llámanos para valoración gratuita.` },
          ],
          relatedSlugs: [`reforma-oficinas-${sector.id}-${city.id}`, `${service.id}-${city.id}`],
        });
      }
    }
  }
  return pages;
}

// ─── LONG-TAIL KEYWORD PAGES ──────────────────────────────
function generateLongTailPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const longTailTemplates = [
    { prefix: "precio-reforma-oficina", titleTpl: (c: string) => `Precio reforma de oficina en ${c}`, h1Tpl: (c: string) => `¿Cuánto cuesta reformar una oficina en ${c}?`, descTpl: (c: string) => `Descubre el precio de reformar una oficina en ${c}. Desde 400 €/m². Presupuestos cerrados sin sorpresas. 919 934 658.` },
    { prefix: "empresa-reforma-oficinas", titleTpl: (c: string) => `Empresa de reforma de oficinas en ${c}`, h1Tpl: (c: string) => `Empresa de reforma de oficinas en ${c}`, descTpl: (c: string) => `FORMA Studio: empresa especializada en reforma de oficinas en ${c}. +47 proyectos, 120.000 m². 919 934 658.` },
    { prefix: "reformar-oficina", titleTpl: (c: string) => `Reformar oficina en ${c}`, h1Tpl: (c: string) => `Cómo reformar tu oficina en ${c}`, descTpl: (c: string) => `Guía completa para reformar tu oficina en ${c}. Proceso, plazos, costes y cómo elegir la empresa adecuada. 919 934 658.` },
    { prefix: "decoracion-oficinas", titleTpl: (c: string) => `Decoración de oficinas en ${c}`, h1Tpl: (c: string) => `Decoración de oficinas corporativas en ${c}`, descTpl: (c: string) => `Decoración profesional de oficinas en ${c}. Interiorismo corporativo que refleja tu marca. 919 934 658.` },
    { prefix: "oficinas-modernas", titleTpl: (c: string) => `Oficinas modernas en ${c}`, h1Tpl: (c: string) => `Diseño de oficinas modernas en ${c}`, descTpl: (c: string) => `Diseño y reforma de oficinas modernas en ${c}. Espacios contemporáneos, funcionales y con personalidad. 919 934 658.` },
    { prefix: "acondicionamiento-oficinas", titleTpl: (c: string) => `Acondicionamiento de oficinas en ${c}`, h1Tpl: (c: string) => `Acondicionamiento de oficinas en ${c}`, descTpl: (c: string) => `Acondicionamiento integral de oficinas en ${c}. Climatización, electricidad, telecomunicaciones y acabados. 919 934 658.` },
    { prefix: "proyecto-oficina", titleTpl: (c: string) => `Proyecto de oficina en ${c}`, h1Tpl: (c: string) => `Proyecto integral de oficina en ${c}`, descTpl: (c: string) => `Proyecto completo de oficina en ${c}: diseño, ingeniería, obra y equipamiento. Presupuesto cerrado. 919 934 658.` },
    { prefix: "obra-oficina", titleTpl: (c: string) => `Obra de oficina en ${c}`, h1Tpl: (c: string) => `Ejecución de obra de oficinas en ${c}`, descTpl: (c: string) => `Ejecución profesional de obra de oficinas en ${c}. PM dedicado, plazos por contrato. 919 934 658.` },
    { prefix: "mobiliario-oficina", titleTpl: (c: string) => `Mobiliario de oficina en ${c}`, h1Tpl: (c: string) => `Mobiliario de oficina a medida en ${c}`, descTpl: (c: string) => `Selección e instalación de mobiliario de oficina en ${c}. Ergonomía, diseño y calidad. 919 934 658.` },
    { prefix: "iluminacion-oficina", titleTpl: (c: string) => `Iluminación de oficina en ${c}`, h1Tpl: (c: string) => `Diseño de iluminación para oficinas en ${c}`, descTpl: (c: string) => `Diseño profesional de iluminación de oficinas en ${c}. Eficiencia energética y bienestar. 919 934 658.` },
    { prefix: "climatizacion-oficina", titleTpl: (c: string) => `Climatización de oficina en ${c}`, h1Tpl: (c: string) => `Climatización de oficinas en ${c}`, descTpl: (c: string) => `Instalación y reforma de climatización de oficinas en ${c}. Sistemas eficientes y silenciosos. 919 934 658.` },
    { prefix: "insonorizacion-oficina", titleTpl: (c: string) => `Insonorización de oficina en ${c}`, h1Tpl: (c: string) => `Insonorización de oficinas en ${c}`, descTpl: (c: string) => `Insonorización profesional de oficinas en ${c}. Acústica certificada para máxima concentración. 919 934 658.` },
    { prefix: "suelos-oficina", titleTpl: (c: string) => `Suelos de oficina en ${c}`, h1Tpl: (c: string) => `Suelos para oficinas en ${c}`, descTpl: (c: string) => `Instalación de suelos profesionales para oficinas en ${c}. Vinilo, moqueta, porcelánico y más. 919 934 658.` },
    { prefix: "tabiqueria-oficina", titleTpl: (c: string) => `Tabiquería de oficina en ${c}`, h1Tpl: (c: string) => `Tabiquería y mamparas para oficinas en ${c}`, descTpl: (c: string) => `Instalación de tabiquería y mamparas de cristal en oficinas de ${c}. Diseño y funcionalidad. 919 934 658.` },
  ];

  for (const tpl of longTailTemplates) {
    for (const city of cities) {
      const slug = `${tpl.prefix}-${city.id}`;
      pages.push({
        slug,
        title: tpl.titleTpl(city.name),
        metaTitle: `${tpl.titleTpl(city.name)} | FORMA Studio`,
        metaDescription: tpl.descTpl(city.name),
        h1: tpl.h1Tpl(city.name),
        city: city.name, service: null,
        intro: `${city.intro}\n\n${city.fact}`,
        bodyBlocks: [
          { heading: tpl.h1Tpl(city.name), text: `En FORMA Studio ofrecemos soluciones integrales en ${city.name}. Con más de 47 proyectos completados y 120.000 m² reformados, somos la referencia para empresas que buscan transformar su espacio de trabajo.\n\nOperamos en las principales zonas de ${city.name}: ${city.zones}.` },
          { heading: `Nuestro enfoque en ${city.name}`, text: `${city.neighborhoods}\n\nCada proyecto se adapta a las necesidades de tu empresa, tu sector y tu presupuesto. Presupuestos cerrados desde el primer día.` },
          { heading: `¿Por qué FORMA Studio?`, text: `• Presupuesto cerrado sin desviaciones\n• Project manager dedicado\n• Entrega garantizada por contrato\n• Garantía post-obra de 2 años\n• +47 proyectos completados\n• +120.000 m² reformados` },
        ],
        faqs: [
          { q: `¿Cuánto cuesta en ${city.name}?`, a: `Presupuestos cerrados. Llámanos al 919 934 658 para valoración gratuita.` },
          { q: `¿En qué zonas de ${city.name} trabajáis?`, a: `Operamos en todo ${city.name}: ${city.zones}.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`, `reforma-integral-oficinas-${city.id}`],
      });
    }
  }
  return pages;
}

// ─── EXPORT ───────────────────────────────────────────────

// ─── SECTOR × SPACE TYPE × CITY ───────────────────────────
function generateSectorSpaceCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const topSectors = sectors.slice(0, 8);
  const topSpaces = spaceTypes.slice(0, 4);
  for (const sector of topSectors) {
    for (const space of topSpaces) {
      for (const city of cities) {
        const slug = `${slugify(space.name)}-${sector.id}-${city.id}`;
        pages.push({
          slug,
          title: `${space.name.charAt(0).toUpperCase() + space.name.slice(1)} para ${sector.plural} en ${city.name}`,
          metaTitle: `${space.name.charAt(0).toUpperCase() + space.name.slice(1)} para ${sector.plural} ${city.name} | FORMA Studio`,
          metaDescription: `Diseño de ${space.name} para ${sector.plural} en ${city.name}. Solución integral llave en mano. 919 934 658.`,
          h1: `Diseño de ${space.name} para ${sector.plural} en ${city.name}`,
          city: city.name, service: `${space.name} para ${sector.plural}`,
          intro: `${space.desc}\n\n${sector.desc}\n\nEn ${city.name}, combinamos ambas especialidades. ${city.fact}`,
          bodyBlocks: [
            { heading: `${space.name.charAt(0).toUpperCase() + space.name.slice(1)} para ${sector.plural}`, text: `${space.desc}\n\nPara ${sector.plural}, este espacio adquiere una relevancia especial. ${sector.desc}` },
            { heading: `Nuestro enfoque en ${city.name}`, text: `Operamos en ${city.zones}.\n\n${city.neighborhoods}` },
            { heading: `Inversión`, text: `Presupuestos cerrados. Llámanos al 919 934 658.` },
          ],
          faqs: [
            { q: `¿Diseñáis ${space.name}s para ${sector.plural}?`, a: `Sí, tenemos experiencia específica con ${sector.plural}. 919 934 658.` },
          ],
          relatedSlugs: [`reforma-oficinas-${sector.id}-${city.id}`, `${slugify(space.name)}-${city.id}`],
        });
      }
    }
  }
  return pages;
}

// ─── SIZE × SECTOR × CITY ────────────────────────────────
function generateSizeSectorCityPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const topSectors = sectors.slice(0, 10);
  for (const size of sizes) {
    for (const sector of topSectors) {
      for (const city of cities) {
        const slug = `reforma-${size.id}-${sector.id}-${city.id}`;
        pages.push({
          slug,
          title: `Reforma de ${size.name} para ${sector.plural} en ${city.name}`,
          metaTitle: `Reforma ${size.name} ${sector.plural} ${city.name} | FORMA Studio`,
          metaDescription: `Reforma de ${size.name} (${size.range}) para ${sector.plural} en ${city.name}. Presupuesto cerrado. 919 934 658.`,
          h1: `Reforma de ${size.name} para ${sector.plural} en ${city.name}`,
          city: city.name, service: `Reforma ${size.name} para ${sector.plural}`,
          intro: `${size.desc}\n\n${sector.desc}\n\nEn ${city.name}, ${city.intro}`,
          bodyBlocks: [
            { heading: `${size.name.charAt(0).toUpperCase() + size.name.slice(1)} para ${sector.plural} en ${city.name}`, text: `${size.desc}\n\nPara ${sector.plural}, el tamaño del espacio condiciona la distribución y el presupuesto. ${sector.desc}` },
            { heading: `Zonas en ${city.name}`, text: city.neighborhoods },
            { heading: `Inversión`, text: `El coste de reformar una ${size.name} para ${sector.plural} en ${city.name} varía según acabados y necesidades sectoriales. Presupuestos cerrados. 919 934 658.` },
          ],
          faqs: [
            { q: `¿Cuánto cuesta reformar una ${size.name} para ${sector.plural} en ${city.name}?`, a: `Presupuestos cerrados adaptados al sector. 919 934 658.` },
          ],
          relatedSlugs: [`reforma-${size.id}-${city.id}`, `reforma-oficinas-${sector.id}-${city.id}`],
        });
      }
    }
  }
  return pages;
}

// ─── ADDITIONAL LONG-TAIL (near-me, best, etc.) ───────────
function generateExtraLongTailPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const templates = [
    { prefix: "mejor-empresa-reforma-oficinas", tpl: (c: string) => ({ title: `Mejor empresa de reforma de oficinas en ${c}`, h1: `La mejor empresa de reforma de oficinas en ${c}`, desc: `¿Buscas la mejor empresa de reforma de oficinas en ${c}? FORMA Studio: +47 proyectos, 120K m². 919 934 658.` }) },
    { prefix: "presupuesto-reforma-oficina", tpl: (c: string) => ({ title: `Presupuesto reforma oficina ${c}`, h1: `Presupuesto para reforma de oficina en ${c}`, desc: `Solicita presupuesto cerrado para reforma de oficina en ${c}. Sin desviaciones. 919 934 658.` }) },
    { prefix: "reforma-local-oficina", tpl: (c: string) => ({ title: `Reforma de local a oficina en ${c}`, h1: `Transformación de local comercial a oficina en ${c}`, desc: `Convertimos locales comerciales en oficinas profesionales en ${c}. Llave en mano. 919 934 658.` }) },
    { prefix: "rehabilitacion-oficinas", tpl: (c: string) => ({ title: `Rehabilitación de oficinas en ${c}`, h1: `Rehabilitación de oficinas en ${c}`, desc: `Rehabilitación integral de oficinas en ${c}. Actualizamos tu espacio de trabajo. 919 934 658.` }) },
    { prefix: "reformas-rapidas-oficinas", tpl: (c: string) => ({ title: `Reformas rápidas de oficinas en ${c}`, h1: `Reformas rápidas de oficinas en ${c}`, desc: `Reformas de oficinas en plazos reducidos en ${c}. Ejecución express sin perder calidad. 919 934 658.` }) },
    { prefix: "arquitecto-oficinas", tpl: (c: string) => ({ title: `Arquitecto de oficinas en ${c}`, h1: `Arquitecto especializado en oficinas en ${c}`, desc: `Arquitectos especializados en diseño de oficinas corporativas en ${c}. 919 934 658.` }) },
    { prefix: "interiorista-oficinas", tpl: (c: string) => ({ title: `Interiorista de oficinas en ${c}`, h1: `Interiorista especializado en oficinas en ${c}`, desc: `Interioristas especializados en oficinas corporativas en ${c}. Diseño premium. 919 934 658.` }) },
    { prefix: "reforma-oficina-sostenible", tpl: (c: string) => ({ title: `Reforma oficina sostenible ${c}`, h1: `Reforma de oficina sostenible en ${c}`, desc: `Reformas de oficinas sostenibles y ecoeficientes en ${c}. Certificación energética. 919 934 658.` }) },
    { prefix: "oficina-coworking", tpl: (c: string) => ({ title: `Diseño oficina coworking ${c}`, h1: `Diseño y reforma de espacio coworking en ${c}`, desc: `Diseño y construcción de espacios de coworking en ${c}. Hot desking, despachos, salas. 919 934 658.` }) },
    { prefix: "mudanza-reforma-oficina", tpl: (c: string) => ({ title: `Mudanza y reforma oficina ${c}`, h1: `Mudanza y reforma de oficina en ${c}`, desc: `Coordinamos la mudanza y reforma de tu oficina en ${c}. Todo en un solo proyecto. 919 934 658.` }) },
    { prefix: "licencia-obra-oficina", tpl: (c: string) => ({ title: `Licencia de obra oficina ${c}`, h1: `Gestión de licencia de obra para oficinas en ${c}`, desc: `Gestionamos licencias de obra para reformas de oficinas en ${c}. Tramitación completa. 919 934 658.` }) },
    { prefix: "reforma-oficina-domotica", tpl: (c: string) => ({ title: `Reforma oficina con domótica ${c}`, h1: `Reforma de oficina con domótica en ${c}`, desc: `Oficinas inteligentes con domótica integrada en ${c}. Iluminación, clima y seguridad automatizados. 919 934 658.` }) },
    { prefix: "certificacion-energetica-oficina", tpl: (c: string) => ({ title: `Certificación energética oficina ${c}`, h1: `Certificación energética para oficinas en ${c}`, desc: `Mejora la certificación energética de tu oficina en ${c}. Reformas orientadas a eficiencia. 919 934 658.` }) },
    { prefix: "reforma-oficina-accesible", tpl: (c: string) => ({ title: `Reforma oficina accesible ${c}`, h1: `Reforma de oficina accesible en ${c}`, desc: `Reformas de oficinas accesibles según normativa en ${c}. Eliminación de barreras. 919 934 658.` }) },
  ];

  for (const t of templates) {
    for (const city of cities) {
      const data = t.tpl(city.name);
      pages.push({
        slug: `${t.prefix}-${city.id}`,
        title: data.title,
        metaTitle: `${data.title} | FORMA Studio`,
        metaDescription: data.desc,
        h1: data.h1,
        city: city.name, service: null,
        intro: `${city.intro}\n\n${city.fact}`,
        bodyBlocks: [
          { heading: data.h1, text: `En FORMA Studio somos especialistas en reformas de oficinas corporativas en ${city.name}. Con +47 proyectos y 120.000 m² reformados, ofrecemos soluciones integrales con presupuesto cerrado.\n\nOperamos en ${city.zones}.` },
          { heading: `Zonas en ${city.name}`, text: city.neighborhoods },
          { heading: `¿Por qué FORMA Studio?`, text: `• Presupuesto cerrado sin desviaciones\n• Project manager dedicado\n• Entrega garantizada por contrato\n• Garantía post-obra de 2 años\n• +47 proyectos completados` },
        ],
        faqs: [
          { q: `¿Cuánto cuesta en ${city.name}?`, a: `Presupuestos cerrados. 919 934 658.` },
        ],
        relatedSlugs: [`reforma-oficinas-${city.id}`, `reforma-integral-oficinas-${city.id}`],
      });
    }
  }
  return pages;
}

// ─── EXPORT ───────────────────────────────────────────────

let cachedPages: SeoPage[] | null = null;

export function getAllPages(): SeoPage[] {
  if (cachedPages) return cachedPages;
  cachedPages = [
    ...generateCityPages(),                // 7
    ...generateServicePages(),              // 5
    ...generateServiceCityPages(),          // 35
    ...generateSectorCityPages(),           // 20×7 + 20 = 160
    ...generateSpaceTypePages(),            // 8×7 + 8 = 64
    ...generateSizeCityPages(),             // 4×7 + 4 = 32
    ...generateSectorServiceCityPages(),    // 10×3×7 = 210
    ...generateLongTailPages(),             // 14×7 = 98
    ...generateSectorSpaceCityPages(),      // 8×4×7 = 224
    ...generateSizeSectorCityPages(),       // 4×10×7 = 280
    ...generateExtraLongTailPages(),        // 14×7 = 98
    // TOTAL: ~1,213 unique pages
  ];
  const seen = new Set<string>();
  cachedPages = cachedPages.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });
  return cachedPages;
}

export function getPageBySlug(slug: string): SeoPage | undefined {
  const map = getPageMap();
  return map.get(slug);
}

let cachedMap: Map<string, SeoPage> | null = null;
function getPageMap(): Map<string, SeoPage> {
  if (cachedMap) return cachedMap;
  cachedMap = new Map(getAllPages().map((p) => [p.slug, p]));
  return cachedMap;
}

export function getAllSlugs(): string[] {
  return getAllPages().map((p) => p.slug);
}
