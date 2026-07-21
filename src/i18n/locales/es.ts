import type { Translation } from "./en";

export const es: Translation = {
  meta: { lang: "es", name: "Español", flag: "🇪🇸" },

  nav: {
    platform: "Plataforma",
    solutions: "Soluciones",
    pricing: "Precios",
    company: "Empresa",
    signIn: "Iniciar sesión",
    getStarted: "Comenzar",
    mega: {
      platform: [
        { label: "Agentes IA", desc: "Ejecución autónoma de tareas" },
        { label: "Automatizaciones", desc: "Constructor visual de flujos" },
        { label: "Flujos de trabajo", desc: "Lógica y ramificaciones" },
        { label: "Centro de integraciones", desc: "Más de 2.400 conectores" },
        { label: "Almacén de datos", desc: "Almacenamiento compartido" },
        { label: "Gobernanza", desc: "Cumplimiento y auditoría" },
      ],
      solutions: [
        { label: "Operaciones IT", desc: "Automatización de incidencias" },
        { label: "Marketing", desc: "Orquestación de campañas" },
        { label: "Ventas", desc: "Automatización del pipeline" },
        { label: "Finanzas", desc: "Facturación e informes" },
        { label: "Experiencia del cliente", desc: "Soporte y flujos CX" },
        { label: "Recursos humanos", desc: "RRHH e incorporación" },
      ],
      company: [
        { label: "Nosotros", desc: "Nuestra historia y equipo" },
        { label: "Enterprise", desc: "Planes y soporte a medida" },
        { label: "Seguridad", desc: "Cumplimiento y confianza" },
      ],
    },
  },

  hero: {
    badge: "Plataforma empresarial de automatización con IA",
    headline1: "Automatiza todo.",
    headline2: "Escala con inteligencia.",
    sub: "BitGenius conecta tus herramientas, automatiza tus flujos de trabajo y despliega agentes IA que trabajan las 24 horas — para que tu equipo pueda centrarse en lo que solo los humanos pueden hacer.",
    cta1: "Empieza gratis",
    cta2: "Ver la plataforma",
    trust: "Sin tarjeta de crédito · Prueba gratuita de 14 días · Cancela cuando quieras",
  },

  stats: [
    { label: "Horas automatizadas", sub: "por trimestre en todos los clientes" },
    { label: "ROI medio", sub: "en los primeros 6 meses" },
    { label: "SLA de disponibilidad", sub: "garantía empresarial" },
    { label: "Integraciones", sub: "conectores nativos disponibles" },
  ],

  quote: {
    text: "\"BitGenius es la plataforma de automatización que siempre quisimos. Es la capa que faltaba entre nuestras herramientas y la forma en que realmente trabajamos.\"",
    name: "James Kaplan",
    role: "CTO · Vercel",
  },

  capabilities: {
    sectionLabel: "Capacidades de la plataforma",
    headline: "Cuatro capas de automatización",
    sub: "Desde flujos simples de disparo y acción hasta agentes IA completamente autónomos, BitGenius escala con tu ambición.",
    items: [
      { title: "Agentes IA", desc: "Agentes autónomos que razonan, planifican y ejecutan tareas complejas de varios pasos sin intervención humana." },
      { title: "Automatizaciones visuales", desc: "Constructor de flujos con arrastrar y soltar para cualquier proceso. Sin código, con potencia empresarial." },
      { title: "Flujos inteligentes", desc: "Lógica condicional, rutas ramificadas, gestión de errores y monitorización en tiempo real en un solo lienzo." },
      { title: "Centro de integraciones", desc: "Conecta con más de 2.400 aplicaciones y servicios mediante conectores predefinidos o un módulo HTTP universal." },
    ],
    learnMore: "Saber más",
  },

  solutions: {
    sectionLabel: "Soluciones por equipo",
    headline: "Diseñado para cada departamento",
    sub: "Plantillas de automatización y agentes IA específicos para cada función de tu organización.",
    items: [
      { label: "Operaciones IT", desc: "Autorreparación, enrutamiento de incidencias y monitorización de infraestructura a escala." },
      { label: "Marketing", desc: "Orquestación de campañas, nutrición de leads y canales de distribución de contenido." },
      { label: "Ventas", desc: "Automatización del pipeline, secuencias de prospección y sincronización del CRM sin trabajo manual." },
      { label: "Finanzas", desc: "Procesamiento de facturas, flujos de aprobación de gastos e informes financieros en tiempo real." },
      { label: "Experiencia del cliente", desc: "Enrutamiento inteligente de tickets, chatbots con IA y gestión de SLA." },
      { label: "Recursos humanos", desc: "Flujos de incorporación, automatización de RRHH y analítica de personal en cada punto de contacto." },
    ],
    explore: "Explorar solución",
  },

  clientLogos: {
    label: "La confianza de equipos de ingeniería y operaciones en",
  },

  pricing: {
    sectionLabel: "Precios",
    headline: "Precios simples y transparentes",
    sub: "Empieza gratis, escala sin fricciones. Sin tarifas ocultas ni facturas sorpresa.",
    monthly: "Mensual",
    annual: "Anual",
    saveLabel: "-20%",
    mostPopular: "Más popular",
    customPrice: "A medida",
    perMonth: "/mes",
    addonsHeadline: "Complementos",
    addonsSub: "Amplía cualquier plan con módulos opcionales.",
    compareFull: "Comparativa completa",
    compareSub: "Todo lo incluido en cada plan.",
    billingMonthly: "Facturación mensual",
    billingAnnual: "Facturación anual",
    save20: "Ahorra 20%",
    plans: [
      {
        name: "Starter",
        tagline: "Para equipos en crecimiento",
        features: ["5 usuarios incluidos", "10.000 operaciones/mes", "Más de 500 integraciones", "Soporte comunitario", "Panel de análisis básico", "SLA de disponibilidad 99%"],
        cta: "Empezar prueba gratuita",
      },
      {
        name: "Growth",
        tagline: "Más popular",
        features: ["25 usuarios incluidos", "100.000 operaciones/mes", "Más de 2.400 integraciones", "Soporte prioritario (24 h)", "Análisis avanzado", "SLA de disponibilidad 99,9%", "Agentes IA (acceso beta)", "Webhooks y HTTP personalizados"],
        cta: "Empezar prueba gratuita",
      },
      {
        name: "Enterprise",
        tagline: "Para grandes organizaciones",
        features: ["Usuarios ilimitados", "Operaciones ilimitadas", "Todas las integraciones + personalizadas", "CSM dedicado", "Análisis y exportaciones personalizadas", "SLA personalizado (hasta 99,99%)", "Agentes IA (acceso completo)", "SSO / SAML 2.0", "Registros de auditoría completos", "Despliegue on-premise"],
        cta: "Contactar con ventas",
      },
    ],
    addons: [
      { name: "Pack de créditos IA", desc: "500.000 tokens IA adicionales al mes para tareas de Agentes. Se acumulan mensualmente." },
      { name: "Seguridad avanzada", desc: "SOC 2 Tipo II, HIPAA BAA y opciones de residencia de datos personalizada." },
      { name: "Marca blanca", desc: "Elimina la marca BitGenius y sirve flujos bajo tu propio dominio." },
    ],
    tableHeaders: ["Función", "Starter", "Growth", "Enterprise"],
    tableRows: [
      ["Usuarios", "5", "25", "Ilimitados"],
      ["Operaciones mensuales", "10.000", "100.000", "Ilimitadas"],
      ["Integraciones", "+500", "+2.400", "Todas + personalizadas"],
      ["Agentes IA", "—", "Beta", "Acceso completo"],
      ["Soporte", "Comunidad", "Prioritario (24 h)", "CSM dedicado"],
      ["SLA disponibilidad", "99%", "99,9%", "Personalizado"],
      ["Registros de auditoría", "—", "30 días", "Ilimitados"],
      ["SSO / SAML", "—", "—", "✓"],
      ["Opción on-premise", "—", "—", "✓"],
      ["Residencia de datos personalizada", "—", "—", "✓"],
    ],
  },

  testimonials: {
    sectionLabel: "Casos de éxito",
    headline: "Lo que dicen los equipos",
    items: [
      { quote: "BitGenius redujo nuestro tiempo de respuesta a incidencias en un 73%. Lo que antes llevaba 40 minutos a nuestro equipo de guardia ahora se resuelve automáticamente en menos de 3." },
      { quote: "Automatizamos el 94% de nuestras operaciones de marketing. El equipo ahora se centra en estrategia, no en hojas de cálculo. El ROI fue visible en la segunda semana." },
      { quote: "La incorporación de nuevos empleados tardaba 3 días de coordinación manual. BitGenius lo redujo a una sola mañana, sin ningún ticket de IT." },
    ],
  },

  faq: {
    sectionLabel: "FAQ",
    headline: "Preguntas frecuentes",
    items: [
      {
        q: "¿En qué se diferencia BitGenius de la RPA tradicional?",
        a: "La RPA tradicional graba y reproduce interacciones de interfaz de usuario, lo que la hace frágil cuando las interfaces cambian. BitGenius utiliza integraciones API-first con capas de razonamiento IA, por lo que tus automatizaciones se adaptan en lugar de romperse. Nuestros Agentes IA pueden manejar excepciones que detendrían un bot clásico.",
      },
      {
        q: "¿Cuál es la curva de aprendizaje para equipos no técnicos?",
        a: "La mayoría de los usuarios crean su primera automatización en menos de 20 minutos con nuestro constructor visual. Para flujos complejos, nuestro Asistente de Flujos IA genera la estructura inicial a partir de descripciones en lenguaje natural. Las sesiones de incorporación en vivo están incluidas en todos los planes de pago.",
      },
      {
        q: "¿Cómo funciona la facturación por operaciones?",
        a: "Una 'operación' es un paso ejecutado en un flujo: una consulta de datos, una llamada a la API, una transformación de archivo. Contamos los pasos de forma transparente, sin multiplicadores ocultos. Las operaciones no utilizadas se acumulan dentro del mes de facturación y recibirás alertas al 80% de consumo.",
      },
      {
        q: "¿Son seguros mis datos?",
        a: "Todos los datos están cifrados en tránsito (TLS 1.3) y en reposo (AES-256). Tenemos certificación SOC 2 Tipo II, cumplimos el RGPD y ofrecemos residencia de datos en la UE y EE. UU. El plan Enterprise añade soporte HIPAA BAA y claves de cifrado gestionadas por el cliente.",
      },
      {
        q: "¿Puedo conectar herramientas que no están en el catálogo?",
        a: "Sí. Cualquier herramienta con una API HTTP, webhook o punto de conexión OAuth se conecta a través de nuestro módulo HTTP universal. También ofrecemos un constructor de aplicaciones privadas para herramientas internas, y nuestro equipo de socios puede construir conectores certificados para clientes Enterprise.",
      },
    ],
  },

  cta: {
    headline1: "Empieza a automatizar en",
    headline2: "menos de 20 minutos.",
    sub: "Gratis para siempre en Starter. Sin necesidad de ingeniería. Tu primer flujo se entrega hoy.",
    cta1: "Empieza gratis",
    cta2: "Comparar planes",
  },

  footer: {
    tagline: "La plataforma de automatización que conecta todo tu stack y despliega agentes IA a escala.",
    product: "Producto",
    productLinks: ["Plataforma", "Centro de integraciones", "Agentes IA", "Plantillas", "Novedades"],
    solutionsLabel: "Soluciones",
    solutionLinks: ["Operaciones IT", "Marketing", "Ventas", "Finanzas", "Experiencia del cliente", "Recursos humanos"],
    companyLabel: "Empresa",
    companyLinks: ["Nosotros", "Enterprise", "Seguridad", "Blog", "Empleo", "Estado"],
    copyright: "© 2025 BitGenius, Inc. Todos los derechos reservados.",
    legal: ["Política de privacidad", "Términos de servicio", "Configuración de cookies"],
  },

  platform: {
    sectionLabel: "La plataforma",
    headline: "Infraestructura empresarial para automatización a escala.",
    sub: "Todas las capacidades que necesitas para automatizar cualquier proceso, conectar cualquier herramienta y desplegar agentes IA que nunca duermen.",
    features: [
      {
        title: "Motor de orquestación IA",
        desc: "Enrutamiento de LLM específico que selecciona el modelo adecuado para cada tarea, equilibrando coste, latencia y capacidad automáticamente.",
        detail: "Compatible con GPT-4o, Claude 3.5, Gemini 1.5 y modelos de código abierto mediante una API unificada. Tú defines la tarea; el motor elige el modelo.",
      },
      {
        title: "Constructor visual de flujos",
        desc: "Un lienzo infinito donde los equipos diseñan, prueban e iteran automatizaciones sin escribir una línea de código.",
        detail: "Colaboración en tiempo real, historial de versiones y reversión con un clic. Más de 150 plantillas de inicio para que tu primer flujo salga en minutos.",
      },
      {
        title: "Disparadores por eventos",
        desc: "Reacciona a cualquier cosa en tiempo real: webhooks, horarios, cambios en bases de datos, cargas de archivos, análisis de correos y más.",
        detail: "Latencia de disparo inferior a 100 ms en Growth y Enterprise. Programación en lenguaje natural: 'cada día laborable a las 9h en la zona horaria del usuario'.",
      },
      {
        title: "Almacén de datos",
        desc: "Almacenamiento estructurado integrado para el estado del flujo, resultados intermedios y datos compartidos entre flujos.",
        detail: "Hasta 10 GB en Growth, ilimitado en Enterprise. Consulta con SQL o con el constructor visual de filtros. Registro de auditoría completo incluido.",
      },
      {
        title: "Gobernanza y cumplimiento",
        desc: "Acceso basado en roles, puertas de aprobación, registros de auditoría completos y controles de cumplimiento en cada flujo.",
        detail: "Define quién puede crear, editar o ejecutar automatizaciones. Añade puntos de control humano para operaciones sensibles.",
      },
      {
        title: "Infraestructura global",
        desc: "Despliegue multirregión con conmutación automática por error, SLA de disponibilidad del 99,9% y entrada protegida contra DDoS.",
        detail: "Centros de datos en US-East, EU-West y APAC-South. Regiones personalizadas disponibles para clientes Enterprise.",
      },
    ],
    integrationsLabel: "Se integra de forma nativa con",
  },

  solutionDetails: {
    it: {
      sectionLabel: "Operaciones IT",
      headline: "De la extinción reactiva de incendios a la resiliencia proactiva.",
      sub: "BitGenius automatiza el triaje de incidencias, las comprobaciones de salud de infraestructura y las auditorías de cumplimiento — para que tu equipo se centre en la arquitectura, no en los tickets.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Enrutar y escalar incidencias automáticamente por gravedad y responsable",
        "Remediar fallos conocidos sin intervención humana",
        "Sincronizar cambios de infraestructura con tu CMDB en tiempo real",
        "Generar informes de cumplimiento en un horario configurable",
        "Aprovisionar y eliminar entornos bajo demanda",
      ],
      metricLabels: ["MTTR más rápido", "Menos incidencias P1", "Ahorrado por ingeniero/semana"],
      cta: "Explorar operaciones IT",
      templateCta: "Ver plantillas",
    },
    marketing: {
      sectionLabel: "Marketing",
      headline: "Campañas que se gestionan solas, insights que no esperan.",
      sub: "Orquesta el ciclo de vida completo de la campaña — desde la segmentación de listas hasta la distribución multicanal — con IA que aprende qué convierte.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Segmentar y enriquecer leads de cualquier fuente de entrada",
        "Activar secuencias de nutrición multicanal automáticamente",
        "Sincronizar datos de campaña entre herramientas en tiempo real",
        "Generar y probar con A/B el texto de anuncios con IA",
        "Entregar informes de rendimiento a Slack cada lunes a las 9h",
      ],
      metricLabels: ["Operaciones de marketing automatizadas", "Velocidad del pipeline", "Ahorrado por profesional/semana"],
      cta: "Explorar marketing",
      templateCta: "Ver plantillas",
    },
    sales: {
      sectionLabel: "Ventas",
      headline: "Tus comerciales cierran tratos. BitGenius hace todo lo demás.",
      sub: "Desde la puntuación de leads hasta la generación de contratos, automatiza la capa operativa de tu equipo de ingresos sin aumentar plantilla.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Puntuar y enrutar leads entrantes por score de ajuste al ICP",
        "Inscribir prospectos en secuencias de prospección personalizadas",
        "Mantener los datos del CRM limpios y sincronizados continuamente",
        "Alertar a los comerciales sobre señales de compra e intención en tiempo real",
        "Generar propuestas y contratos desde un solo registro del CRM",
      ],
      metricLabels: ["Incremento en la tasa de cierre", "Menos entrada manual en CRM", "Volumen de prospección"],
      cta: "Explorar ventas",
      templateCta: "Ver plantillas",
    },
    finance: {
      sectionLabel: "Finanzas",
      headline: "Cierra más rápido. Audita con más inteligencia. Opera con menos recursos.",
      sub: "Automatiza los procesos de alto volumen y propensos a errores que ralentizan a tu equipo financiero: facturación, aprobaciones, conciliación e informes.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Extraer y validar facturas con OCR impulsado por IA",
        "Enrutar aprobaciones por importe y código contable",
        "Conciliar transacciones entre sistemas cada noche",
        "Generar y distribuir informes financieros según el calendario",
        "Detectar anomalías automáticamente y escalarlas para revisión",
      ],
      metricLabels: ["Tiempo de procesamiento de facturas", "Precisión de conciliación", "Cierre mensual más rápido"],
      cta: "Explorar finanzas",
      templateCta: "Ver plantillas",
    },
    cx: {
      sectionLabel: "Experiencia del cliente",
      headline: "Resuelve más rápido, personaliza más profundo, escala sin esfuerzo.",
      sub: "Enrutamiento inteligente de tickets, respuestas redactadas por IA y seguimientos automatizados — para que tu equipo de soporte gestione lo que importa mientras BitGenius gestiona el resto.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Enrutar tickets al equipo correcto en menos de 2 segundos",
        "Redactar respuestas IA basadas en tu base de conocimiento",
        "Escalar automáticamente por riesgo de incumplimiento de SLA y nivel de cliente",
        "Activar encuestas NPS post-resolución automáticamente",
        "Sincronizar cada interacción con el CRM en tiempo real",
      ],
      metricLabels: ["Mejora de CSAT", "Primera respuesta más rápida", "Tickets resueltos por agente"],
      cta: "Explorar experiencia del cliente",
      templateCta: "Ver plantillas",
    },
    people: {
      sectionLabel: "Recursos humanos",
      headline: "Grandes experiencias de empleado, construidas sobre automatización.",
      sub: "Desde la carta de oferta hasta la baja, crea experiencias fluidas para cada empleado sin coordinación manual entre RRHH, IT y Finanzas.",
      useCasesLabel: "Casos de uso principales",
      useCases: [
        "Activar flujos de incorporación directamente desde tu ATS",
        "Aprovisionar cuentas en todas las herramientas automáticamente",
        "Enrutar aprobaciones de vacaciones y gastos de forma inteligente según la política",
        "Recopilar y analizar respuestas de encuestas de compromiso a escala",
        "Automatizar la baja y revocar accesos sin lagunas",
      ],
      metricLabels: ["Tiempo de incorporación (antes 3 días)", "Cumplimiento en la baja", "Ahorrado por proceso RRHH"],
      cta: "Explorar recursos humanos",
      templateCta: "Ver plantillas",
    },
  },

  company: {
    tabs: { about: "Nosotros", enterprise: "Enterprise", security: "Seguridad" },
    about: {
      sectionLabel: "Nuestra historia",
      headline: "Construimos la plataforma que siempre necesitamos.",
      p1: "BitGenius fue fundada en 2022 por un equipo de ingenieros que pasaron años viendo cómo personas talentosas se ahogaban en trabajo repetitivo y automatizable. Creemos — y seguimos creyendo — que el software debería hacer el trabajo tedioso para que los humanos puedan hacer el trabajo inteligente.",
      p2: "Hoy, BitGenius impulsa la automatización de más de 4.000 empresas en 60 países. Nuestra plataforma procesa más de 50 millones de operaciones cada trimestre, y acabamos de empezar.",
      statsLabel: "",
      companyStats: [
        { value: "2022", label: "Fundación" },
        { value: "+4.000", label: "Clientes" },
        { value: "60", label: "Países" },
        { value: "180", label: "Personas en el equipo" },
      ],
      valuesHeadline: "Nuestros valores",
      values: [
        { title: "Pensar primero en la automatización", desc: "Automatizamos nuestras propias operaciones antes de vender la plataforma a otros. Practicamos lo que predicamos." },
        { title: "Transparencia en las herramientas", desc: "Sin cajas negras. Cada acción de un agente BitGenius está registrada, es explicable y auditable." },
        { title: "Confianza a través de la fiabilidad", desc: "Tratamos el 99,9% de disponibilidad como un mínimo, no como un techo. Tu automatización es crítica — como la nuestra." },
        { title: "Humanos en el bucle", desc: "La IA gestiona el trabajo tedioso. Los humanos marcan la dirección. Diseñamos cada funcionalidad con ese equilibrio en mente." },
      ],
    },
    enterprise: {
      sectionLabel: "Enterprise",
      headline: "Diseñado para las exigencias de grandes organizaciones.",
      sub: "SLA personalizados, infraestructura dedicada, despliegues con un solo inquilino y un equipo de soluciones dedicado — todo lo que una empresa global necesita para automatizar a escala.",
      features: [
        { title: "Soporte dedicado", desc: "CSM y arquitecto de soluciones asignados, más línea de escalado de emergencia 24/7." },
        { title: "Residencia de datos personalizada", desc: "Despliega en tu región cloud elegida: UE, EE. UU. o trae tu propio cloud." },
        { title: "SSO y aprovisionamiento SCIM", desc: "SAML 2.0, OIDC y SCIM para la gestión automatizada del ciclo de vida del usuario." },
        { title: "Opción de inquilino único", desc: "Infraestructura aislada con recursos de cómputo y almacenamiento dedicados." },
        { title: "Integraciones personalizadas", desc: "Nuestro equipo de socios construye conectores certificados para tus sistemas propietarios." },
        { title: "Condiciones comerciales flexibles", desc: "Descuentos por volumen, acuerdos plurianuales y paquetes de compromiso de uso." },
      ],
      ctaHeadline: "Habla con nuestro equipo enterprise",
      ctaSub: "Diseñamos cada despliegue enterprise de forma individual. Encontremos la estructura adecuada para tu organización.",
      ctaBtn: "Agendar una llamada",
    },
    security: {
      sectionLabel: "Seguridad y cumplimiento",
      headline: "Tus datos están seguros. Lo demostramos.",
      sub: "BitGenius está construido con seguridad como prioridad. Cada componente está diseñado partiendo de que procesa datos empresariales sensibles.",
      panels: [
        { title: "Certificaciones", items: ["SOC 2 Tipo II (auditoría anual)", "Certificado ISO 27001", "RGPD cumplimiento pleno", "HIPAA BAA disponible"] },
        { title: "Protección de datos", items: ["TLS 1.3 en tránsito", "AES-256 en reposo", "Claves gestionadas por el cliente (Enterprise)", "Sin retención de datos en entradas IA"] },
        { title: "Control de acceso", items: ["Acceso basado en roles (RBAC)", "Autenticación multifactor (MFA)", "SAML 2.0 / SSO", "Registro de auditoría completo — cada acción"] },
        { title: "Fiabilidad", items: ["SLA de disponibilidad 99,9%", "Conmutación automática multirregional", "Entrada protegida contra DDoS", "Pruebas de penetración semanales"] },
      ],
      reviewHeadline: "¿Necesitas una revisión de seguridad?",
      reviewSub: "Proporcionamos documentación completa para revisiones de seguridad de proveedores, informes de pruebas de penetración y acuerdos DPA bajo petición.",
      reviewBtn: "Solicitar documentos de seguridad",
    },
  },
};
