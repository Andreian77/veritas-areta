export type PracticeId =
  | 'corporativo'
  | 'contabilidad'
  | 'cumplimiento'
  | 'consultoria'
  | 'auditoria'
  | 'tramites';

export interface ServiceCatalogItem {
  title: string;
  description: string;
}

export interface PracticePillar {
  id: PracticeId;
  letter: string;
  code: string;
  title: string;
  audience?: string;
  summary: string;
  footerLabel: string;
  leadPartner: string;
  services: ServiceCatalogItem[];
  regulatoryScope: string[];
  caseExample: {
    context: string;
    outcome: string;
  };
}

export interface MethodologyPhase {
  step: string;
  title: string;
  description: string;
  phaseLabel: string;
  duration: string;
  deliverables: string[];
  requirements: string;
}

export interface TechnicalModuleItem {
  id: string;
  tabLabel: string;
  folio: string;
  title: string;
  description: string;
  standardTitle: string;
  standardDesc: string;
  focusTitle: string;
  focusDesc: string;
  normativeBase: string;
  registerCode: string;
}

export interface DiagnosticQuestion {
  id: string;
  category: 'fiscal' | 'nif' | 'corporativo' | 'materialidad';
  categoryLabel: string;
  title: string;
  legalBasis: string;
  riskWeight: number;
  options: {
    label: string;
    score: number;
    note: string;
  }[];
}

export const HERO_VIDEO_CONFIG = {
  // Coloca tu video MP4 en /public/assets/hero-video.mp4 o reemplaza esta ruta por una URL externa
  src: '/assets/hero-video.mp4',
  poster: '/src/assets/images/hero_corporate_boardroom_1797382263822.jpg',
};

export const FIRM_CONTACT = {
  addressLabel: 'Dirección Física',
  physicalAddress:
    'Av. Insurgentes Sur 1898, Col. Florida, Álvaro Obregón (C.P. 01030)',
  coverageNote: 'Atención corporativa presencial y remota previa cita',
  email: 'jortiz@veritasarete.com',
  schedule: 'Lunes a Viernes de 08:30 a 19:30 hrs',
};

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: 'corporativo',
    letter: 'A',
    code: 'Área A · Práctica Base',
    title: 'Derecho Corporativo y Estrategia',
    audience: 'Consejos de administración, accionistas y dirección general',
    summary:
      'Blindaje contractual riguroso, estructuras de gobierno corporativo, protocolos de cumplimiento normativo (compliance) y asesoría pericial en operaciones societarias estratégicas.',
    footerLabel: 'Blindaje institucional',
    leadPartner: 'Socio Director de Práctica Corporativa',
    services: [
      {
        title: 'Gobierno Corporativo y Libros Sociales',
        description:
          'Estructuración de consejos de administración, elaboración de actas de asamblea, asientos accionarios y convenios entre socios.',
      },
      {
        title: 'Blindaje Contractual Mercantil',
        description:
          'Negociación, revisión y redacción de contratos estratégicos de alto impacto patrimonial y cláusulas de mitigación de riesgo.',
      },
      {
        title: 'Protocolos de Cumplimiento (Compliance)',
        description:
          'Implementación de matrices de responsabilidad de administradores, prevención normativa y expediente de beneficiario controlador.',
      },
      {
        title: 'Reestructuras y Operaciones Societarias',
        description:
          'Debida diligencia jurídica (Due Diligence) y acompañamiento legal integral en fusiones, escisiones y adquisiciones.',
      },
    ],
    regulatoryScope: [
      'Ley General de Sociedades Mercantiles (LGSM)',
      'Código de Comercio y Código Civil Federal',
      'Regulación PLD / AML y Beneficiario Controlador',
      'Protocolos de Gobierno Corporativo y Consejos de Administración',
    ],
    caseExample: {
      context:
        'Reestructuración societaria de grupo manufacturero multi-entidad previo a ronda de capital institucional.',
      outcome:
        'Regularización total de 14 actas corporativas y blindaje estatutario en 6 semanas sin contingencias registrales.',
    },
  },
  {
    id: 'contabilidad',
    letter: 'B',
    code: 'Área B · Operación Financiera',
    title: 'Contabilidad y Control Interno',
    audience: 'Pymes y medianas empresas',
    summary:
      'Gestión contable analítica, emisión de información financiera certificada y estructuración de controles internos para fortalecer la toma de decisiones en Pymes y medianas empresas.',
    footerLabel: 'Orden financiero y control',
    leadPartner: 'Socio de Contabilidad Corporativa y Control Interno',
    services: [
      {
        title: 'Elaboración y Actualización de Contabilidad',
        description:
          'Registro sistemático de operaciones, depuración de balanzas de comprobación y regularización integral de ejercicios contables.',
      },
      {
        title: 'Emisión de Estados Financieros Firmados',
        description:
          'Preparación de estados financieros básicos con respaldo técnico y firma profesional para accionistas, banca y terceros.',
      },
      {
        title: 'Revisión de Pólizas y Asesoría en Facturación',
        description:
          'Validación documental de pólizas contables, conciliación contra comprobantes CFDI y criterios normativos de facturación.',
      },
      {
        title: 'Implementación de Sistemas Contables',
        description:
          'Parametrización de plataformas contables y ERP, diseño de catálogos de cuentas y automatización de flujos de registro.',
      },
      {
        title: 'Diseño y Manejo de Políticas Internas',
        description:
          'Estructuración de manuales de políticas contables, lineamientos de tesorería, autorizaciones de gasto y resguardo documental.',
      },
      {
        title: 'Controles Internos y Administración Empresarial',
        description:
          'Implantación de matrices de control interno, segregación de funciones y acompañamiento estratégico a la administración.',
      },
    ],
    regulatoryScope: [
      'Normas de Información Financiera (CINIF — Series NIF A, B, C y D)',
      'Anexo 24 del SAT y Contabilidad Electrónica',
      'Lineamientos de Comprobantes Fiscales Digitales por Internet (CFDI 4.0)',
      'Marcos de Control Interno Corporativo (COSO)',
    ],
    caseExample: {
      context:
        'Empresa comercializadora en expansión con atraso contable y desalineación entre facturación y registros bancarios.',
      outcome:
        'Puesta al día contable en 45 días, implantación de nuevo sistema ERP y emisión mensual de estados financieros firmados.',
    },
  },
  {
    id: 'cumplimiento',
    letter: 'C',
    code: 'Área C · Prevención y Autoridad',
    title: 'Cumplimiento y Diagnóstico Fiscal',
    audience: 'Empresas sujetas a obligaciones federales y locales',
    summary:
      'Diagnóstico preventivo de contingencias tributarias, determinación rigurosa de contribuciones, gestión de devoluciones y representación técnica ante autoridades fiscales.',
    footerLabel: 'Certeza ante autoridades',
    leadPartner: 'Socio de Cumplimiento y Defensa Tributaria',
    services: [
      {
        title: 'Diagnósticos Fiscales con Emisión de Reporte',
        description:
          'Evaluación exhaustiva para detectar prácticas vulnerables u omisiones fiscales, entregando un reporte ejecutivo de hallazgos y remediación.',
      },
      {
        title: 'Determinación de Impuestos y Papeles de Trabajo',
        description:
          'Cálculo y validación de papeles de trabajo para contribuciones federales y locales: ISR, IVA, IEPS, IMSS, INFONAVIT y gravámenes estatales.',
      },
      {
        title: 'Cumplimiento Fiscal e Integración de ISSIF',
        description:
          'Revisión de declaraciones periódicas y anuales, así como elaboración y validación técnica de la Información sobre Situación Fiscal (ISSIF).',
      },
      {
        title: 'Gestión y Solicitud de Devoluciones de Impuestos',
        description:
          'Integración de expedientes soporte, conciliaciones de IVA/ISR y tramitación integral de devoluciones ante la autoridad hacendaria.',
      },
      {
        title: 'Acompañamiento ante Autoridades Fiscales',
        description:
          'Atención especializada de cartas invitación, auditorías fiscales, recursos administrativos y gestiones ante instancias locales y federales.',
      },
      {
        title: 'Confirmaciones de Criterio ante el SAT y Locales',
        description:
          'Elaboración y presentación de consultas jurídicas sobre situaciones reales y concretas ante el SAT y autoridades tributarias locales.',
      },
    ],
    regulatoryScope: [
      'Código Fiscal de la Federación (CFF) y Resolución Miscelánea Fiscal',
      'LISR, LIVA, LIEPS y Leyes de Hacienda Locales',
      'Ley del Seguro Social (IMSS) y Ley del INFONAVIT',
      'Criterios Normativos y No Vinculativos del SAT · PRODECON',
    ],
    caseExample: {
      context:
        'Saldos a favor recurrentes retenidos por requerimientos documentales en cadena y observaciones preliminares en ISSIF.',
      outcome:
        'Integración pericial de papeles de trabajo que permitió recuperar el 100% del saldo a favor solicitado y cerrar observaciones.',
    },
  },
  {
    id: 'consultoria',
    letter: 'D',
    code: 'Área D · Alta Especialidad',
    title: 'Consultoría Fiscal Avanzada y Estrategia Internacional',
    audience: 'Grupos empresariales, corporativos e inversionistas',
    summary:
      'Planeación impositiva de alta complejidad, opiniones técnicas especializadas, reestructuras corporativas, soporte fiscal en M&A y tributación transfronteriza.',
    footerLabel: 'Estrategia de alto calibre',
    leadPartner: 'Socio Titular de Estrategia Fiscal e Internacional',
    services: [
      {
        title: 'Consultoría y Planeación Fiscal Integral',
        description:
          'Diseño de arquitecturas tributarias lícitas y eficientes alineadas a la operación comercial y patrimonial de largo plazo.',
      },
      {
        title: 'Cartas Opinión sobre Criterios de Alta Complejidad',
        description:
          'Emisión de opiniones técnicas por escrito sobre puntos de interpretación fina y supuestos normativos de alta sensibilidad fiscal.',
      },
      {
        title: 'Impuestos Diferidos y Tasa Efectiva',
        description:
          'Análisis y determinación de impuestos diferidos conforme a normativa financiera y reconciliación ejecutiva de tasa efectiva.',
      },
      {
        title: 'Reestructuras y Establecimiento Permanente',
        description:
          'Estructuración fiscal de negocios, reorganizaciones corporativas y análisis técnico de configuración de establecimiento permanente.',
      },
      {
        title: 'Consultoría Fiscal en Fusiones y Adquisiciones (M&A)',
        description:
          'Ejecución de due diligence fiscal, modelado impositivo de la transacción y asesoría estratégica durante la negociación.',
      },
      {
        title: 'Tributación Internacional, Precios de Transferencia y Comercio Exterior',
        description:
          'Aplicación de tratados internacionales, elaboración de estudios de precios de transferencia y cumplimiento aduanero y de comercio exterior.',
      },
    ],
    regulatoryScope: [
      'Tratados para Evitar la Doble Tributación y Directrices OCDE / BEPS',
      'Precios de Transferencia (Art. 76-IX y 179 LISR)',
      'Norma de Información Financiera NIF D-4 (Impuestos a la Utilidad)',
      'Ley Aduanera y Reglas Generales de Comercio Exterior',
    ],
    caseExample: {
      context:
        'Adquisición transfronteriza con operaciones intercompañía y potencial exposición a establecimiento permanente en México.',
      outcome:
        'Due diligence fiscal completo, carta opinión técnica y reestructuración contractual que eliminó contingencias previas al cierre.',
    },
  },
  {
    id: 'auditoria',
    letter: 'E',
    code: 'Área E · Dictaminación Independiente',
    title: 'Auditoría y Dictámenes',
    audience: 'Comités de auditoría, socios e instituciones financieras',
    summary:
      'Evaluación independiente de control interno y emisión de dictámenes financieros con rigor técnico para otorgar certidumbre verificable ante socios y terceros.',
    footerLabel: 'Certidumbre verificable',
    leadPartner: 'Socio Certificado de Auditoría y Dictaminación',
    services: [
      {
        title: 'Realización de Auditoría Interna',
        description:
          'Revisión independiente de procesos financieros y operativos, evaluación de cumplimiento de políticas internas y detección preventiva de riesgos.',
      },
      {
        title: 'Elaboración de Dictámenes de Estados Financieros',
        description:
          'Examen sistemático de cifras contables bajo normas de auditoría vigentes para la emisión de dictámenes financieros con validez institucional.',
      },
    ],
    regulatoryScope: [
      'Normas Internacionales de Auditoría (NIA)',
      'Normas de Información Financiera (CINIF)',
      'Dictamen Fiscal Electrónico (SIPRED — Art. 32-A CFF)',
      'Lineamientos de Comités de Auditoría y Gobierno Corporativo',
    ],
    caseExample: {
      context:
        'Requerimiento de estados financieros dictaminados y fortalecimiento de auditoría interna para línea de crédito sindicada.',
      outcome:
        'Emisión oportuna del dictamen financiero sin salvedades y plan trimestral de auditoría interna aprobado por el consejo.',
    },
  },
  {
    id: 'tramites',
    letter: 'F',
    code: 'Área F · Gestión Institucional',
    title: 'Gestión de Trámites Corporativos y Regulatorios',
    audience: 'Empresas en constitución, expansión o regularización',
    summary:
      'Representación y seguimiento puntual ante dependencias federales y registros públicos para mantener habilitada la operación legal, fiscal y marcaria de su empresa.',
    footerLabel: 'Habilitación regulatoria',
    leadPartner: 'Coordinador de Gestión Corporativa y Regulatoria',
    services: [
      {
        title: 'Inscripciones, Avisos ante el SAT y e.firma',
        description:
          'Gestión integral de inscripciones al RFC, presentación de avisos corporativos de actualización y tramitación de e.firma empresarial.',
      },
      {
        title: 'Registro de Marcas ante el IMPI',
        description:
          'Análisis de viabilidad registral, presentación de solicitudes marcarias y seguimiento ante el Instituto Mexicano de la Propiedad Industrial.',
      },
      {
        title: 'Avisos ante la Secretaría de Economía',
        description:
          'Presentación oportuna de avisos societarios obligatorios, publicaciones en el sistema electrónico y trámites ante la Secretaría de Economía.',
      },
    ],
    regulatoryScope: [
      'Reglamento del Código Fiscal de la Federación (Avisos al RFC y e.firma)',
      'Ley Federal de Protección a la Propiedad Industrial (IMPI)',
      'Publicaciones en el Sistema Electrónico de Sociedades Mercantiles (PSM — SE)',
      'Regulación de Inversión Extranjera y Secretaría de Economía',
    ],
    caseExample: {
      context:
        'Grupo empresarial de nueva creación requiriendo habilitación simultánea de RFC, e.firma, avisos ante SE y portafolio de marcas.',
      outcome:
        'Gestión coordinada ante SAT, IMPI y Secretaría de Economía completada en tiempo récord sin rechazos ni prevenciones.',
    },
  },
];

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    step: '01',
    title: 'Diagnóstico Inicial & Auditoría de Situación',
    description:
      'Examinamos minuciosamente los estados financieros, la estructura jurídica corporativa y la situación tributaria de su empresa para identificar contingencias inmediatas.',
    phaseLabel: 'Fase · Peritaje y radiografía',
    duration: 'Semanas 1 a 2',
    deliverables: [
      'Matriz de hallazgos legales, fiscales y contables priorizada por impacto patrimonial',
      'Revisión de opinión de cumplimiento 32-D, buzón tributario y balanzas NIF',
      'Mapa de riesgos contractuales y societarios vigentes',
    ],
    requirements:
      'Acceso controlado bajo Convenio de Confidencialidad (NDA) a constancia fiscal, últimos estados financieros y libros sociales.',
  },
  {
    step: '02',
    title: 'Estructuración Legal, Contable y Fiscal',
    description:
      'Diseño de la estrategia personalizada: adecuación contractual, gobierno corporativo, planeación impositiva lícita y optimización de flujos contables verificables.',
    phaseLabel: 'Fase · Despliegue normativo',
    duration: 'Semanas 3 a 6',
    deliverables: [
      'Arquitectura corporativa y actualización de estatutos, poderes y contratos clave',
      'Manual de políticas contables alineado a CINIF y criterios fiscales aplicables',
      'Protocolo preventivo de materialidad y archivo documental auditable',
    ],
    requirements:
      'Sesiones ejecutivas de validación con Dirección General, Contraloría y Consejo de Administración.',
  },
  {
    step: '03',
    title: 'Ejecución, Monitoreo y Defensa Activa',
    description:
      'Implementación coordinada con reporte mensual de estatus, seguimiento preventivo ante el SAT/autoridades y acompañamiento continuo en asambleas y dictámenes.',
    phaseLabel: 'Fase · Resguardo permanente',
    duration: 'Continuo / Anual',
    deliverables: [
      'Tablero mensual ejecutivo de cumplimiento tributario y cierre financiero NIF',
      'Acompañamiento directo en asambleas ordinarias/extraordinarias y comités',
      'Atención inmediata a requerimientos hacendarios o procedimientos de verificación',
    ],
    requirements:
      'Enlace periódico con gerencia financiera y comité de auditoría bajo calendario fiscal anual.',
  },
];

export const HERO_TECHNICAL_MODULES: TechnicalModuleItem[] = [
  {
    id: 'dictamen',
    tabLabel: 'Dictaminación',
    folio: 'Folio certificado',
    title: 'Dictaminación Preventiva Integral',
    description:
      'Modelado de defensa constitucional y reestructuración societaria con estricto apego a normas fiscales 2026.',
    standardTitle: 'NIF & Dictamen Fiscal',
    standardDesc: 'Certidumbre pericial contable',
    focusTitle: 'Blindaje Contractual',
    focusDesc: 'Mitigación de riesgos patrimoniales',
    normativeBase: 'Estructura auditable',
    registerCode: 'SOC-REG-7790-VA',
  },
  {
    id: 'nif',
    tabLabel: 'Normativa NIF',
    folio: 'CINIF 2026',
    title: 'Certificación Financiera NIF',
    description:
      'Conciliación de estados financieros básicos, notas técnicas y reconocimiento de ingresos bajo series NIF A–D.',
    standardTitle: 'Control Interno',
    standardDesc: 'Trazabilidad contable-bancaria',
    focusTitle: 'Anexo 24 SAT',
    focusDesc: 'Validación electrónica de pólizas',
    normativeBase: 'Auditoría financiera',
    registerCode: 'NIF-CERT-4120-VA',
  },
  {
    id: 'blindaje',
    tabLabel: 'Gobierno Corp.',
    folio: 'LGSM / PLD',
    title: 'Arquitectura Societaria Blindada',
    description:
      'Protocolización de asambleas, identificación de beneficiario controlador y resguardo fiduciario del patrimonio.',
    standardTitle: 'Beneficiario Controlador',
    standardDesc: 'Expediente Art. 32-B Ter CFF',
    focusTitle: 'Pactos Societarios',
    focusDesc: 'Continuidad y gobernanza',
    normativeBase: 'Blindaje estatutario',
    registerCode: 'CORP-GOV-9015-VA',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q-dictamen',
    category: 'fiscal',
    categoryLabel: 'Dictamen Fiscal (Art. 32-A CFF)',
    title:
      '¿Su entidad cumple con los umbrales de dictaminación obligatoria u optativa mediante Contador Público Inscrito (SIPRED)?',
    legalBasis: 'Art. 32-A Código Fiscal de la Federación',
    riskWeight: 25,
    options: [
      {
        label: 'Dictamen presentado y conciliado en tiempo',
        score: 25,
        note: 'Cumplimiento óptimo con certidumbre ante revisiones secuenciales.',
      },
      {
        label: 'En proceso de cierre o sin revisión previa de anexos',
        score: 14,
        note: 'Requiere validación anticipada de conciliación fiscal-contable.',
      },
      {
        label: 'Supera umbrales o desconoce obligatoriedad vigente',
        score: 4,
        note: 'Exposición directa a multas y restricción temporal de CSD.',
      },
    ],
  },
  {
    id: 'q-nif',
    category: 'nif',
    categoryLabel: 'Normas de Información Financiera (NIF)',
    title:
      '¿Sus estados financieros mensuales incorporan notas técnicas y reconocimiento bajo NIF vigentes (Series B, C y D)?',
    legalBasis: 'Normativa CINIF · Anexo 24 RMF',
    riskWeight: 25,
    options: [
      {
        label: 'Estados financieros auditados y alineados a NIF',
        score: 25,
        note: 'Base contable sólida para financiamiento, socios y autoridad.',
      },
      {
        label: 'Contabilidad enfocada únicamente en flujo fiscal',
        score: 12,
        note: 'Brecha técnica entre base contable y criterios de auditoría.',
      },
      {
        label: 'Atraso en balanzas o discrepancias CFDI vs. ERP',
        score: 3,
        note: 'Riesgo elevado de cartas invitación y diferencias de IVA/ISR.',
      },
    ],
  },
  {
    id: 'q-materialidad',
    category: 'materialidad',
    categoryLabel: 'Materialidad & Fecha Cierta',
    title:
      '¿Cuentan las operaciones de servicios intangibles e intercompañía con expediente de materialidad, entregables y fecha cierta?',
    legalBasis: 'Art. 5-A y 69-B CFF · Jurisprudencia SCJN',
    riskWeight: 25,
    options: [
      {
        label: 'Expedientes completos con ratificación y entregables',
        score: 25,
        note: 'Defensa sólida ante facultades de comprobación del SAT.',
      },
      {
        label: 'Solo se resguardan contratos simples y CFDI',
        score: 10,
        note: 'Vulnerabilidad ante objeciones de razón de negocios.',
      },
      {
        label: 'Documentación dispersa o sin archivo de soporte',
        score: 2,
        note: 'Contingencia crítica de rechazo de deducciones y acreditamientos.',
      },
    ],
  },
  {
    id: 'q-corporativo',
    category: 'corporativo',
    categoryLabel: 'Gobierno Corporativo & Beneficiario Controlador',
    title:
      '¿Están actualizados los libros de actas, registro de accionistas y el expediente de Beneficiario Controlador?',
    legalBasis: 'LGSM · Art. 32-B Ter, Quáter y Quinquies CFF',
    riskWeight: 25,
    options: [
      {
        label: 'Libros al día y expediente Art. 32-B Ter verificado',
        score: 25,
        note: 'Gobernanza societaria protegida ante inspecciones.',
      },
      {
        label: 'Actas parciales; expediente de beneficiario pendiente',
        score: 11,
        note: 'Sanciones administrativas evitables mediante regularización rápida.',
      },
      {
        label: 'Sin actualización de libros corporativos en más de 2 años',
        score: 4,
        note: 'Riesgo de responsabilidad solidaria e invalidez de acuerdos.',
      },
    ],
  },
];

export const CONSULTATION_AREAS = [
  'Derecho Corporativo y Estrategia',
  'Contabilidad y Control Interno',
  'Cumplimiento y Diagnóstico Fiscal',
  'Consultoría Fiscal Avanzada y Estrategia Internacional',
  'Auditoría y Dictámenes',
  'Gestión de Trámites Corporativos y Regulatorios',
];
