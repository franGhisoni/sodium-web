import { ServicePage } from '../components/ServicePage';
import { CASES } from '../content/casos';

export default function AgentesIA() {
  return (
    <ServicePage
      path="/agentes-ia"
      kicker="AGENTES Y CHATBOTS CON IA"
      title={<>Desarrollo de agentes de IA <em>y chatbots para empresas.</em></>}
      sub="Desarrollamos agentes de inteligencia artificial que atienden por WhatsApp, Instagram y la web: califican consultas, toman reservas, cotizan, cobran con Mercado Pago y cargan todo en tus sistemas, con una persona al mando."
      prose={[
        {
          h2: 'Qué es un agente de IA y en qué se diferencia de un chatbot',
          paragraphs: [
            'Un chatbot tradicional responde con un menú o un guion fijo. Un agente de IA entiende lo que escribe cada persona, usa los datos reales de tu empresa y hace cosas: califica un lead, agenda una visita, cotiza un viaje sobre la ruta real o genera un cobro. Todo dentro de límites claros, con trazabilidad y con la posibilidad de pasar la conversación a una persona.',
            'En Sodium desarrollamos agentes de IA a medida para empresas argentinas, integrados con CRM, agendas, Mercado Pago y los sistemas que ya usás. No vendemos una plataforma de chatbots: construimos el agente que tu operación necesita, y lo conectamos con tu equipo.',
          ],
        },
        {
          h2: 'Dónde suma un agente de IA',
          paragraphs: [
            'Donde hay muchas conversaciones parecidas y cada respuesta lleva a una acción: atención comercial y calificación de leads, reservas y turnos, pedidos, cotizaciones y cobros. El agente atiende a toda hora y el equipo se concentra en las conversaciones que necesitan criterio.',
          ],
        },
      ]}
      blocks={[
        {
          kicker: 'QUÉ HACEN NUESTROS AGENTES',
          title: <>Conversaciones que <em>terminan en una acción.</em></>,
          items: [
            ['Atender y calificar leads', 'Responde por WhatsApp, Instagram y la web, califica cada consulta y la deja en el CRM, como [Peitho](/casos-de-exito/peitho).'],
            ['CRM con agente conversacional', 'Pipeline con scoring IA por lead, agenda de visitas, siguiente mejor acción y reactivación de contactos fríos, como [Peitho · Real Estate](/casos-de-exito/peitho-estates).'],
            ['Pedidos y cotizaciones por WhatsApp', 'Toma origen y destino, cotiza sobre la ruta real, cobra con Mercado Pago y manda el pedido al panel, como [Zur Go](/casos-de-exito/zur-go).'],
            ['Reservas y señas', 'Responde dudas, agenda el turno y cobra la seña por Mercado Pago o transferencia, como en [Eterna](/casos-de-exito/eterna).'],
            ['La voz de tu marca', 'Un agente que habla como tu marca y acompaña reservas y vouchers de regalo, como en [Lakshmi · Intencionate](/casos-de-exito/lakshmi-intencionate).'],
            ['Paso a una persona', 'Cuando una conversación necesita a alguien del equipo, el agente la deriva con todo el contexto.'],
          ],
        },
        {
          kicker: 'CÓMO LOS CONSTRUIMOS',
          title: <>IA con reglas claras <em>y el equipo al mando.</em></>,
          sub: <>El paso a paso está en <a className="text-link" href="/recursos/como-implementar-ia-en-una-empresa">cómo implementar inteligencia artificial en una empresa</a>.</>,
          items: [
            ['Integrados a tus sistemas', 'CRM, agenda, Mercado Pago, bases de datos y APIs: el agente trabaja con datos reales, no con respuestas inventadas.'],
            ['Límites definidos', 'Qué resuelve la IA, qué decide el equipo y qué acciones piden confirmación antes de ejecutarse.'],
            ['Los mejores modelos', 'Elegimos para cada caso entre modelos de OpenAI, Anthropic u open source.'],
            ['Medimos y ajustamos', 'Acompañamos la adopción, medimos resultados y mejoramos el agente en uso real.'],
          ],
        },
      ]}
      showProcess
      casesTitle={<>Agentes de IA <em>en producción.</em></>}
      cases={CASES.filter((c) => c.services.includes('agentes-ia'))}
      faqTitle={<>Agentes de IA y chatbots: <em>preguntas frecuentes.</em></>}
      articles={['como-implementar-ia-en-una-empresa', 'como-automatizar-procesos-empresariales', 'cuanto-cuesta-un-software-a-medida']}
    />
  );
}
