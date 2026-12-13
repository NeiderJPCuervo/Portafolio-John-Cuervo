/* =====================================================================
   DATA.JS — TODO EL CONTENIDO DEL PORTAFOLIO VIVE AQUÍ
   =====================================================================
   Para actualizar tu portafolio solo edita este archivo. script.js lo
   lee y construye la página. Reglas rápidas:
   - Los textos van entre comillas.
   - Si un campo dice null, esa parte simplemente no se muestra.
   - Para agregar un elemento a una lista, copia un bloque { ... } completo,
     pégalo con una coma antes y edita sus valores.
   ===================================================================== */

window.PORTFOLIO_DATA = {

  /* -------------------- 0. DATOS GENERALES / SEO -------------------- */
  meta: {
    siteTitle: "John Neider Cuervo Quintero — Desarrollador de software, datos y DevOps",
    siteDescription: "Portafolio de John Neider Cuervo Quintero: estudiante de Ingeniería de Software y Datos en Medellín. Observabilidad de agentes de IA con DevOps, sistemas de inventario, punto de venta y dashboards de datos industriales.",
    navName: "John Cuervo"
  },

  /* -------------------- 1. HERO -------------------- */
  hero: {
    availability: "Disponible para trabajar",
    nameLine1: "John Neider",
    nameLine2: "Cuervo Quintero",
    // Roles que se escriben y borran bajo el nombre. Pon [] para ocultar la línea.
    roles: ["Desarrollador Python", "DevOps y observabilidad", "Analista de datos", "Frontend React"],
    headline: "Construyo software para problemas reales de operación: control de inventario, puntos de venta, dashboards que convierten datos de planta en decisiones y una plataforma para operar agentes de IA en producción.",
    roleLine: "Estudiante de Ingeniería de Software y Datos · IU Digital de Antioquia",

    // Foto de perfil (cuadrada). Pon null para mostrar tus iniciales.
    photo: "assets/john-cuervo-160.jpg",

    // Hoja de vida: guarda tu PDF como cv.pdf en esta carpeta y cambia null
    // por "cv.pdf". Aparecerá un botón "Descargar CV" en el menú y el hero.
    cv: null,

    primaryCta: { label: "Ver proyectos", href: "#proyectos" },
    secondaryCta: { label: "Contactarme", href: "#contacto" },

    // Ficha lateral tipo "registro de inventario"
    idCard: {
      code: "REG · JNCQ-2026",
      estado: "Disponible",
      campos: [
        { k: "Busco", v: "Empleo en desarrollo de software / datos" },
        { k: "Stack", v: "Python · SQL · React · Docker · Kubernetes" },
        { k: "En producción", v: "Control de mercancía en la empresa donde trabajo" },
        { k: "Ubicación", v: "Medellín, Colombia" }
      ]
    }
  },

  /* Cifras bajo el hero. Usa solo datos verificables en tus proyectos. */
  highlights: [
    { num: "1", label: "sistema en producción dentro de la empresa donde trabajo" },
    { num: "34", label: "señales de sensores organizadas en un dashboard industrial" },
    { num: "489", label: "paros de planta detectados automáticamente en 4 meses de datos" },
    { num: "192", label: "pruebas automáticas en el CI de la Torre de Control IA" }
  ],

  /* -------------------- 2. PROYECTOS -------------------- */
  projects: {
    kicker: "01 · Proyectos",
    title: "Proyectos destacados",
    lede: "Cada proyecto parte de un problema concreto. En cada uno cuento qué había que resolver, cómo lo construí y qué resultado dio.",

    // Categorías del filtro. "all" siempre debe existir.
    filters: [
      { id: "all", label: "Todos" },
      { id: "gestion", label: "Software de gestión" },
      { id: "datos", label: "Datos" },
      { id: "web", label: "Web" },
      { id: "devops", label: "DevOps y nube" }
    ],

    /* Proyectos grandes, en formato caso de estudio.
       status.tone: "green" (en producción), "blue" (demo), "gray" (finalizado), "violet" (académico)
       visual: usa "image" si tienes captura; si no, "table" dibuja una ventana con módulos. */
    featured: [
      {
        code: "OBS-01",
        type: "Plataforma DevOps · Observabilidad de IA",
        name: "Torre de Control IA",
        status: { label: "Demo en vivo", tone: "blue" },
        categories: ["devops", "datos", "web"],
        summary: "Plataforma para observar y operar agentes de IA en producción: cada respuesta trae su costo, latencia, calidad y traza, y cada alerta llega con su runbook.",
        problem: "Un agente de IA en producción puede fallar, ponerse lento, gastar de más o ser engañado con prompt injection, y sin telemetría nadie se entera hasta que el cliente se queja. El cuello de botella de la IA no es el modelo: es operarlo.",
        solution: "Un agente de ejemplo (el asistente de una ferretería, en FastAPI con herramientas sobre SQLite) emite trazas, métricas y logs con OpenTelemetry hacia Prometheus, Tempo y Loki. Tres dashboards de Grafana muestran señales doradas, SLO, costos en dólares y ataques bloqueados; siete alertas como código avisan por Telegram, y una consola web en React muestra la telemetría de cada respuesta. Todo arranca con un comando, en Docker Compose o en Kubernetes.",
        result: "En un simulacro de caos real la alerta crítica se disparó a los 6 minutos con su runbook y el sistema volvió a la normalidad tras la recuperación. Lo respaldan 192 pruebas automáticas y 23 preguntas doradas, y cada versión (ya va en la v0.2.0) se publica con imágenes escaneadas, SBOM y procedencia firmada.",
        decisions: [
          "Proveedor de IA simulado por defecto: todo el stack corre gratis en un portátil de 6 GB y en el CI; Ollama o Claude se activan con un comando.",
          "Modo guardián: al 80 % del tope de gasto diario baja de Opus a Haiku y al 100 % pasa al simulado; si un modelo falla o se pone lento, baja un escalón solo.",
          "El prompt injection se bloquea antes de llegar al modelo (cuesta $0), y un evaluador revisa cada respuesta para publicar un SLO de calidad.",
          "Dashboards, alertas y despliegue como código: Kustomize con Pod Security restricted, y el CI despliega en un clúster k3d real en cada PR."
        ],
        stack: ["Python", "FastAPI", "OpenTelemetry", "Prometheus", "Grafana", "Docker", "Kubernetes", "GitHub Actions", "React", "TypeScript"],
        image: {
          src: "assets/projects/torre-control-ia.webp",
          alt: "Consola de la Torre de Control IA: tarjetas de solicitudes por minuto, tasa de error, latencia p95, calidad e intentos de injection; un chat con el agente de la ferretería donde cada respuesta muestra herramientas, tokens, costo y latencia, un intento de prompt injection bloqueado, y paneles de presupuesto de error, modo guardián y gasto.",
          width: 1440,
          height: 900,
          frameTitle: "torre-control-ia · demo en vivo"
        },
        table: null,
        roles: null,
        links: {
          code: "https://github.com/NeiderJPCuervo/torre-control-ia",
          demo: "https://neiderjpcuervo.github.io/torre-control-ia/"
        },
        note: null
      },
      {
        code: "DASH-02",
        type: "Dashboard web · Datos industriales",
        name: "Monitoreo de planta hidratadora de cal",
        status: { label: "Demo funcional", tone: "blue" },
        categories: ["datos", "web"],
        summary: "Dashboard que convierte cuatro meses de lecturas de sensores en KPIs, alarmas y una línea de tiempo de paros.",
        problem: "Las lecturas de mayo a agosto de la planta estaban repartidas en archivos Excel mensuales. Era imposible ver de un vistazo cuándo se detuvo la planta o qué equipo superó sus límites.",
        solution: "Un script ETL en Node.js lee los Excel, normaliza 34 señales y precalcula promedios diarios, horarios y KPIs por mes. El frontend en React + Recharts organiza las señales en 7 áreas del proceso, con umbrales de alarma y filtro por mes.",
        result: "489 paros detectados automáticamente (836,9 h de planta detenida) y una disponibilidad global de 71,6 %, todo visible en una sola pantalla.",
        decisions: [
          "Un paro se detecta cuando pasan más de 15 minutos sin lecturas: una regla simple y fácil de explicar al equipo de operación.",
          "Los agregados se calculan una sola vez en el ETL, no en el navegador, para que las gráficas respondan rápido al cambiar de mes.",
          "Detección automática de sensores sin señal: cinco instrumentos llegaban planos en 0 y se marcan como \"Sin señal\" en vez de graficarse como si fueran datos reales.",
          "Mapeo explícito de los códigos de sensor (ej. TT 411201) a nombres legibles, para que el código sea fácil de mantener."
        ],
        stack: ["React", "Vite", "Recharts", "Node.js", "SheetJS (xlsx)"],
        image: {
          src: "assets/projects/dashboard-planta.webp",
          alt: "Dashboard de la planta: tarjetas de disponibilidad, paros y alarmas, línea de tiempo de estado operativo, un sensor marcado como sin señal y gráficas de temperatura por etapa.",
          width: 1440,
          height: 900,
          frameTitle: "planta-hidratadora · mayo–agosto"
        },
        table: null,
        roles: null,
        links: {
          code: "https://github.com/NeiderJPCuervo/DASHBOARD-DEMO",
          demo: "https://neiderjpcuervo.github.io/DASHBOARD-DEMO/"
        },
        note: null
      },
      {
        code: "INV-03",
        type: "Sistema interno · Inventario",
        name: "Gestión de mercancía en cava",
        status: { label: "En producción", tone: "green" },
        categories: ["gestion", "datos"],
        summary: "Registro de entradas y salidas de materia prima que reemplazó el control manual en la empresa donde trabajo.",
        problem: "El control de la materia prima que entraba y salía de la cava era manual: había errores, se perdía mercancía y no existía forma de auditar qué había pasado.",
        solution: "Desarrollé un sistema en Python con base de datos SQL donde cada ingreso y cada salida quedan registrados, con trazabilidad completa de qué entró, qué salió y cuándo.",
        result: "Hoy lo usa el personal de bodega, y administración puede auditar el inventario real en cualquier momento.",
        decisions: [
          "Prioricé que registrar un movimiento fuera rápido: si es lento, el personal de bodega deja de usarlo.",
          "Cada movimiento queda guardado con su fecha, así el historial sirve para auditar y no solo para consultar el stock."
        ],
        stack: ["Python", "SQL", "Control de inventario"],
        image: null,
        table: {
          frameTitle: "gestion_mercancia",
          headLeft: "Función",
          headRight: "Beneficio",
          rows: [
            { icon: "📥", name: "Registro de ingreso", value: "Sin pérdidas" },
            { icon: "📤", name: "Registro de salida", value: "Trazabilidad" },
            { icon: "🧊", name: "Control de cava", value: "Stock real" },
            { icon: "🔎", name: "Historial de movimientos", value: "Auditoría" }
          ]
        },
        roles: null,
        links: { code: null, demo: null },
        note: "Código privado: es un sistema interno de la empresa."
      },
      {
        code: "POS-04",
        type: "App de escritorio · Punto de venta",
        name: "Sistema POS para ferretería",
        status: { label: "Finalizado", tone: "gray" },
        categories: ["gestion"],
        summary: "Aplicación de escritorio para vender, controlar el stock y revisar los números de una ferretería desde un solo lugar.",
        problem: "Una ferretería pequeña necesita vender, saber qué tiene en bodega, cuándo reponer y cómo van sus números, sin depender de cuadernos ni hojas de cálculo.",
        solution: "App en Python con Tkinter y SQLite organizada en 5 módulos: productos, categorías, inventario con alertas de reposición, ventas con carrito e historial, y reportes con KPIs del negocio. Incluye además una versión de consola del mismo sistema.",
        result: "Cada venta descuenta el stock automáticamente y queda registrada con número correlativo (V-00001…), así el inventario siempre coincide con lo vendido.",
        decisions: [
          "La venta se guarda en una sola transacción: cabecera, detalle y descuento de stock se confirman juntos o se revierten si algo falla.",
          "El carrito valida el stock disponible, contando lo que ya se agregó, antes de aceptar un producto.",
          "La interfaz se adapta al DPI y al tamaño de fuente de cada pantalla, con barra lateral colapsable."
        ],
        stack: ["Python", "SQLite", "Tkinter"],
        image: null,
        table: {
          frameTitle: "ferreteria_gui.py",
          headLeft: "Módulo",
          headRight: "Función",
          rows: [
            { icon: "📦", name: "Productos", value: "Alta, precios y stock" },
            { icon: "⚙", name: "Categorías", value: "Familias de producto" },
            { icon: "🗂", name: "Inventario", value: "Alertas de reposición" },
            { icon: "🧾", name: "Ventas", value: "Carrito e historial" },
            { icon: "📊", name: "Reportes", value: "KPIs y críticos" }
          ]
        },
        roles: null,
        links: {
          code: "https://github.com/NeiderJPCuervo/Sistema-de-Inventario-Ferre",
          demo: null
        },
        note: null
      }
    ],

    /* Proyectos más pequeños, en tarjetas compactas.
       visual: "image" (captura), "snippet" (líneas de código reales) o "steps" (fases). */
    more: [
      {
        code: "OPS-05",
        name: "Galaxy A55: del scraping a la nube",
        status: { label: "Académico · en la nube", tone: "violet" },
        categories: ["devops", "datos", "web"],
        summary: "Scraper de Mercado Libre Colombia que terminó como app web probada, empaquetada en Docker y desplegada sola en la nube.",
        details: "Captura con Selenium, BeautifulSoup y Scrapy, análisis con pandas y una app FastAPI con tablero y API REST con filtros. El CI corre ruff y pytest en Python 3.12 y 3.13 y prueba la imagen Docker; Render solo despliega main cuando los checks pasan, y un workflow verifica que producción sirva el commit validado.",
        stack: ["Python", "FastAPI", "Scrapy", "Docker", "GitHub Actions"],
        visual: {
          type: "steps",
          title: "pipeline CI/CD",
          lines: [
            "Issue y rama feature/*",
            "PR: ruff + pytest (3.12 y 3.13)",
            "Imagen Docker + smoke test",
            "Render despliega si el CI pasa",
            "/salud confirma el commit"
          ]
        },
        links: { code: "https://github.com/NeiderJPCuervo/EA3-DevOps-Scraping-GalaxyA55", demo: "https://neiderjpcuervo.github.io/EA3-DevOps-Scraping-GalaxyA55/" }
      },
      {
        code: "WEB-06",
        name: "Plataforma de películas y series",
        status: { label: "Académico", tone: "violet" },
        categories: ["web", "gestion"],
        summary: "API REST y aplicación React para administrar géneros, directores, productoras, tipos y el catálogo de películas y series.",
        details: "La API en Express y MongoDB aplica las reglas del caso de estudio: una producción solo acepta género, director y productora activos (400), el serial y la URL no se repiten (409) y no se borra un registro en uso. Se prueba con supertest sobre una MongoDB en memoria. El frontend en React consume la API con Axios y React Router.",
        stack: ["Node.js", "Express", "MongoDB", "React", "Vite"],
        visual: {
          type: "steps",
          title: "api-rest + app-react",
          lines: [
            "MongoDB: 5 colecciones con Mongoose",
            "API REST con Express",
            "Reglas de negocio (400 y 409)",
            "Pruebas con supertest",
            "Frontend en React 19 + Vite"
          ]
        },
        links: {
          code: "https://github.com/NeiderJPCuervo/api-rest-peliculas-iud",
          more: [{ label: "Ver frontend", href: "https://github.com/NeiderJPCuervo/app-react-peliculas-iud" }],
          demo: null
        }
      },
      {
        code: "SIM-07",
        name: "Simulación de colas bancarias",
        status: { label: "Finalizado", tone: "gray" },
        categories: ["datos"],
        summary: "Modelo Monte Carlo que compara configuraciones de cajeros para reducir la espera de los clientes de un banco.",
        details: "Simula una jornada de 8 horas con 10 réplicas, llegadas y servicios exponenciales, y dos tipos de transacción con cuatro velocidades de atención. Calcula la espera en cola (Wq) y la utilización de los cajeros (ρ = λ/cμ), y recomienda agregar cajeros si Wq > 5 min o ρ > 85 %.",
        stack: ["Python", "NumPy", "pandas", "Monte Carlo"],
        visual: {
          type: "snippet",
          title: "simu2.py",
          lines: [
            "# ¿Se necesita un nuevo cajero?",
            "# Umbral: Wq > 5 min o ρ > 0.85",
            "necesario = overall_wait > 5.0 or rho > 0.85",
            "",
            "# Cajeros dedicados (retiros, pagos)",
            "configs = [(1, 2), (2, 1)]"
          ]
        },
        links: { code: "https://github.com/NeiderJPCuervo/Simulacion_Banco", demo: null }
      },
      {
        code: "BIG-08",
        name: "Big Data con Databricks",
        status: { label: "Académico · en pareja", tone: "violet" },
        categories: ["datos"],
        summary: "Análisis de un dataset de calidad del aire de Kaggle en Databricks, resuelto en equipo de dos.",
        details: "Diseñamos el esquema con StructType, cargamos los datos como tabla Delta en Unity Catalog y validamos su calidad (nulos, estadísticas, agrupaciones, top 10 de países) con PySpark y Spark SQL en paralelo, comparando ambos enfoques y sus planes de ejecución.",
        stack: ["Databricks", "PySpark", "Spark SQL", "Delta Lake"],
        visual: {
          type: "steps",
          title: "notebook · 5 fases",
          lines: [
            "Diseño del esquema",
            "Configuración del entorno",
            "Carga y tabla Delta",
            "Validaciones Spark ⇄ SQL",
            "Comparación de enfoques"
          ]
        },
        links: { code: "https://github.com/NeiderJPCuervo/Actividad_2_BigData", demo: null }
      },
      {
        code: "WEB-09",
        name: "Amigo Secreto",
        status: { label: "Finalizado", tone: "gray" },
        categories: ["web"],
        summary: "App web para sorteos rápidos: agrega nombres con validación, los muestra en vivo y elige uno al azar.",
        details: "Validación de entradas vacías, lista que se actualiza en tiempo real y opción para reiniciar el juego. Construida sin librerías, con manipulación directa del DOM.",
        stack: ["HTML", "CSS", "JavaScript"],
        visual: {
          type: "image",
          src: "assets/projects/amigo-secreto.webp",
          alt: "Pantalla de Amigo Secreto con el campo para escribir nombres y los botones Sortear amigo y Reiniciar juego.",
          width: 1280,
          height: 800,
          title: "amigo-secreto"
        },
        links: { code: "https://github.com/NeiderJPCuervo/juego-del-amigo-secreto", demo: "https://neiderjpcuervo.github.io/juego-del-amigo-secreto/" }
      }
    ]
  },

  /* -------------------- 3. SOBRE MÍ -------------------- */
  about: {
    kicker: "02 · Sobre mí",
    title: "Aprendo construyendo cosas que alguien usa",
    paragraphs: [
      "Soy estudiante de Ingeniería de Software y Datos en la IU Digital de Antioquia. Estudio y trabajo al mismo tiempo, y esa combinación define cómo programo: primero entiendo el problema de la persona que va a usar el sistema y después elijo la herramienta.",
      "Mi primer sistema en producción nació en mi trabajo: el control de la mercancía en la cava era manual y se perdía producto. Lo resolví con Python y SQL. Desde entonces he construido un punto de venta para una ferretería, un dashboard industrial en React y análisis de datos con Python y Spark. Mi proyecto más completo es la Torre de Control IA, donde aprendí a operar software como en producción: contenedores, Kubernetes, telemetría, alertas y CI/CD.",
      "Aprendo rápido lo que un proyecto necesite y disfruto el trabajo en equipo: las mejores soluciones de software surgen del intercambio de ideas y de decisiones tomadas en conjunto."
    ],
    principlesTitle: "Cómo trabajo",
    principles: [
      { title: "Funcional primero", text: "Que resuelva el problema real: que la mercancía no se pierda, que la venta cuadre, que el paro se vea." },
      { title: "Pensado para quien lo usa", text: "Interfaces claras para el personal de bodega o los vendedores, no para programadores." },
      { title: "Aprendo lo que haga falta", text: "De Tkinter a React, de SQLite a Spark, según lo pida el proyecto." },
      { title: "Decisiones en equipo", text: "Prefiero discutir una decisión técnica con el equipo antes que tomarla a ciegas." }
    ]
  },

  /* -------------------- 4. HABILIDADES -------------------- */
  skills: {
    kicker: "03 · Habilidades",
    title: "Con qué construyo",
    lede: "Cada habilidad está respaldada por al menos un proyecto de esta página.",
    groups: [
      {
        name: "Lenguajes",
        items: ["Python", "SQL", "JavaScript", "Java"],
        evidence: "Torre, POS, inventario y simulación en Python · dashboard y API de películas en JavaScript · POO en Java"
      },
      {
        name: "Web y APIs",
        items: ["HTML", "CSS", "React", "TypeScript", "Vite", "FastAPI", "Node.js / Express", "MongoDB"],
        evidence: "Consola de la Torre · dashboard de planta · API de películas · este portafolio"
      },
      {
        name: "Datos",
        items: ["SQLite / MySQL", "pandas", "NumPy", "PySpark", "Spark SQL", "Databricks", "ETL", "Web scraping"],
        evidence: "ETL del dashboard · scraping del Galaxy A55 · simulación bancaria · Big Data con Databricks"
      },
      {
        name: "Escritorio",
        items: ["Tkinter", "Diseño de interfaces"],
        evidence: "Sistema POS para ferretería"
      },
      {
        name: "Buenas prácticas",
        items: ["POO", "Diseño de bases de datos", "Transacciones SQL", "Calidad de datos", "KPIs y reportes"],
        evidence: "POS para ferretería · gestión de mercancía · dashboard de planta"
      },
      {
        name: "DevOps y nube",
        items: ["Git & GitHub", "GitHub Actions", "Docker", "Kubernetes", "OpenTelemetry", "Prometheus", "Grafana", "Netlify"],
        evidence: "Torre de Control IA: Compose, k3d con Kustomize, CI/CD y observabilidad · este sitio en Netlify"
      }
    ]
  },

  /* -------------------- 5. TRAYECTORIA -------------------- */
  trayectoria: {
    kicker: "04 · Trayectoria",
    title: "Formación y experiencia",   // se usa cuando hay experiencia
    titleSoloFormacion: "Formación",    // se usa mientras "experiencia" esté vacía

    /* Experiencia laboral: si la agregas, aparece una columna nueva.
       Ejemplo (copia, quita las barras // y edita):
       { year: "2025 — Actual", name: "Tu cargo", org: "Nombre de la empresa", tag: "Actual",
         text: "Desarrollé el sistema de gestión de mercancía que hoy usa la bodega." } */
    experiencia: [],

    formacion: [
      {
        year: "2024 — 2026",
        name: "Ingeniería de Software y Datos",
        org: "Institución Universitaria Digital de Antioquia (IU Digital)",
        tag: "En curso",
        text: null
      }
      /* Agrega aquí cursos o certificaciones con el mismo formato:
         { year: "2025", name: "Nombre del curso", org: "Plataforma o institución", tag: "Certificado", text: null } */
    ]
  },

  /* -------------------- 6. CONTACTO -------------------- */
  contact: {
    title: "¿Tienes una vacante? Hablemos.",
    text: "Busco empleo en desarrollo de software o datos, donde pueda aportar desde el primer día y seguir creciendo junto a un equipo con experiencia. Respondo rápido.",
    email: "jhonlds155@gmail.com",
    linkedin: { label: "/in/john-neider-cuervo-quintero", url: "https://www.linkedin.com/in/john-neider-cuervo-quintero/" },
    github: { label: "/NeiderJPCuervo", url: "https://github.com/NeiderJPCuervo" },
    phoneDisplay: "+57 322 681 6736",
    phoneHref: "+573226816736"
  },

  /* -------------------- 7. PIE DE PÁGINA -------------------- */
  footer: {
    name: "John Neider Cuervo Quintero",
    madeWith: "Diseñado y programado a mano con HTML, CSS y JavaScript.",
    sourceUrl: "https://github.com/NeiderJPCuervo/Portafolio-John-Cuervo"
  }
};
