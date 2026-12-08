/** A card: title, text (may hold [label](/path) links) and optional link. */
export type Feature = [title: string, text: string, href?: string];

/** The services, each linking to its page (home and inner pages). */
export const SERVICE_LINKS: Feature[] = [
  [
    'Software factory',
    'Un equipo que diseña, desarrolla y mantiene tu software de punta a punta, o que se integra con el tuyo.',
    '/software-factory',
  ],
  [
    'Software a medida',
    'Sistemas de gestión, plataformas, aplicaciones e integraciones construidos sobre cómo trabaja tu empresa.',
    '/software-a-medida',
  ],
  [
    'Sistemas de gestión a medida',
    'ERP, CRM y sistemas internos con stock, caja, facturación electrónica con ARCA, agenda, roles y reportes propios.',
    '/sistemas-de-gestion-a-medida',
  ],
  [
    'Inteligencia artificial',
    'Agentes, asistentes y búsqueda sobre el conocimiento interno, integrados con tus sistemas y con control humano.',
    '/desarrollo-ia',
  ],
  [
    'Agentes y chatbots con IA',
    'Agentes que atienden por WhatsApp, Instagram y la web: califican, reservan, cotizan y cobran, y pasan a una persona cuando hace falta.',
    '/agentes-ia',
  ],
  [
    'Automatización de procesos',
    'Integraciones por API y flujos automáticos para dejar atrás las cargas manuales, con trazabilidad.',
    '/automatizacion',
  ],
];

export const SERVICE_NAMES: Record<string, string> = {
  'software-a-medida': 'Software a medida',
  'sistemas-de-gestion-a-medida': 'Sistemas de gestión a medida',
  'agentes-ia': 'Agentes y chatbots con IA',
  'desarrollo-ia': 'Desarrollo de IA',
  automatizacion: 'Automatización',
};
