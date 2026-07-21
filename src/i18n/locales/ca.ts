import type { Translation } from "./en";

export const ca: Translation = {
  meta: { lang: "ca", name: "Català", flag: "🏴" },

  nav: {
    platform: "Plataforma",
    solutions: "Solucions",
    pricing: "Preus",
    company: "Empresa",
    signIn: "Inicia sessió",
    getStarted: "Comença ara",
    mega: {
      platform: [
        { label: "Agents IA", desc: "Execució autònoma de tasques" },
        { label: "Automatitzacions", desc: "Constructor visual de fluxos" },
        { label: "Fluxos de treball", desc: "Lògica i ramificacions" },
        { label: "Centre d'integracions", desc: "Més de 2.400 connectors" },
        { label: "Magatzem de dades", desc: "Emmagatzematge compartit" },
        { label: "Governança", desc: "Compliment i auditoria" },
      ],
      solutions: [
        { label: "Operacions IT", desc: "Automatització d'incidències" },
        { label: "Màrqueting", desc: "Orquestació de campanyes" },
        { label: "Vendes", desc: "Automatització del pipeline" },
        { label: "Finances", desc: "Facturació i informes" },
        { label: "Experiència del client", desc: "Suport i fluxos CX" },
        { label: "Recursos humans", desc: "RRHH i incorporació" },
      ],
      company: [
        { label: "Nosaltres", desc: "La nostra història i equip" },
        { label: "Enterprise", desc: "Plans i suport a mida" },
        { label: "Seguretat", desc: "Compliment i confiança" },
      ],
    },
  },

  hero: {
    badge: "Plataforma empresarial d'automatització amb IA",
    headline1: "Automatitza-ho tot.",
    headline2: "Escala amb intel·ligència.",
    sub: "BitGenius connecta les teves eines, automatitza els teus fluxos de treball i desplega agents IA que treballen les 24 hores — perquè el teu equip pugui centrar-se en el que només els humans poden fer.",
    cta1: "Comença gratis",
    cta2: "Veure la plataforma",
    trust: "Sense targeta de crèdit · Prova gratuïta de 14 dies · Cancel·la quan vulguis",
  },

  stats: [
    { label: "Hores automatitzades", sub: "per trimestre a tots els clients" },
    { label: "ROI mitjà", sub: "en els primers 6 mesos" },
    { label: "SLA de disponibilitat", sub: "garantia empresarial" },
    { label: "Integracions", sub: "connectors natius disponibles" },
  ],

  quote: {
    text: "\"BitGenius és la plataforma d'automatització que sempre vam desitjar. És la capa que faltava entre les nostres eines i la manera en què realment treballem.\"",
    name: "James Kaplan",
    role: "CTO · Vercel",
  },

  capabilities: {
    sectionLabel: "Capacitats de la plataforma",
    headline: "Quatre capes d'automatització",
    sub: "Des de fluxos simples de disparador i acció fins a agents IA completament autònoms, BitGenius escala amb la teva ambició.",
    items: [
      { title: "Agents IA", desc: "Agents autònoms que raonen, planifiquen i executen tasques complexes de múltiples passos sense intervenció humana." },
      { title: "Automatitzacions visuals", desc: "Constructor de fluxos amb arrossegar i deixar anar per a qualsevol procés. Sense codi, amb potència empresarial." },
      { title: "Fluxos intel·ligents", desc: "Lògica condicional, rutes ramificades, gestió d'errors i monitoratge en temps real en un sol llenç." },
      { title: "Centre d'integracions", desc: "Connecta amb més de 2.400 aplicacions i serveis mitjançant connectors predefinits o un mòdul HTTP universal." },
    ],
    learnMore: "Saber-ne més",
  },

  solutions: {
    sectionLabel: "Solucions per equip",
    headline: "Dissenyat per a cada departament",
    sub: "Plantilles d'automatització i agents IA específics per a cada funció de la teva organització.",
    items: [
      { label: "Operacions IT", desc: "Autorreparació, enrutament d'incidències i monitoratge d'infraestructura a escala." },
      { label: "Màrqueting", desc: "Orquestació de campanyes, nutrició de leads i canals de distribució de contingut." },
      { label: "Vendes", desc: "Automatització del pipeline, seqüències de prospecció i sincronització del CRM sense feina manual." },
      { label: "Finances", desc: "Processament de factures, fluxos d'aprovació de despeses i informes financers en temps real." },
      { label: "Experiència del client", desc: "Enrutament intel·ligent de tiquets, chatbots amb IA i gestió de SLA." },
      { label: "Recursos humans", desc: "Fluxos d'incorporació, automatització de RRHH i analítica de personal en cada punt de contacte." },
    ],
    explore: "Explorar solució",
  },

  clientLogos: {
    label: "La confiança d'equips d'enginyeria i operacions a",
  },

  pricing: {
    sectionLabel: "Preus",
    headline: "Preus simples i transparents",
    sub: "Comença gratis, escala sense friccions. Sense tarifes ocultes ni factures sorpresa.",
    monthly: "Mensual",
    annual: "Anual",
    saveLabel: "-20%",
    mostPopular: "Més popular",
    customPrice: "A mida",
    perMonth: "/mes",
    addonsHeadline: "Complements",
    addonsSub: "Amplia qualsevol pla amb mòduls opcionals.",
    compareFull: "Comparativa completa",
    compareSub: "Tot el que s'inclou en cada pla.",
    billingMonthly: "Facturació mensual",
    billingAnnual: "Facturació anual",
    save20: "Estalvia 20%",
    plans: [
      {
        name: "Starter",
        tagline: "Per a equips en creixement",
        features: ["5 usuaris inclosos", "10.000 operacions/mes", "Més de 500 integracions", "Suport comunitari", "Tauler d'anàlisi bàsic", "SLA de disponibilitat 99%"],
        cta: "Comença la prova gratuïta",
      },
      {
        name: "Growth",
        tagline: "Més popular",
        features: ["25 usuaris inclosos", "100.000 operacions/mes", "Més de 2.400 integracions", "Suport prioritari (24 h)", "Anàlisi avançat", "SLA de disponibilitat 99,9%", "Agents IA (accés beta)", "Webhooks i HTTP personalitzats"],
        cta: "Comença la prova gratuïta",
      },
      {
        name: "Enterprise",
        tagline: "Per a grans organitzacions",
        features: ["Usuaris il·limitats", "Operacions il·limitades", "Totes les integracions + personalitzades", "CSM dedicat", "Anàlisi i exportacions personalitzades", "SLA personalitzat (fins al 99,99%)", "Agents IA (accés complet)", "SSO / SAML 2.0", "Registres d'auditoria complets", "Desplegament on-premise"],
        cta: "Contactar amb vendes",
      },
    ],
    addons: [
      { name: "Pack de crèdits IA", desc: "500.000 tokens IA addicionals al mes per a tasques d'Agents. S'acumulen mensualment." },
      { name: "Seguretat avançada", desc: "SOC 2 Tipus II, HIPAA BAA i opcions de residència de dades personalitzada." },
      { name: "Marca blanca", desc: "Elimina la marca BitGenius i serveix fluxos sota el teu propi domini." },
    ],
    tableHeaders: ["Funció", "Starter", "Growth", "Enterprise"],
    tableRows: [
      ["Usuaris", "5", "25", "Il·limitats"],
      ["Operacions mensuals", "10.000", "100.000", "Il·limitades"],
      ["Integracions", "+500", "+2.400", "Totes + personalitzades"],
      ["Agents IA", "—", "Beta", "Accés complet"],
      ["Suport", "Comunitat", "Prioritari (24 h)", "CSM dedicat"],
      ["SLA disponibilitat", "99%", "99,9%", "Personalitzat"],
      ["Registres d'auditoria", "—", "30 dies", "Il·limitats"],
      ["SSO / SAML", "—", "—", "✓"],
      ["Opció on-premise", "—", "—", "✓"],
      ["Residència de dades personalitzada", "—", "—", "✓"],
    ],
  },

  testimonials: {
    sectionLabel: "Casos d'èxit",
    headline: "Què en diuen els equips",
    items: [
      { quote: "BitGenius va reduir el nostre temps de resposta a incidències en un 73%. El que abans portava 40 minuts al nostre equip de guàrdia ara es resol automàticament en menys de 3." },
      { quote: "Hem automatitzat el 94% de les nostres operacions de màrqueting. L'equip ara es centra en l'estratègia, no en els fulls de càlcul. El ROI va ser visible a la segona setmana." },
      { quote: "La incorporació de nous empleats portava 3 dies de coordinació manual. BitGenius ho va reduir a un sol matí, sense cap tiquet de IT." },
    ],
  },

  faq: {
    sectionLabel: "FAQ",
    headline: "Preguntes freqüents",
    items: [
      {
        q: "En què es diferencia BitGenius de la RPA tradicional?",
        a: "La RPA tradicional grava i reprodueix interaccions d'interfície d'usuari, cosa que la fa fràgil quan les interfícies canvien. BitGenius utilitza integracions API-first amb capes de raonament IA, de manera que les teves automatitzacions s'adapten en lloc de trencar-se. Els nostres Agents IA poden gestionar excepcions que aturaria un bot clàssic.",
      },
      {
        q: "Quina és la corba d'aprenentatge per a equips no tècnics?",
        a: "La majoria dels usuaris creen la seva primera automatització en menys de 20 minuts amb el nostre constructor visual. Per a fluxos complexos, el nostre Assistent de Fluxos IA genera l'estructura inicial a partir de descripcions en llenguatge natural. Les sessions d'incorporació en viu estan incloses en tots els plans de pagament.",
      },
      {
        q: "Com funciona la facturació per operacions?",
        a: "Una 'operació' és un pas executat en un flux: una consulta de dades, una crida a l'API, una transformació de fitxer. Comptem els passos de manera transparent, sense multiplicadors ocults. Les operacions no utilitzades s'acumulen dins del mes de facturació i rebràs alertes al 80% de consum.",
      },
      {
        q: "Són segures les meves dades?",
        a: "Totes les dades estan xifrades en trànsit (TLS 1.3) i en repòs (AES-256). Tenim certificació SOC 2 Tipus II, complim el RGPD i oferim residència de dades a la UE i als EUA. El pla Enterprise afegeix suport HIPAA BAA i claus de xifrat gestionades pel client.",
      },
      {
        q: "Puc connectar eines que no estan al catàleg?",
        a: "Sí. Qualsevol eina amb una API HTTP, webhook o punt de connexió OAuth es connecta a través del nostre mòdul HTTP universal. També oferim un constructor d'aplicacions privades per a eines internes, i el nostre equip de socis pot construir connectors certificats per a clients Enterprise.",
      },
    ],
  },

  cta: {
    headline1: "Comença a automatitzar en",
    headline2: "menys de 20 minuts.",
    sub: "Gratis per sempre a Starter. Sense necessitat d'enginyeria. El teu primer flux s'entrega avui.",
    cta1: "Comença gratis",
    cta2: "Comparar plans",
  },

  footer: {
    tagline: "La plataforma d'automatització que connecta tot el teu stack i desplega agents IA a escala.",
    product: "Producte",
    productLinks: ["Plataforma", "Centre d'integracions", "Agents IA", "Plantilles", "Novetats"],
    solutionsLabel: "Solucions",
    solutionLinks: ["Operacions IT", "Màrqueting", "Vendes", "Finances", "Experiència del client", "Recursos humans"],
    companyLabel: "Empresa",
    companyLinks: ["Nosaltres", "Enterprise", "Seguretat", "Blog", "Feina", "Estat"],
    copyright: "© 2025 BitGenius, Inc. Tots els drets reservats.",
    legal: ["Política de privacitat", "Condicions del servei", "Configuració de cookies"],
  },

  platform: {
    sectionLabel: "La plataforma",
    headline: "Infraestructura empresarial per a automatització a escala.",
    sub: "Totes les capacitats que necessites per automatitzar qualsevol procés, connectar qualsevol eina i desplegar agents IA que mai no dormen.",
    features: [
      {
        title: "Motor d'orquestació IA",
        desc: "Enrutament de LLM específic que selecciona el model adequat per a cada tasca, equilibrant cost, latència i capacitat automàticament.",
        detail: "Compatible amb GPT-4o, Claude 3.5, Gemini 1.5 i models de codi obert mitjançant una API unificada. Tu defineixes la tasca; el motor tria el model.",
      },
      {
        title: "Constructor visual de fluxos",
        desc: "Un llenç infinit on els equips dissenyen, proven i iteraven automatitzacions sense escriure una línia de codi.",
        detail: "Col·laboració en temps real, historial de versions i reversió amb un clic. Més de 150 plantilles d'inici perquè el teu primer flux surti en minuts.",
      },
      {
        title: "Disparadors per esdeveniments",
        desc: "Reacciona a qualsevol cosa en temps real: webhooks, horaris, canvis en bases de dades, pujades de fitxers, anàlisi de correus i més.",
        detail: "Latència de disparador inferior a 100 ms a Growth i Enterprise. Programació en llenguatge natural: 'cada dia laborable a les 9h a la zona horària de l'usuari'.",
      },
      {
        title: "Magatzem de dades",
        desc: "Emmagatzematge estructurat integrat per a l'estat del flux, resultats intermedis i dades compartides entre fluxos.",
        detail: "Fins a 10 GB a Growth, il·limitat a Enterprise. Consulta amb SQL o amb el constructor visual de filtres. Registre d'auditoria complet inclòs.",
      },
      {
        title: "Governança i compliment",
        desc: "Accés basat en rols, portes d'aprovació, registres d'auditoria complets i controls de compliment en cada flux.",
        detail: "Defineix qui pot crear, editar o executar automatitzacions. Afegeix punts de control humà per a operacions sensibles.",
      },
      {
        title: "Infraestructura global",
        desc: "Desplegament multiregió amb commutació automàtica per error, SLA de disponibilitat del 99,9% i entrada protegida contra DDoS.",
        detail: "Centres de dades a US-East, EU-West i APAC-South. Regions personalitzades disponibles per a clients Enterprise.",
      },
    ],
    integrationsLabel: "S'integra de manera nativa amb",
  },

  solutionDetails: {
    it: {
      sectionLabel: "Operacions IT",
      headline: "De l'extinció reactiva d'incendis a la resiliència proactiva.",
      sub: "BitGenius automatitza el triatge d'incidències, les comprovacions de salut d'infraestructura i les auditories de compliment — perquè el teu equip es pugui centrar en l'arquitectura, no en els tiquets.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Enrutar i escalar incidències automàticament per gravetat i responsable",
        "Reparar fallades conegudes sense intervenció humana",
        "Sincronitzar canvis d'infraestructura amb el teu CMDB en temps real",
        "Generar informes de compliment en un horari configurable",
        "Aprovisionar i eliminar entorns sota demanda",
      ],
      metricLabels: ["MTTR més ràpid", "Menys incidències P1", "Estalviat per enginyer/setmana"],
      cta: "Explorar operacions IT",
      templateCta: "Veure plantilles",
    },
    marketing: {
      sectionLabel: "Màrqueting",
      headline: "Campanyes que es gestionen soles, insights que no esperen.",
      sub: "Orquestra el cicle de vida complet de la campanya — des de la segmentació de llistes fins a la distribució multicanal — amb IA que aprèn allò que converteix.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Segmentar i enriquir leads de qualsevol font d'entrada",
        "Activar seqüències de nutrició multicanal automàticament",
        "Sincronitzar dades de campanya entre eines en temps real",
        "Generar i provar amb A/B el text d'anuncis amb IA",
        "Lliurar informes de rendiment a Slack cada dilluns a les 9h",
      ],
      metricLabels: ["Operacions de màrqueting automatitzades", "Velocitat del pipeline", "Estalviat per professional/setmana"],
      cta: "Explorar màrqueting",
      templateCta: "Veure plantilles",
    },
    sales: {
      sectionLabel: "Vendes",
      headline: "Els teus comercials tanquen tractes. BitGenius fa tot la resta.",
      sub: "Des de la puntuació de leads fins a la generació de contractes, automatitza la capa operativa del teu equip d'ingressos sense augmentar la plantilla.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Puntuar i enrutar leads entrants per score d'ajust a l'ICP",
        "Inscriure prospectes en seqüències de prospecció personalitzades",
        "Mantenir les dades del CRM netes i sincronitzades contínuament",
        "Alertar els comercials sobre senyals de compra i intenció en temps real",
        "Generar propostes i contractes des d'un sol registre del CRM",
      ],
      metricLabels: ["Increment en la taxa de tancament", "Menys entrada manual al CRM", "Volum de prospecció"],
      cta: "Explorar vendes",
      templateCta: "Veure plantilles",
    },
    finance: {
      sectionLabel: "Finances",
      headline: "Tanca més ràpid. Audita amb més intel·ligència. Opera amb menys recursos.",
      sub: "Automatitza els processos d'alt volum i propensos a errors que alenteixen el teu equip financer: facturació, aprovacions, conciliació i informes.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Extreure i validar factures amb OCR impulsat per IA",
        "Enrutar aprovacions per import i codi comptable",
        "Conciliar transaccions entre sistemes cada nit",
        "Generar i distribuir informes financers segons el calendari",
        "Detectar anomalies automàticament i escalar-les per a revisió",
      ],
      metricLabels: ["Temps de processament de factures", "Precisió de conciliació", "Tancament mensual més ràpid"],
      cta: "Explorar finances",
      templateCta: "Veure plantilles",
    },
    cx: {
      sectionLabel: "Experiència del client",
      headline: "Resol més ràpid, personalitza més profund, escala sense esforç.",
      sub: "Enrutament intel·ligent de tiquets, respostes redactades per IA i seguiments automatitzats — perquè el teu equip de suport gestioni el que importa mentre BitGenius gestiona la resta.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Enrutar tiquets a l'equip correcte en menys de 2 segons",
        "Redactar respostes IA basades en la teva base de coneixement",
        "Escalar automàticament per risc d'incompliment de SLA i nivell de client",
        "Activar enquestes NPS post-resolució automàticament",
        "Sincronitzar cada interacció amb el CRM en temps real",
      ],
      metricLabels: ["Millora de CSAT", "Primera resposta més ràpida", "Tiquets resolts per agent"],
      cta: "Explorar experiència del client",
      templateCta: "Veure plantilles",
    },
    people: {
      sectionLabel: "Recursos humans",
      headline: "Grans experiències d'empleat, construïdes sobre automatització.",
      sub: "Des de la carta d'oferta fins a la baixa, crea experiències fluïdes per a cada empleat sense coordinació manual entre RRHH, IT i Finances.",
      useCasesLabel: "Casos d'ús principals",
      useCases: [
        "Activar fluxos d'incorporació directament des del teu ATS",
        "Aprovisionar comptes a totes les eines automàticament",
        "Enrutar aprovacions de vacances i despeses de manera intel·ligent segons la política",
        "Recollir i analitzar respostes d'enquestes de compromís a escala",
        "Automatitzar la baixa i revocar accessos sense llacunes",
      ],
      metricLabels: ["Temps d'incorporació (abans 3 dies)", "Compliment en la baixa", "Estalviat per procés RRHH"],
      cta: "Explorar recursos humans",
      templateCta: "Veure plantilles",
    },
  },

  company: {
    tabs: { about: "Nosaltres", enterprise: "Enterprise", security: "Seguretat" },
    about: {
      sectionLabel: "La nostra història",
      headline: "Vam construir la plataforma que sempre vam necessitar.",
      p1: "BitGenius va ser fundada el 2022 per un equip d'enginyers que van passar anys veient com persones amb talent s'ofegaven en feina repetitiva i automatitzable. Creiem — i seguim creient — que el programari hauria de fer la feina tediosa perquè els humans puguin fer la feina intel·ligent.",
      p2: "Avui, BitGenius impulsa l'automatització de més de 4.000 empreses a 60 països. La nostra plataforma processa més de 50 milions d'operacions cada trimestre, i tot just hem començat.",
      statsLabel: "",
      companyStats: [
        { value: "2022", label: "Fundació" },
        { value: "+4.000", label: "Clients" },
        { value: "60", label: "Països" },
        { value: "180", label: "Persones a l'equip" },
      ],
      valuesHeadline: "Els nostres valors",
      values: [
        { title: "Pensar primer en l'automatització", desc: "Automatitzem les nostres pròpies operacions abans de vendre la plataforma a altres. Practiquem el que prediquem." },
        { title: "Transparència en les eines", desc: "Sense caixes negres. Cada acció d'un agent BitGenius està registrada, és explicable i auditable." },
        { title: "Confiança a través de la fiabilitat", desc: "Tractem el 99,9% de disponibilitat com un mínim, no com un sostre. La teva automatització és crítica — com la nostra." },
        { title: "Humans en el bucle", desc: "La IA gestiona la feina tediosa. Els humans marquen la direcció. Dissenyem cada funcionalitat amb aquest equilibri en ment." },
      ],
    },
    enterprise: {
      sectionLabel: "Enterprise",
      headline: "Dissenyat per a les exigències de grans organitzacions.",
      sub: "SLA personalitzats, infraestructura dedicada, desplegaments amb un sol inquilí i un equip de solucions dedicat — tot el que una empresa global necessita per automatitzar a escala.",
      features: [
        { title: "Suport dedicat", desc: "CSM i arquitecte de solucions assignats, més línia d'escalat d'emergència 24/7." },
        { title: "Residència de dades personalitzada", desc: "Desplega a la teva regió cloud triada: UE, EUA o porta el teu propi cloud." },
        { title: "SSO i aprovisionament SCIM", desc: "SAML 2.0, OIDC i SCIM per a la gestió automatitzada del cicle de vida de l'usuari." },
        { title: "Opció d'inquilí únic", desc: "Infraestructura aïllada amb recursos de còmput i emmagatzematge dedicats." },
        { title: "Integracions personalitzades", desc: "El nostre equip de socis construeix connectors certificats per als teus sistemes propietaris." },
        { title: "Condicions comercials flexibles", desc: "Descomptes per volum, acords plurianuals i paquets de compromís d'ús." },
      ],
      ctaHeadline: "Parla amb el nostre equip enterprise",
      ctaSub: "Dissenyem cada desplegament enterprise de manera individual. Trobem l'estructura adequada per a la teva organització.",
      ctaBtn: "Programar una trucada",
    },
    security: {
      sectionLabel: "Seguretat i compliment",
      headline: "Les teves dades estan segures. Ho demostrem.",
      sub: "BitGenius està construït amb la seguretat com a prioritat. Cada component està dissenyat partint que processa dades empresarials sensibles.",
      panels: [
        { title: "Certificacions", items: ["SOC 2 Tipus II (auditoria anual)", "Certificat ISO 27001", "RGPD compliment ple", "HIPAA BAA disponible"] },
        { title: "Protecció de dades", items: ["TLS 1.3 en trànsit", "AES-256 en repòs", "Claus gestionades pel client (Enterprise)", "Sense retenció de dades en entrades IA"] },
        { title: "Control d'accés", items: ["Accés basat en rols (RBAC)", "Autenticació multifactor (MFA)", "SAML 2.0 / SSO", "Registre d'auditoria complet — cada acció"] },
        { title: "Fiabilitat", items: ["SLA de disponibilitat 99,9%", "Commutació automàtica multiregional", "Entrada protegida contra DDoS", "Proves de penetració setmanals"] },
      ],
      reviewHeadline: "Necessites una revisió de seguretat?",
      reviewSub: "Proporcionem documentació completa per a revisions de seguretat de proveïdors, informes de proves de penetració i acords DPA sota petició.",
      reviewBtn: "Sol·licitar documents de seguretat",
    },
  },
};
