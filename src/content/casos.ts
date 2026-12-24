import {
  DETALLE_ETERNA,
  DETALLE_FLUX,
  DETALLE_INSTITUTO,
  DETALLE_LAKSHMI,
  DETALLE_METRON,
  DETALLE_PEPPER,
  DETALLE_TALLER,
  DETALLE_TURNOS,
  DETALLE_ZELLGO,
  DETALLE_ZURGO,
} from './casosDetalle';

/** Service pages a case is linked to (and links back from). */
export type ServiceSlug =
  | 'software-a-medida'
  | 'sistemas-de-gestion-a-medida'
  | 'desarrollo-ia'
  | 'agentes-ia'
  | 'automatizacion';

export interface DetailSection {
  title: string;
  lead: string;
  grid?: Array<[string, string]>;
  flow?: Array<[string, string]>;
  notes?: string[];
  /** Videos cortos en loop, cada uno con su página en vivo. */
  films?: DetailFilm[];
}

export interface DetailFilm {
  /** Archivo en /cases, sin extensión (.mp4 y .webp). */
  file: string;
  title: string;
  text: string;
  href: string;
}

/**
 * Real projects shown on the home page and on /casos-de-exito. Every field
 * here is the project's own copy; the detail pages only re-arrange it.
 */
export interface Case {
  id: string;
  /** URL segment of the case page: /casos-de-exito/<slug>. */
  slug: string;
  services: ServiceSlug[];
  tag: string;
  name: string;
  desc: string;
  stat: string;
  live?: string;
  img?: string;
  featured?: boolean;
  chips?: string[];
  /** Long-form detail rendered by its own component. */
  detail?: 'impacto';
  sections?: DetailSection[];
  liveLabel?: string;
}

export const CASES: Case[] = [
  {
    id: 'sodium-taller',
    slug: 'sodium-taller',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida', 'automatizacion'],
    img: '/cases/taller.webp',
    tag: 'GESTIÓN · FABRICACIÓN A MEDIDA',
    name: 'Sodium Taller',
    desc: 'Sistema para carpinterías de muebles y de aluminio: de las medidas salen el dibujo, el despiece, el plan de corte que menos material desperdicia, el presupuesto y la hoja de taller.',
    stat: 'Despiece automático · corte optimizado · hoja de taller',
    sections: DETALLE_TALLER,
  },
  {
    id: 'turnos-y-recetas',
    slug: 'turnos-y-recetas',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida', 'automatizacion'],
    img: '/cases/turnos.webp',
    tag: 'GESTIÓN · CENTROS MÉDICOS',
    name: 'Turnos y Recetas',
    desc: 'Sistema para centros médicos: el paciente saca turno o pide su receta desde un link, sin llamar ni instalar nada, y la secretaría y cada médico lo ven al instante en su agenda y su bandeja.',
    stat: 'Turnos por link · bandeja de recetas · recordatorios',
    sections: DETALLE_TURNOS,
  },
  {
    id: 'pepper',
    slug: 'pepper',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida', 'desarrollo-ia', 'automatizacion'],
    img: '/cases/pepper.webp',
    tag: 'CRM · PRODUCTO PROPIO',
    name: 'Pepper',
    desc: 'El sistema con el que gestionamos Sodium todos los días: ventas, proyectos, cobros, mantenimientos y documentos en un solo lugar, con un servidor MCP para que los agentes de IA trabajen sobre los mismos datos.',
    stat: 'En uso diario · conectado a agentes de IA por MCP',
    sections: DETALLE_PEPPER,
  },
  {
    id: 'peitho',
    slug: 'peitho',
    services: ['desarrollo-ia', 'automatizacion', 'agentes-ia'],
    img: '/cases/peitho.webp',
    tag: 'AGENTE IA · COMERCIAL',
    name: 'Peitho',
    desc: 'Agente que atiende, califica y cierra leads por WhatsApp, Instagram y web. Integrado al CRM.',
    stat: '+187% leads calificados / mes',
    live: 'https://peitho.ghisoni.com.ar/',
  },
  {
    id: 'peitho-estates',
    slug: 'peitho-estates',
    services: ['desarrollo-ia', 'software-a-medida', 'agentes-ia', 'sistemas-de-gestion-a-medida'],
    img: '/cases/peitho-estates.webp',
    tag: 'AGENTE IA · REAL ESTATE',
    name: 'Peitho · Real Estate',
    desc: 'CRM inmobiliario con agente conversacional: pipeline de leads con scoring IA, agenda de visitas, siguiente mejor acción y reactivación de contactos fríos.',
    stat: 'Score IA por lead · 5 etapas de pipeline',
    live: 'https://demo.peitho.ghisoni.com.ar/',
  },
  {
    id: 'sodium-retail',
    slug: 'sodium-retail',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida'],
    img: '/cases/retail.webp',
    tag: 'GESTIÓN · RETAIL',
    name: 'Sodium Retail',
    desc: 'Una plataforma para varios negocios: kiosco, supermercado, ferretería y alquiler de ski, cada uno con su caja, stock, usuarios y facturación electrónica, y un panel para verlos todos juntos.',
    stat: 'Factura A y B con ARCA · vende sin internet',
    live: 'https://sodium-retail-production.up.railway.app/',
  },
  {
    id: 'impacto-castex',
    slug: 'impacto-castex',
    services: ['software-a-medida', 'desarrollo-ia', 'automatizacion'],
    img: '/cases/impacto.webp',
    tag: 'MEDIO DIGITAL · NOTICIAS',
    name: 'Impacto Castex',
    desc: 'Diario digital de Eduardo Castex, La Pampa: sitio público con radio en vivo, panel de redacción accesible y placas y copys para redes generados con IA.',
    stat: 'En producción · impactocastex.com.ar',
    live: 'https://impactocastex.com.ar/',
    liveLabel: 'Abrir el diario',
    detail: 'impacto',
  },
  {
    id: 'flux',
    slug: 'flux-marketing',
    services: ['desarrollo-ia', 'automatizacion', 'software-a-medida'],
    tag: 'DASHBOARD · ADS',
    name: 'Flux Marketing',
    desc: 'Análisis de inversión publicitaria multi-marca con insight IA. Series temporales con brush.',
    stat: '$29.4M USD analizados',
    sections: DETALLE_FLUX,
  },
  {
    id: 'rosaura',
    slug: 'rosaura',
    services: ['software-a-medida'],
    img: '/cases/rosaura.webp',
    tag: 'WEB · HOSPITALITY',
    name: 'Rosaura',
    desc: 'Sitio para experiencia gastronómica premium de Escorihuela Gascón. Diseño editorial, reservas integradas.',
    stat: '4.2× conversión vs. sitio anterior',
    live: 'https://escorihuela.com/rosaura/',
  },
  {
    id: 'eterna',
    slug: 'eterna',
    services: ['desarrollo-ia', 'software-a-medida', 'agentes-ia'],
    tag: 'AGENTE IA · ESTÉTICA',
    name: 'Eterna',
    desc: 'Sitio y reservas para un centro de depilación láser y estética médica en Lomas de Zamora: chat con IA, seña por Mercado Pago o transferencia y panel interno.',
    stat: 'Chat de reservas · seña · panel de pacientes',
    sections: DETALLE_ETERNA,
  },
  {
    id: 'metron',
    slug: 'metron',
    services: ['software-a-medida'],
    tag: 'PRODUCTO · FINTECH',
    name: 'Metron',
    desc: 'Plataforma de finanzas personales: tracking de gastos, presupuestos, metas, clasificación automática.',
    stat: '99.98% uptime · 18 meses',
    live: 'https://metron.ghisoni.com.ar/',
    sections: DETALLE_METRON,
  },
  {
    id: 'zellgo',
    slug: 'zellgo',
    services: ['software-a-medida', 'automatizacion', 'sistemas-de-gestion-a-medida'],
    tag: 'ERP/CRM · INVERSIONES',
    name: 'Zellgo',
    desc: 'ERP/CRM para administradora financiera. Clientes, leads, pagos, membresías, reportería custom.',
    stat: '60.450 registros operativos',
    sections: DETALLE_ZELLGO,
  },
  {
    id: 'zurgo',
    slug: 'zur-go',
    services: ['desarrollo-ia', 'software-a-medida', 'agentes-ia'],
    img: '/cases/zurgo.webp',
    live: 'https://demo-production-9fef.up.railway.app/',
    tag: 'AGENTE IA · MOVILIDAD',
    name: 'Zur Go',
    desc: 'Pedidos de remis por WhatsApp con IA: el asistente toma origen y destino, cotiza sobre la ruta real y cobra con Mercado Pago. El pedido llega al panel con el chofer más cercano sugerido, y el pasajero ve el auto moverse en el mapa.',
    stat: 'WhatsApp · despacho · app del chofer · seguimiento en vivo',
    sections: DETALLE_ZURGO,
  },
  {
    id: 'house24',
    slug: 'house24',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida'],
    img: '/cases/house24.webp',
    live: 'https://house24-demo-production.up.railway.app/',
    tag: 'GESTIÓN · SALUD DOMICILIARIA',
    name: 'House24',
    desc: 'Plataforma de asistencia domiciliaria: los médicos cargan y firman sus informes, la coordinación gestiona pacientes, cupos y visitas, y la jefatura ve toda la operación. Con ruteo de visitas, informes por obra social y app para el médico.',
    stat: 'Informes firmados · ruteo de visitas · PAMI y obras sociales',
  },
  {
    id: 'instituto-ghisoni',
    slug: 'instituto-ghisoni',
    services: ['software-a-medida', 'sistemas-de-gestion-a-medida'],
    img: '/cases/instituto.webp',
    tag: 'SISTEMA CLÍNICO · SALUD',
    name: 'Instituto Ghisoni',
    desc: 'Sistema clínico para consultorios de ginecología: agenda sin solapamientos, fichas de pacientes, consultas, estudios en PDF, roles con auditoría y migración del sistema anterior.',
    stat: 'Agenda · Historia clínica · Roles y auditoría',
    sections: DETALLE_INSTITUTO,
  },
  {
    id: 'lakshmi',
    slug: 'lakshmi-intencionate',
    services: ['software-a-medida', 'desarrollo-ia', 'agentes-ia'],
    img: '/cases/lakshmi.webp',
    tag: 'ECOSISTEMA · EXPERIENCIA 3D · AGENTE IA',
    name: 'Lakshmi · Intencionate',
    desc: 'Una reserva que se siente como un objeto: el golden ticket 3D se entrega con una animación de entrada, se gira con el dedo o el mouse y se rasga por la línea perforada para confirmar el turno. Detrás, un ecosistema completo para Lakshmi Masajes: sitio React, agente conversacional con la voz de la marca, vouchers de regalo y panel de gestión por roles.',
    stat: 'Ticket 3D en tiempo real · reservas · vouchers · panel',
    live: 'https://lakshmi.sodium.ghisoni.com.ar/ticket',
    featured: true,
    chips: ['WebGL / Three.js', 'Material holográfico', 'Talón con QR', 'Chat con IA', 'Panel por roles'],
    sections: DETALLE_LAKSHMI,
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
