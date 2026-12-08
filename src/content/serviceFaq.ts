/**
 * Frequently asked questions shown on each service page. The FAQPage
 * structured data (src/seo.ts) reads the same lists, so what Google reads is
 * exactly what the page shows. Every answer uses facts the site already
 * states (process and timings, ways of working, integrations, cases): no
 * prices, no invented figures.
 */
export interface QA {
  question: string;
  answer: string;
}

const COTIZAR: QA = {
  question: '¿Cómo se cotiza el proyecto?',
  answer:
    'Empezamos por un brief de 30 minutos para entender el problema y en 48 horas te enviamos un primer diagnóstico con el alcance propuesto. Trabajamos de forma modular, así que se puede empezar con muy poco y sumar módulos después: una web simple arranca desde USD 250 y un sistema grande, con muchos módulos e integraciones, puede rondar los USD 25.000 a 30.000. El número exacto depende del alcance, las integraciones y la migración de datos; lo explicamos en la guía sobre cuánto cuesta un software a medida.',
};

const CODIGO: QA = {
  question: '¿De quién es el código?',
  answer:
    'De tu empresa. Documentamos las decisiones técnicas y de producto y dejamos el código en tus repositorios, así decidís cómo evoluciona el sistema.',
};

const DESPUES: QA = {
  question: '¿Qué pasa después del lanzamiento?',
  answer:
    'Hacemos el acompañamiento inicial, monitoreamos el sistema y resolvemos lo que aparezca en producción. Después podés quedarte con la operación o seguir con nosotros para mejoras, soporte y evolución.',
};

export const SERVICE_FAQ: Record<string, QA[]> = {
  '/software-a-medida': [
    {
      question: '¿Qué es el desarrollo de software a medida?',
      answer:
        'Es construir un sistema pensado para la operación de una empresa en particular, con sus flujos, roles, reglas e integraciones, en lugar de adaptar la empresa a un producto estándar. Puede ser un sistema de gestión, un CRM, una plataforma web, una aplicación o una integración entre sistemas.',
    },
    {
      question: '¿Cuánto tarda desarrollar un software a medida?',
      answer:
        'El diagnóstico lleva 48 horas, la priorización una semana y el rediseño del flujo de una a dos semanas. La implementación de un sistema integrado a varios flujos suele llevar entre 4 y 10 semanas, y una intervención puntual puede salir en semanas.',
    },
    COTIZAR,
    {
      question: '¿Pueden migrar los datos de un sistema anterior o de planillas de Excel?',
      answer:
        'Sí. Limpiamos, validamos y migramos la información para que no se pierda nada, como hicimos en el cambio de sistema de Instituto Ghisoni.',
    },
    {
      question: '¿Con qué sistemas se puede integrar?',
      answer:
        'Con lo que ya usás: CRM, ERP, WhatsApp, Mercado Pago, la facturación electrónica de ARCA, bases de datos y otras APIs.',
    },
    CODIGO,
    DESPUES,
    {
      question: '¿Trabajan con empresas de todo el país?',
      answer:
        'Sí. Somos una software factory de Buenos Aires y trabajamos con empresas de distintas provincias, como Impacto Castex en Eduardo Castex, La Pampa, o Rutini Wines y Escorihuela Gascón.',
    },
  ],

  '/sistemas-de-gestion-a-medida': [
    {
      question: '¿Qué es un sistema de gestión a medida?',
      answer:
        'Es un sistema construido para la operación de tu empresa: clientes, ventas, stock, caja, pagos, facturación, agenda, roles y reportes, con las reglas y los flujos que ya usa tu equipo. Puede reemplazar planillas o un sistema anterior, o convivir con el software que ya tenés.',
    },
    {
      question: '¿Conviene un sistema a medida o un ERP enlatado?',
      answer:
        'Un ERP estándar resuelve lo que hacen todas las empresas y se implementa rápido. Un sistema a medida conviene cuando tu operación tiene reglas propias, varios negocios o sucursales, o integraciones que el enlatado no resuelve. También hay un camino intermedio: integrar lo que ya funciona y desarrollar solo lo que falta.',
    },
    {
      question: '¿Puede emitir factura electrónica con ARCA?',
      answer:
        'Sí. Integramos la facturación electrónica de ARCA. En Sodium Retail, por ejemplo, cada negocio emite factura A y B y puede vender sin internet.',
    },
    {
      question: '¿Pueden reemplazar las planillas de Excel que usamos hoy?',
      answer:
        'Sí. Relevamos cómo se usan hoy, definimos qué datos y reglas pasan al sistema, migramos la información validándola y acompañamos al equipo en el cambio.',
    },
    {
      question: '¿Se puede usar en varias sucursales o negocios?',
      answer:
        'Sí. En Sodium Retail, una sola plataforma maneja un kiosco, un supermercado, una ferretería y un alquiler de ski, cada uno con su caja, stock, usuarios y facturación, y un panel para verlos juntos.',
    },
    {
      question: '¿Cuánto tarda?',
      answer:
        'El primer diagnóstico y alcance llega en 48 horas. La implementación de un sistema integrado a varios flujos suele llevar entre 4 y 10 semanas.',
    },
    COTIZAR,
    CODIGO,
  ],

  '/agentes-ia': [
    {
      question: '¿Qué es un agente de IA para empresas?',
      answer:
        'Es un sistema que conversa con clientes o con el equipo y además hace cosas: califica una consulta, toma una reserva, cotiza, cobra una seña o carga un pedido en tus sistemas, dentro de límites claros y con trazabilidad.',
    },
    {
      question: '¿En qué canales funciona?',
      answer:
        'WhatsApp, Instagram y la web. Peitho atiende en los tres canales, Zur Go toma pedidos de remis por WhatsApp y Eterna responde y reserva turnos con un chat con IA en su sitio.',
    },
    {
      question: '¿Qué diferencia hay entre un chatbot y un agente de IA?',
      answer:
        'Un chatbot tradicional responde con un menú o un guion fijo. Un agente de IA entiende lo que escribe la persona, usa los datos reales de tu empresa y ejecuta acciones en tus sistemas, como agendar una visita o generar un cobro.',
    },
    {
      question: '¿Qué pasa si el agente no sabe responder?',
      answer:
        'Definimos qué resuelve la IA, qué decide el equipo y qué acciones piden confirmación. Cuando una conversación necesita a una persona, el agente la deriva con el contexto completo.',
    },
    {
      question: '¿Se integra con mi CRM y con Mercado Pago?',
      answer:
        'Sí. Peitho está integrado al CRM, y Zur Go y Eterna cobran con Mercado Pago. También integramos agendas, bases de datos y otras APIs.',
    },
    {
      question: '¿Qué modelos de IA usan?',
      answer:
        'Elegimos para cada caso entre modelos de OpenAI, Anthropic u open source. No desarrollamos modelos propios: nuestro valor está en conectar el modelo con tus datos, tus reglas y tu equipo.',
    },
    {
      question: '¿Cuánto tarda tener un agente funcionando?',
      answer:
        'El diagnóstico lleva 48 horas. Una intervención puntual puede salir en semanas, y un agente integrado a varios sistemas suele llevar entre 4 y 10 semanas de implementación.',
    },
    COTIZAR,
  ],

  '/desarrollo-ia': [
    {
      question: '¿Qué tipo de proyectos de IA desarrollan?',
      answer:
        'Agentes conversacionales, asistentes que preparan el trabajo del equipo, búsqueda sobre el conocimiento interno (RAG), IA generativa para contenido y análisis o scoring sobre datos de negocio, siempre integrados a los sistemas de la empresa.',
    },
    {
      question: '¿Desarrollan modelos de IA propios?',
      answer:
        'No es nuestro objetivo. Elegimos los mejores modelos disponibles para cada caso y construimos el sistema que los conecta con tus datos, herramientas, reglas y equipo.',
    },
    {
      question: '¿Cómo se mantiene el control humano?',
      answer:
        'Definimos qué hace la IA, qué decide el equipo y qué acciones piden confirmación antes de ejecutarse. Cada acción queda trazada.',
    },
    {
      question: '¿Por dónde conviene empezar?',
      answer:
        'Por un problema concreto del flujo de trabajo, no por la herramienta: el punto donde la IA libera capacidad, mejora una decisión o acelera un resultado que importa. Si todavía no está claro, empezamos por mapear y priorizar.',
    },
    COTIZAR,
  ],

  '/automatizacion': [
    {
      question: '¿Qué procesos conviene automatizar primero?',
      answer:
        'Las tareas repetitivas, con reglas claras y mucho volumen: cargas manuales, pasar datos de un sistema a otro, armar reportes, enviar avisos o conciliar información. Donde hay texto o criterio, la IA puede preparar el trabajo y el equipo decide.',
    },
    {
      question: '¿Se pueden automatizar procesos administrativos?',
      answer:
        'Sí: carga y actualización de datos, facturación, seguimiento de pagos, reportes y avisos. Conectamos los sistemas por API para que la información esté al día sin cargas manuales.',
    },
    {
      question: '¿Qué pasa si una automatización falla?',
      answer:
        'Diseñamos cada flujo para que sea predecible, trazable y reversible: queda registro de lo que hizo y se puede volver atrás.',
    },
    COTIZAR,
  ],

  '/software-factory': [
    {
      question: '¿Qué es una software factory?',
      answer:
        'Una empresa que diseña, desarrolla y mantiene software para otras empresas: sistemas de gestión, plataformas, aplicaciones, integraciones y, cada vez más, inteligencia artificial aplicada a la operación.',
    },
    {
      question: '¿Dónde está Sodium?',
      answer:
        'Nuestra base está en la Ciudad de Buenos Aires, y trabajamos con empresas de distintas provincias, como Impacto Castex en La Pampa.',
    },
    {
      question: '¿Pueden sumarse a nuestro equipo de desarrollo?',
      answer:
        'Sí. Podemos funcionar como equipo completo o integrarnos con las áreas de diseño, producto y tecnología de tu empresa, con demos semanales y decisiones documentadas.',
    },
    CODIGO,
    COTIZAR,
  ],
};
