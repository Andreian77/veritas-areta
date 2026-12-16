/* =========================================================
   VERITAS Y ARETÉ — LÓGICA EN JAVASCRIPT PURO (SIN EMOJIS)
   ========================================================= */

const FIRM_CONTACT = {
  address: "Av. Insurgentes Sur 1898, Col. Florida, Álvaro Obregón (C.P. 01030)",
  email: "jortiz@veritasarete.com",
  schedule: "Lunes a Viernes de 08:30 a 19:30 hrs",
};

const SVG_PAUSE =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

const SVG_PLAY =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6,4 20,12 6,20"/></svg>';

const SVG_CHEVRON =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';

const HERO_MODULES = {
  dictamen: {
    folio: "Folio certificado",
    title: "Dictaminación Preventiva Integral",
    desc: "Modelado de defensa constitucional y reestructuración societaria con estricto apego a normas fiscales 2026.",
    stdTitle: "NIF & Dictamen Fiscal",
    stdDesc: "Certidumbre pericial contable",
    focusTitle: "Blindaje Contractual",
    focusDesc: "Mitigación de riesgos patrimoniales",
    register: "Estructura auditable · SOC-REG-7790-VA",
  },
  nif: {
    folio: "CINIF 2026",
    title: "Certificación Financiera NIF",
    desc: "Conciliación de estados financieros básicos, notas técnicas y reconocimiento de ingresos bajo series NIF A–D.",
    stdTitle: "Control Interno",
    stdDesc: "Trazabilidad contable-bancaria",
    focusTitle: "Anexo 24 SAT",
    focusDesc: "Validación electrónica de pólizas",
    register: "Auditoría financiera · NIF-CERT-4120-VA",
  },
  blindaje: {
    folio: "LGSM / PLD",
    title: "Arquitectura Societaria Blindada",
    desc: "Protocolización de asambleas, identificación de beneficiario controlador y resguardo fiduciario del patrimonio.",
    stdTitle: "Beneficiario Controlador",
    stdDesc: "Expediente Art. 32-B Ter CFF",
    focusTitle: "Pactos Societarios",
    focusDesc: "Continuidad y gobernanza",
    register: "Blindaje estatutario · CORP-GOV-9015-VA",
  },
};

const SERVICE_AREAS = [
  {
    id: "corporativo",
    letter: "A",
    code: "Área A",
    title: "Derecho Corporativo y Estrategia",
    audience: "Consejos de administración, accionistas y dirección general",
    leadPartner: "Socio Director de Práctica Corporativa",
    summary:
      "Blindaje contractual riguroso, estructuras de gobierno corporativo, protocolos de cumplimiento normativo (compliance) y asesoría pericial en operaciones societarias estratégicas.",
    services: [
      {
        title: "Gobierno Corporativo y Libros Sociales",
        description:
          "Estructuración de consejos de administración, elaboración de actas de asamblea, asientos accionarios y convenios entre socios.",
      },
      {
        title: "Blindaje Contractual Mercantil",
        description:
          "Negociación, revisión y redacción de contratos estratégicos de alto impacto patrimonial y cláusulas de mitigación de riesgo.",
      },
      {
        title: "Protocolos de Cumplimiento (Compliance)",
        description:
          "Implementación de matrices de responsabilidad de administradores, prevención normativa y expediente de beneficiario controlador.",
      },
      {
        title: "Reestructuras y Operaciones Societarias",
        description:
          "Debida diligencia jurídica (Due Diligence) y acompañamiento legal integral en fusiones, escisiones y adquisiciones.",
      },
    ],
    regulatoryScope: [
      "Ley General de Sociedades Mercantiles (LGSM)",
      "Código de Comercio y Código Civil Federal",
      "Regulación PLD / AML y Beneficiario Controlador",
      "Protocolos de Gobierno Corporativo y Consejos de Administración",
    ],
    caseExample: {
      context:
        "Reestructuración societaria de grupo manufacturero multi-entidad previo a ronda de capital institucional.",
      outcome:
        "Regularización total de 14 actas corporativas y blindaje estatutario en 6 semanas sin contingencias registrales.",
    },
  },
  {
    id: "contabilidad",
    letter: "B",
    code: "Área B",
    title: "Contabilidad y Control Interno",
    audience: "Pymes y medianas empresas",
    leadPartner: "Socio de Contabilidad Corporativa y Control Interno",
    summary:
      "Gestión contable analítica, emisión de información financiera certificada y estructuración de controles internos para fortalecer la toma de decisiones en Pymes y medianas empresas.",
    services: [
      {
        title: "Elaboración y Actualización de Contabilidad",
        description:
          "Registro sistemático de operaciones, depuración de balanzas de comprobación y regularización integral de ejercicios contables.",
      },
      {
        title: "Emisión de Estados Financieros Firmados",
        description:
          "Preparación de estados financieros básicos con respaldo técnico y firma profesional para accionistas, banca y terceros.",
      },
      {
        title: "Revisión de Pólizas y Asesoría en Facturación",
        description:
          "Validación documental de pólizas contables, conciliación contra comprobantes CFDI y criterios normativos de facturación.",
      },
      {
        title: "Implementación de Sistemas Contables",
        description:
          "Parametrización de plataformas contables y ERP, diseño de catálogos de cuentas y automatización de flujos de registro.",
      },
      {
        title: "Diseño y Manejo de Políticas Internas",
        description:
          "Estructuración de manuales de políticas contables, lineamientos de tesorería, autorizaciones de gasto y resguardo documental.",
      },
      {
        title: "Controles Internos y Administración Empresarial",
        description:
          "Implantación de matrices de control interno, segregación de funciones y acompañamiento estratégico a la administración.",
      },
    ],
    regulatoryScope: [
      "Normas de Información Financiera (CINIF — Series NIF A, B, C y D)",
      "Anexo 24 del SAT y Contabilidad Electrónica",
      "Lineamientos de Comprobantes Fiscales Digitales por Internet (CFDI 4.0)",
      "Marcos de Control Interno Corporativo (COSO)",
    ],
    caseExample: {
      context:
        "Empresa comercializadora en expansión con atraso contable y desalineación entre facturación y registros bancarios.",
      outcome:
        "Puesta al día contable en 45 días, implantación de nuevo sistema ERP y emisión mensual de estados financieros firmados.",
    },
  },
  {
    id: "cumplimiento",
    letter: "C",
    code: "Área C",
    title: "Cumplimiento y Diagnóstico Fiscal",
    audience: "Empresas sujetas a obligaciones federales y locales",
    leadPartner: "Socio de Cumplimiento y Defensa Tributaria",
    summary:
      "Diagnóstico preventivo de contingencias tributarias, determinación rigurosa de contribuciones, gestión de devoluciones y representación técnica ante autoridades fiscales.",
    services: [
      {
        title: "Diagnósticos Fiscales con Emisión de Reporte",
        description:
          "Evaluación exhaustiva para detectar prácticas vulnerables u omisiones fiscales, entregando un reporte ejecutivo de hallazgos y remediación.",
      },
      {
        title: "Determinación de Impuestos y Papeles de Trabajo",
        description:
          "Cálculo y validación de papeles de trabajo para contribuciones federales y locales: ISR, IVA, IEPS, IMSS, INFONAVIT y gravámenes estatales.",
      },
      {
        title: "Cumplimiento Fiscal e Integración de ISSIF",
        description:
          "Revisión de declaraciones periódicas y anuales, así como elaboración y validación técnica de la Información sobre Situación Fiscal (ISSIF).",
      },
      {
        title: "Gestión y Solicitud de Devoluciones de Impuestos",
        description:
          "Integración de expedientes soporte, conciliaciones de IVA/ISR y tramitación integral de devoluciones ante la autoridad hacendaria.",
      },
      {
        title: "Acompañamiento ante Autoridades Fiscales",
        description:
          "Atención especializada de cartas invitación, auditorías fiscales, recursos administrativos y gestiones ante instancias locales y federales.",
      },
      {
        title: "Confirmaciones de Criterio ante el SAT y Locales",
        description:
          "Elaboración y presentación de consultas jurídicas sobre situaciones reales y concretas ante el SAT y autoridades tributarias locales.",
      },
    ],
    regulatoryScope: [
      "Código Fiscal de la Federación (CFF) y Resolución Miscelánea Fiscal",
      "LISR, LIVA, LIEPS y Leyes de Hacienda Locales",
      "Ley del Seguro Social (IMSS) y Ley del INFONAVIT",
      "Criterios Normativos y No Vinculativos del SAT · PRODECON",
    ],
    caseExample: {
      context:
        "Saldos a favor recurrentes retenidos por requerimientos documentales en cadena y observaciones preliminares en ISSIF.",
      outcome:
        "Integración pericial de papeles de trabajo que permitió recuperar el 100% del saldo a favor solicitado y cerrar observaciones.",
    },
  },
  {
    id: "consultoria",
    letter: "D",
    code: "Área D",
    title: "Consultoría Fiscal Avanzada y Estrategia Internacional",
    audience: "Grupos empresariales, corporativos e inversionistas",
    leadPartner: "Socio Titular de Estrategia Fiscal e Internacional",
    summary:
      "Planeación impositiva de alta complejidad, opiniones técnicas especializadas, reestructuras corporativas, soporte fiscal en M&A y tributación transfronteriza.",
    services: [
      {
        title: "Consultoría y Planeación Fiscal Integral",
        description:
          "Diseño de arquitecturas tributarias lícitas y eficientes alineadas a la operación comercial y patrimonial de largo plazo.",
      },
      {
        title: "Cartas Opinión sobre Criterios de Alta Complejidad",
        description:
          "Emisión de opiniones técnicas por escrito sobre puntos de interpretación fina y supuestos normativos de alta sensibilidad fiscal.",
      },
      {
        title: "Impuestos Diferidos y Tasa Efectiva",
        description:
          "Análisis y determinación de impuestos diferidos conforme a normativa financiera y reconciliación ejecutiva de tasa efectiva.",
      },
      {
        title: "Reestructuras y Establecimiento Permanente",
        description:
          "Estructuración fiscal de negocios, reorganizaciones corporativas y análisis técnico de configuración de establecimiento permanente.",
      },
      {
        title: "Consultoría Fiscal en Fusiones y Adquisiciones (M&A)",
        description:
          "Ejecución de due diligence fiscal, modelado impositivo de la transacción y asesoría estratégica durante la negociación.",
      },
      {
        title: "Tributación Internacional, Precios de Transferencia y Comercio Exterior",
        description:
          "Aplicación de tratados internacionales, elaboración de estudios de precios de transferencia y cumplimiento aduanero y de comercio exterior.",
      },
    ],
    regulatoryScope: [
      "Tratados para Evitar la Doble Tributación y Directrices OCDE / BEPS",
      "Precios de Transferencia (Art. 76-IX y 179 LISR)",
      "Norma de Información Financiera NIF D-4 (Impuestos a la Utilidad)",
      "Ley Aduanera y Reglas Generales de Comercio Exterior",
    ],
    caseExample: {
      context:
        "Adquisición transfronteriza con operaciones intercompañía y potencial exposición a establecimiento permanente en México.",
      outcome:
        "Due diligence fiscal completo, carta opinión técnica y reestructuración contractual que eliminó contingencias previas al cierre.",
    },
  },
  {
    id: "auditoria",
    letter: "E",
    code: "Área E",
    title: "Auditoría y Dictámenes",
    audience: "Comités de auditoría, socios e instituciones financieras",
    leadPartner: "Socio Certificado de Auditoría y Dictaminación",
    summary:
      "Evaluación independiente de control interno y emisión de dictámenes financieros con rigor técnico para otorgar certidumbre verificable ante socios y terceros.",
    services: [
      {
        title: "Realización de Auditoría Interna",
        description:
          "Revisión independiente de procesos financieros y operativos, evaluación de cumplimiento de políticas internas y detección preventiva de riesgos.",
      },
      {
        title: "Elaboración de Dictámenes de Estados Financieros",
        description:
          "Examen sistemático de cifras contables bajo normas de auditoría vigentes para la emisión de dictámenes financieros con validez institucional.",
      },
    ],
    regulatoryScope: [
      "Normas Internacionales de Auditoría (NIA)",
      "Normas de Información Financiera (CINIF)",
      "Dictamen Fiscal Electrónico (SIPRED — Art. 32-A CFF)",
      "Lineamientos de Comités de Auditoría y Gobierno Corporativo",
    ],
    caseExample: {
      context:
        "Requerimiento de estados financieros dictaminados y fortalecimiento de auditoría interna para línea de crédito sindicada.",
      outcome:
        "Emisión oportuna del dictamen financiero sin salvedades y plan trimestral de auditoría interna aprobado por el consejo.",
    },
  },
  {
    id: "tramites",
    letter: "F",
    code: "Área F",
    title: "Gestión de Trámites Corporativos y Regulatorios",
    audience: "Empresas en constitución, expansión o regularización",
    leadPartner: "Coordinador de Gestión Corporativa y Regulatoria",
    summary:
      "Representación y seguimiento puntual ante dependencias federales y registros públicos para mantener habilitada la operación legal, fiscal y marcaria de su empresa.",
    services: [
      {
        title: "Inscripciones, Avisos ante el SAT y e.firma",
        description:
          "Gestión integral de inscripciones al RFC, presentación de avisos corporativos de actualización y tramitación de e.firma empresarial.",
      },
      {
        title: "Registro de Marcas ante el IMPI",
        description:
          "Análisis de viabilidad registral, presentación de solicitudes marcarias y seguimiento ante el Instituto Mexicano de la Propiedad Industrial.",
      },
      {
        title: "Avisos ante la Secretaría de Economía",
        description:
          "Presentación oportuna de avisos societarios obligatorios, publicaciones en el sistema electrónico y trámites ante la Secretaría de Economía.",
      },
    ],
    regulatoryScope: [
      "Reglamento del Código Fiscal de la Federación (Avisos al RFC y e.firma)",
      "Ley Federal de Protección a la Propiedad Industrial (IMPI)",
      "Publicaciones en el Sistema Electrónico de Sociedades Mercantiles (PSM — SE)",
      "Regulación de Inversión Extranjera y Secretaría de Economía",
    ],
    caseExample: {
      context:
        "Grupo empresarial de nueva creación requiriendo habilitación simultánea de RFC, e.firma, avisos ante SE y portafolio de marcas.",
      outcome:
        "Gestión coordinada ante SAT, IMPI y Secretaría de Economía completada en tiempo récord sin rechazos ni prevenciones.",
    },
  },
];

const METHODOLOGY_PHASES = {
  "01": {
    duration: "Semanas 1 a 2",
    title: "Fase 01: Diagnóstico Inicial & Auditoría de Situación",
    requirements:
      "Acceso controlado bajo Convenio de Confidencialidad (NDA) a constancia fiscal, últimos estados financieros y libros sociales.",
    deliverables: [
      "Matriz de hallazgos legales, fiscales y contables priorizada por impacto patrimonial",
      "Revisión de opinión de cumplimiento 32-D, buzón tributario y balanzas NIF",
      "Mapa de riesgos contractuales y societarios vigentes",
    ],
  },
  "02": {
    duration: "Semanas 3 a 6",
    title: "Fase 02: Estructuración Legal, Contable y Fiscal",
    requirements:
      "Sesiones ejecutivas de validación con Dirección General, Contraloría y Consejo de Administración.",
    deliverables: [
      "Arquitectura corporativa y actualización de estatutos, poderes y contratos clave",
      "Manual de políticas contables alineado a CINIF y criterios fiscales aplicables",
      "Protocolo preventivo de materialidad y archivo documental auditable",
    ],
  },
  "03": {
    duration: "Continuo / Anual",
    title: "Fase 03: Ejecución, Monitoreo y Defensa Activa",
    requirements:
      "Enlace periódico con gerencia financiera y comité de auditoría bajo calendario fiscal anual.",
    deliverables: [
      "Tablero mensual ejecutivo de cumplimiento tributario y cierre financiero NIF",
      "Acompañamiento directo en asambleas ordinarias/extraordinarias y comités",
      "Atención inmediata a requerimientos hacendarios o procedimientos de verificación",
    ],
  },
};

const LEGAL_TEXTS = {
  nda: {
    kicker: "Protocolo Fiduciario · Secreto Profesional",
    title: "Convenio de Confidencialidad y No Divulgación (NDA)",
    paragraphs: [
      "Previo a la recepción de estados financieros, balanzas electrónicas, contratos societarios o expedientes ante el SAT, Veritas y Areté S.C. suscribe un Convenio Bilateral de Confidencialidad con vigencia indefinida respecto a secretos industriales, fiscales y patrimoniales.",
      "Toda documentación compartida se resguarda en repositorios cifrados con control de acceso exclusivo para el socio director y el equipo técnico asignado a la encomienda.",
    ],
    highlights: [
      { label: "Base Jurídica", value: "Secreto Profesional · Ley Reglamentaria Art. 5° Constitucional" },
      { label: "Vigencia de Resguardo", value: "Permanente durante y posterior a la relación profesional" },
    ],
  },
  privacy: {
    kicker: "Protección de Datos Corporativos y Personales",
    title: "Aviso de Privacidad Integral",
    paragraphs: [
      `Veritas y Areté S.C., con domicilio en ${FIRM_CONTACT.address}, es responsable del tratamiento de los datos personales y corporativos recabados a través de nuestros canales de contacto.`,
      "La información proporcionada se utiliza exclusivamente para evaluar la viabilidad de asesoramiento jurídico, fiscal o contable, generar propuestas de servicios profesionales y cumplir con las obligaciones legales aplicables.",
    ],
    highlights: [
      { label: "Derechos ARCO", value: `${FIRM_CONTACT.email} · Atención en máximo 5 días hábiles` },
      { label: "Transferencia a Terceros", value: "Nula. Prohibida salvo mandato judicial ejecutoriado" },
    ],
  },
  terms: {
    kicker: "Marco de Actuación Profesional",
    title: "Términos de Servicio y Alcance Informativo",
    paragraphs: [
      "El contenido publicado en esta plataforma tiene carácter estrictamente informativo sobre las áreas de práctica de Veritas y Areté S.C. y no constituye por sí mismo una opinión jurídica o dictamen fiscal vinculante hasta en tanto exista un mandato formal suscrito.",
      "Los resultados del evaluador preliminar Dictamen & NIF representan una aproximación diagnóstica sujeta a verificación documental por parte de nuestros socios certificados.",
    ],
    highlights: [
      { label: "Jurisdicción Aplicable", value: "Leyes Federales de los Estados Unidos Mexicanos · Tribunales CDMX" },
      { label: "Registro Profesional", value: "Registro Colegio Fiscal VA-2026-MX" },
    ],
  },
  offices: {
    kicker: "Presencia Ejecutiva",
    title: "Oficinas Corporativas — Veritas y Areté",
    paragraphs: [
      "Nuestras sesiones presenciales con direcciones generales, consejos de administración y comités de auditoría se celebran previa cita confirmada en nuestra sede corporativa.",
    ],
    highlights: [
      { label: "Dirección Física", value: FIRM_CONTACT.address },
      { label: "Correo Institucional", value: FIRM_CONTACT.email },
      { label: "Horario de Atención", value: `${FIRM_CONTACT.schedule} (Citas Ejecutivas)` },
    ],
  },
};

const DIAGNOSTIC_QUESTIONS = [
  {
    id: "dictamen",
    label: "Dictamen Fiscal (Art. 32-A CFF)",
    legalBasis: "Art. 32-A Código Fiscal de la Federación",
    title: "¿Su entidad cumple con los umbrales de dictaminación mediante Contador Público Inscrito (SIPRED)?",
    options: [
      { text: "Dictamen presentado y conciliado en tiempo", note: "Cumplimiento óptimo ante revisiones secuenciales.", score: 25 },
      { text: "En proceso de cierre o sin revisión previa de anexos", note: "Requiere validación anticipada contable-fiscal.", score: 14 },
      { text: "Supera umbrales o desconoce obligatoriedad vigente", note: "Exposición directa a multas y restricción de CSD.", score: 4 },
    ],
  },
  {
    id: "nif",
    label: "Normas de Información Financiera (NIF)",
    legalBasis: "Normativa CINIF · Anexo 24 RMF",
    title: "¿Sus estados financieros mensuales incorporan notas técnicas y reconocimiento bajo NIF vigentes?",
    options: [
      { text: "Estados financieros auditados y alineados a NIF", note: "Base sólida para socios, banca y autoridad.", score: 25 },
      { text: "Contabilidad enfocada únicamente en flujo fiscal", note: "Brecha técnica entre base contable y auditoría.", score: 12 },
      { text: "Atraso en balanzas o discrepancias CFDI vs. ERP", note: "Riesgo elevado de cartas invitación e IVA/ISR.", score: 3 },
    ],
  },
  {
    id: "materialidad",
    label: "Materialidad & Fecha Cierta",
    legalBasis: "Art. 5-A y 69-B CFF · Jurisprudencia SCJN",
    title: "¿Las operaciones de servicios intangibles e intercompañía cuentan con entregables y fecha cierta?",
    options: [
      { text: "Expedientes completos con ratificación y entregables", note: "Defensa sólida ante facultades de comprobación.", score: 25 },
      { text: "Solo se resguardan contratos simples y CFDI", note: "Vulnerabilidad ante objeciones de razón de negocios.", score: 10 },
      { text: "Documentación dispersa o sin soporte", note: "Contingencia crítica de rechazo de deducciones.", score: 2 },
    ],
  },
  {
    id: "corporativo",
    label: "Gobierno Corporativo & Beneficiario Controlador",
    legalBasis: "LGSM · Art. 32-B Ter, Quáter y Quinquies CFF",
    title: "¿Están actualizados los libros de actas, registro de accionistas y el expediente Art. 32-B Ter?",
    options: [
      { text: "Libros al día y expediente Art. 32-B Ter verificado", note: "Gobernanza societaria protegida ante inspecciones.", score: 25 },
      { text: "Actas parciales; expediente de beneficiario pendiente", note: "Sanciones evitables con regularización rápida.", score: 11 },
      { text: "Sin actualización de libros corporativos en más de 2 años", note: "Riesgo de responsabilidad solidaria e invalidez.", score: 4 },
    ],
  },
];

const openAreas = new Set(["corporativo"]);
let selectedEntity = "S.A. de C.V.";
const diagnosticAnswers = { dictamen: 0, nif: 1, materialidad: 1, corporativo: 0 };

/* =========================================================
   1. VIDEO DE FONDO EN HERO (PLAY/PAUSE + FALLBACK)
   ========================================================= */
(function initHeroVideo() {
  const video = document.getElementById("hero-video");
  const toggleBtn = document.getElementById("hero-video-toggle");
  const toggleIcon = document.getElementById("hero-video-icon");
  const toggleLabel = document.getElementById("hero-video-label");
  if (!video || !toggleBtn) return;

  function setButtonState(playing) {
    toggleIcon.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
    toggleLabel.textContent = playing ? "Pausar" : "Reproducir";
    toggleBtn.setAttribute("aria-pressed", String(!playing));
    toggleBtn.setAttribute(
      "aria-label",
      playing ? "Pausar video de fondo" : "Reproducir video de fondo"
    );
  }

  video.muted = true;
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    video.pause();
    setButtonState(false);
  } else {
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setButtonState(false);
      });
    }
  }

  video.addEventListener("canplay", () => {
    video.style.opacity = "1";
  });

  video.addEventListener("error", () => {
    video.style.opacity = "0";
  });

  toggleBtn.addEventListener("click", () => {
    if (video.paused) {
      video.play().then(() => setButtonState(true)).catch(() => setButtonState(false));
    } else {
      video.pause();
      setButtonState(false);
    }
  });
})();

/* =========================================================
   2. NAVEGACIÓN DE PANTALLAS Y MENÚ MÓVIL
   ========================================================= */
function showScreen(screenName) {
  const home = document.getElementById("screen-home");
  const dictamen = document.getElementById("screen-dictamen");
  const navBtn = document.getElementById("btn-dictamen-nav");

  if (screenName === "dictamen") {
    home.hidden = true;
    dictamen.hidden = false;
    navBtn.classList.add("active");
    renderDiagnostic();
  } else {
    dictamen.hidden = true;
    home.hidden = false;
    navBtn.classList.remove("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToSection(sectionId) {
  showScreen("home");
  window.setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}

const mobileToggle = document.getElementById("mobile-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

mobileToggle.addEventListener("click", () => {
  const isOpen = !mobileDrawer.hidden;
  mobileDrawer.hidden = isOpen;
  mobileToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll("[data-section]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    mobileDrawer.hidden = true;
    mobileToggle.setAttribute("aria-expanded", "false");
    goToSection(el.getAttribute("data-section"));
  });
});

document.getElementById("btn-dictamen-nav").addEventListener("click", () => showScreen("dictamen"));
document.getElementById("btn-open-dictamen").addEventListener("click", () => showScreen("dictamen"));
document.getElementById("footer-dictamen").addEventListener("click", () => showScreen("dictamen"));
document.getElementById("btn-dictamen-mobile").addEventListener("click", () => {
  mobileDrawer.hidden = true;
  mobileToggle.setAttribute("aria-expanded", "false");
  showScreen("dictamen");
});
document.getElementById("btn-back-home").addEventListener("click", () => showScreen("home"));

/* =========================================================
   3. MÓDULO TÉCNICO OPERATIVO
   ========================================================= */
document.querySelectorAll(".seg-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".seg-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const m = HERO_MODULES[tab.getAttribute("data-module")];
    document.getElementById("mod-folio").textContent = m.folio;
    document.getElementById("mod-title").textContent = m.title;
    document.getElementById("mod-desc").textContent = m.desc;
    document.getElementById("mod-std-title").textContent = m.stdTitle;
    document.getElementById("mod-std-desc").textContent = m.stdDesc;
    document.getElementById("mod-focus-title").textContent = m.focusTitle;
    document.getElementById("mod-focus-desc").textContent = m.focusDesc;
    document.getElementById("mod-register").textContent = m.register;
  });
});

/* =========================================================
   4. LISTAS DESPLEGABLES MINIMALISTAS DE SERVICIOS (ÁREAS A–F)
   ========================================================= */
function updateToggleAllLabel() {
  const btn = document.getElementById("toggle-all-services");
  if (!btn) return;
  const allOpen = openAreas.size === SERVICE_AREAS.length;
  btn.textContent = allOpen ? "Contraer todas" : "Expandir todas";
}

function renderServicesAccordion() {
  const container = document.getElementById("services-accordion");
  if (!container) return;

  container.innerHTML = SERVICE_AREAS.map((area) => {
    const isOpen = openAreas.has(area.id);
    const countLabel = `${String(area.services.length).padStart(2, "0")} servicios`;

    return `
      <div class="acc-item ${isOpen ? "open" : ""}" data-acc-id="${area.id}">
        <button
          type="button"
          class="acc-trigger"
          aria-expanded="${isOpen}"
          aria-controls="acc-panel-${area.id}"
          id="acc-btn-${area.id}"
        >
          <div class="acc-left">
            <span class="acc-code">${area.code}</span>
            <div class="acc-title-wrap">
              <h3 class="acc-title">${area.title}</h3>
              <p class="acc-subtitle">${area.audience}</p>
            </div>
          </div>

          <div class="acc-right">
            <span class="acc-count">${countLabel}</span>
            <span class="acc-chevron" aria-hidden="true">${SVG_CHEVRON}</span>
          </div>
        </button>

        <div
          id="acc-panel-${area.id}"
          class="acc-body"
          role="region"
          aria-labelledby="acc-btn-${area.id}"
          ${isOpen ? "" : "hidden"}
        >
          <div class="acc-body-grid">
            <div class="acc-summary-col">
              <div>
                <p class="meta-label">${area.leadPartner}</p>
                <p class="acc-summary-text">${area.summary}</p>
              </div>

              <div class="acc-actions">
                <button type="button" class="btn btn-primary btn-sm" data-acc-request="${area.title}">
                  Solicitar Diagnóstico
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-acc-modal="${area.id}">
                  Marco Normativo
                </button>
              </div>
            </div>

            <ul class="acc-services-list">
              ${area.services
                .map(
                  (srv, idx) => `
                  <li class="acc-service-row">
                    <span class="acc-service-num">${area.letter}.${String(idx + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 class="acc-service-title">${srv.title}</h4>
                      <p class="acc-service-desc">${srv.description}</p>
                    </div>
                  </li>
                `
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".acc-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".acc-item");
      const id = item.getAttribute("data-acc-id");
      if (openAreas.has(id)) {
        openAreas.delete(id);
      } else {
        openAreas.add(id);
      }
      renderServicesAccordion();
    });
  });

  container.querySelectorAll("[data-acc-request]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("area").value = btn.getAttribute("data-acc-request");
      goToSection("contacto");
    });
  });

  container.querySelectorAll("[data-acc-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openAreaModal(btn.getAttribute("data-acc-modal"));
    });
  });

  updateToggleAllLabel();
}

document.getElementById("toggle-all-services").addEventListener("click", () => {
  if (openAreas.size === SERVICE_AREAS.length) {
    openAreas.clear();
  } else {
    SERVICE_AREAS.forEach((a) => openAreas.add(a.id));
  }
  renderServicesAccordion();
});

function renderFooterAreas() {
  const wrap = document.getElementById("footer-areas-list");
  wrap.innerHTML = SERVICE_AREAS.map(
    (area) => `
      <li>
        <button type="button" data-footer-area="${area.id}">${area.title}</button>
      </li>
    `
  ).join("");

  wrap.querySelectorAll("[data-footer-area]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-footer-area");
      openAreas.add(id);
      renderServicesAccordion();
      openAreaModal(id);
    });
  });
}

renderServicesAccordion();
renderFooterAreas();

/* =========================================================
   5. METODOLOGÍA DE ACOMPAÑAMIENTO
   ========================================================= */
function renderPhase(step) {
  const p = METHODOLOGY_PHASES[step];
  document.getElementById("phase-detail").innerHTML = `
    <div class="phase-detail-grid">
      <div>
        <p class="kicker kicker-cobalt" style="margin-bottom:8px;">Horizonte: ${p.duration}</p>
        <h4 class="card-title" style="font-size:18px;">${p.title}</h4>
        <p class="info-sub" style="line-height:1.6;"><strong>Insumos requeridos:</strong> ${p.requirements}</p>
      </div>
      <div>
        <p class="meta-label">Entregables verificables de la fase</p>
        <div class="phase-deliverables">
          ${p.deliverables.map((d) => `<div class="deliverable-box">${d}</div>`).join("")}
        </div>
      </div>
    </div>
  `;
}

document.querySelectorAll(".method-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".method-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    renderPhase(card.getAttribute("data-phase"));
  });
});
renderPhase("02");

/* =========================================================
   6. MODALES (ÁREAS DE PRÁCTICA Y AVISOS LEGALES)
   ========================================================= */
const modalBackdrop = document.getElementById("modal-backdrop");
const modalBody = document.getElementById("modal-body");

function openAreaModal(areaId) {
  const area = SERVICE_AREAS.find((a) => a.id === areaId);
  if (!area) return;

  modalBody.innerHTML = `
    <p class="kicker kicker-cobalt" style="margin-bottom:8px;">${area.code} · ${area.leadPartner}</p>
    <h3 class="section-title" style="font-size:26px;margin-bottom:12px;padding-right:36px;">${area.title}</h3>
    <p class="info-sub" style="font-size:14px;line-height:1.7;margin-bottom:20px;">${area.summary}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:18px 0;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;margin-bottom:20px;">
      <div>
        <p class="meta-label" style="color:#0b1220;margin-bottom:10px;">Marco Normativo</p>
        <ul style="padding-left:16px;margin:0;font-size:12.5px;line-height:1.7;color:#475569;">
          ${area.regulatoryScope.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="meta-label" style="color:#0b1220;margin-bottom:10px;">Servicios Incluidos</p>
        <ul style="padding-left:16px;margin:0;font-size:12.5px;line-height:1.7;color:#334155;">
          ${area.services.map((s) => `<li>${s.title}</li>`).join("")}
        </ul>
      </div>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:16px;margin-bottom:22px;">
      <p class="meta-label">Precedente Técnico Representativo</p>
      <p style="font-size:12.5px;color:#475569;margin-bottom:6px;"><strong>Situación:</strong> ${area.caseExample.context}</p>
      <p style="font-size:12.5px;color:#0b1220;"><strong style="color:#0a36f7;">Resolución:</strong> ${area.caseExample.outcome}</p>
    </div>
    <button type="button" class="btn btn-primary" id="modal-go-contact">
      Solicitar Diagnóstico en esta Práctica
    </button>
  `;
  modalBackdrop.hidden = false;
  document.getElementById("modal-go-contact").addEventListener("click", () => {
    modalBackdrop.hidden = true;
    document.getElementById("area").value = area.title;
    goToSection("contacto");
  });
}

function openLegalModal(key) {
  const l = LEGAL_TEXTS[key];
  if (!l) return;

  modalBody.innerHTML = `
    <p class="kicker kicker-cobalt" style="margin-bottom:8px;">${l.kicker}</p>
    <h3 class="section-title" style="font-size:24px;margin-bottom:14px;padding-right:36px;">${l.title}</h3>
    ${l.paragraphs
      .map((p) => `<p class="info-sub" style="font-size:14px;line-height:1.75;margin-bottom:14px;">${p}</p>`)
      .join("")}
    <div style="border-top:1px solid #e2e8f0;padding-top:16px;margin:18px 0 22px;display:flex;flex-direction:column;gap:10px;">
      ${l.highlights
        .map(
          (h) => `
          <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:12px 14px;">
            <p class="meta-label">${h.label}</p>
            <p style="font-size:12.5px;font-weight:500;color:#0b1220;">${h.value}</p>
          </div>
        `
        )
        .join("")}
    </div>
    <button type="button" class="btn btn-outline" id="modal-ok-btn">Entendido</button>
  `;
  modalBackdrop.hidden = false;
  document.getElementById("modal-ok-btn").addEventListener("click", () => {
    modalBackdrop.hidden = true;
  });
}

document.querySelectorAll("[data-legal]").forEach((btn) => {
  btn.addEventListener("click", () => openLegalModal(btn.getAttribute("data-legal")));
});
document.getElementById("open-nda-btn").addEventListener("click", () => openLegalModal("nda"));
document.getElementById("open-privacy-link").addEventListener("click", () => openLegalModal("privacy"));
document.getElementById("modal-close").addEventListener("click", () => {
  modalBackdrop.hidden = true;
});
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.hidden = true;
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) modalBackdrop.hidden = true;
});

/* =========================================================
   7. CONTACTO (COPIAR CORREO Y FORMULARIO VALIDADO)
   ========================================================= */
document.getElementById("copy-email-btn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(FIRM_CONTACT.email);
    btn.textContent = "Copiado";
    window.setTimeout(() => {
      btn.textContent = "Copiar";
    }, 2200);
  } catch {
    btn.textContent = FIRM_CONTACT.email;
  }
});

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value.trim();
  const company = document.getElementById("company").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.replace(/\D/g, "");
  const area = document.getElementById("area").value;

  const errors = {
    fullName: fullName.length < 3 ? "Ingrese su nombre completo o cargo." : "",
    company: !company ? "Indique la empresa o razón social." : "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Ingrese un correo electrónico institucional válido."
      : "",
    phone: phone.length < 8 ? "Ingrese un teléfono directo válido (mín. 8 dígitos)." : "",
    area: !area ? "Seleccione un área de práctica estratégica." : "",
  };

  Object.entries(errors).forEach(([field, msg]) => {
    document.getElementById(`err-${field}`).textContent = msg;
  });

  if (Object.values(errors).some(Boolean)) return;

  const description = document.getElementById("description").value.trim();
  const rawPhone = document.getElementById("phone").value.trim();

  const subject = `Solicitud de diagnóstico — ${company}`;
  const body = [
    "Solicitud de diagnóstico / consulta confidencial",
    "",
    `Nombre completo: ${fullName}`,
    `Empresa o razón social: ${company}`,
    `Correo electrónico: ${email}`,
    `Teléfono directo: ${rawPhone}`,
    `Área de asesoría requerida: ${area}`,
    "",
    "Descripción de la consulta:",
    description || "(Sin descripción)",
  ].join("\r\n");

  const mailtoHref =
    `mailto:jortiz@veritasarete.com` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  const esc = (t) =>
    String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  e.target.hidden = true;
  const successEl = document.getElementById("form-success");
  successEl.hidden = false;
  successEl.innerHTML = `
    <p class="kicker kicker-cobalt" style="margin-bottom:8px;">Un paso más</p>
    <h4 class="card-title">Revise y envíe el correo</h4>
    <p class="info-sub" style="font-size:14px;line-height:1.65;margin:10px 0 18px;">
      Estimado(a) <strong>${esc(fullName)}</strong>, abrimos su aplicación de correo con los datos de
      <strong>${esc(company)}</strong> ya capturados. <strong>Su solicitud se envía cuando presione
      “Enviar” en su correo.</strong> Si no se abrió, haga clic en el botón o escríbanos a
      <strong>jortiz@veritasarete.com</strong>.
    </p>
    <a class="btn btn-primary" href="${mailtoHref}" style="margin-right:10px;">Abrir mi correo</a>
    <button type="button" class="btn btn-outline" id="new-inquiry-btn">Volver al formulario</button>
  `;
  window.location.href = mailtoHref;
  document.getElementById("new-inquiry-btn").addEventListener("click", () => {
    e.target.reset();
    e.target.hidden = false;
    successEl.hidden = true;
  });
});

/* =========================================================
   8. EVALUADOR TÉCNICO DICTAMEN & NIF
   ========================================================= */
function renderDiagnostic() {
  const entities = ["S.A. de C.V.", "S.A.P.I. de C.V.", "S. de R.L. de C.V.", "Grupo / Controladora"];
  const entityWrap = document.getElementById("entity-selector");
  entityWrap.innerHTML = entities
    .map(
      (ent) => `
      <button type="button" class="entity-btn ${ent === selectedEntity ? "active" : ""}" data-entity="${ent}">
        ${ent}
      </button>
    `
    )
    .join("");

  entityWrap.querySelectorAll(".entity-btn").forEach((b) => {
    b.addEventListener("click", () => {
      selectedEntity = b.getAttribute("data-entity");
      renderDiagnostic();
    });
  });

  let total = 0;
  const qWrap = document.getElementById("diagnostic-questions");
  qWrap.innerHTML = DIAGNOSTIC_QUESTIONS.map((q, idx) => {
    const chosen = diagnosticAnswers[q.id];
    total += q.options[chosen].score;
    return `
      <div class="q-card">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <p class="kicker kicker-cobalt" style="margin:0;">0${idx + 1}. ${q.label}</p>
          <span class="mono-muted">${q.legalBasis}</span>
        </div>
        <h2 class="q-title">${q.title}</h2>
        ${q.options
          .map(
            (opt, oIdx) => `
            <button type="button" class="opt-btn ${oIdx === chosen ? "active" : ""}" data-q="${q.id}" data-opt="${oIdx}">
              <div>
                <p style="font-size:13.5px;font-weight:600;color:#0b1220;margin-bottom:3px;">${opt.text}</p>
                <p style="font-size:12px;color:#64748b;">${opt.note}</p>
              </div>
              <strong class="mono-badge">${opt.score}/25</strong>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }).join("");

  qWrap.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      diagnosticAnswers[btn.getAttribute("data-q")] = Number(btn.getAttribute("data-opt"));
      renderDiagnostic();
    });
  });

  const status =
    total >= 85 ? "Blindaje Sólido" : total >= 55 ? "Blindaje Parcial" : "Exposición Crítica";
  const recommendedArea =
    total >= 85
      ? "Auditoría y Dictámenes"
      : total >= 55
      ? "Consultoría Fiscal Avanzada y Estrategia Internacional"
      : "Cumplimiento y Diagnóstico Fiscal";

  document.getElementById("diagnostic-summary").innerHTML = `
    <p class="meta-label">Resultado Técnico Preliminar · ${selectedEntity}</p>
    <p style="font-size:38px;font-weight:700;margin-top:8px;font-variant-numeric:tabular-nums;">${total}<span style="font-size:18px;color:#94a3b8;">/100</span></p>
    <p style="font-size:12px;font-weight:600;color:#0A36F7;text-transform:uppercase;letter-spacing:0.1em;margin-top:6px;">${status}</p>
    <div class="progress-track"><div class="progress-fill" style="width:${total}%;"></div></div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:12px 14px;margin-bottom:18px;">
      <p class="meta-label">Práctica Recomendada</p>
      <p style="font-size:12.5px;font-weight:600;color:#0b1220;">${recommendedArea}</p>
    </div>
    <button type="button" class="btn btn-primary btn-full" id="send-diag-btn">
      Canalizar Diagnóstico al Socio
    </button>
  `;

  document.getElementById("send-diag-btn").addEventListener("click", () => {
    document.getElementById("area").value = recommendedArea;
    document.getElementById("description").value = `Pre-Diagnóstico (${selectedEntity}) — Índice: ${total}/100 (${status}).`;
    goToSection("contacto");
  });
}
