import { ServicePage } from '../components/ServicePage';
import { CASES } from '../content/casos';

export default function SistemasDeGestion() {
  return (
    <ServicePage
      path="/sistemas-de-gestion-a-medida"
      kicker="SISTEMAS DE GESTIÓN A MEDIDA"
      title={<>Sistemas de gestión a medida <em>para empresas.</em></>}
      sub="Desarrollamos sistemas de gestión, ERP y CRM a medida: clientes, ventas, stock, caja, pagos, facturación electrónica con ARCA, agenda, roles y reportes, construidos sobre cómo trabaja tu empresa."
      prose={[
        {
          h2: 'Un sistema de gestión hecho para tu operación',
          paragraphs: [
            'Muchas empresas gestionan su operación con planillas de Excel, mensajes de WhatsApp y un sistema que resuelve solo una parte. Funciona hasta que crece el volumen: los datos se duplican, nadie sabe cuál es la versión correcta y cada reporte lleva horas de trabajo manual.',
            'Un sistema de gestión a medida reúne esa información en un solo lugar, con las reglas, los roles y los flujos que ya usa tu equipo. En Sodium desarrollamos sistemas de gestión para empresas argentinas: un ERP/CRM para una administradora financiera, una plataforma de caja, stock y facturación para varios negocios, un sistema clínico para consultorios y una plataforma de asistencia domiciliaria con informes firmados.',
          ],
        },
        {
          h2: 'ERP enlatado, sistema a medida o los dos',
          paragraphs: [
            'Un ERP estándar resuelve lo que hacen todas las empresas y se implementa rápido. Un sistema de gestión a medida conviene cuando tu operación tiene reglas propias, varios negocios o sucursales, o integraciones que el enlatado no resuelve. Muchas veces lo mejor es combinar: mantener lo que ya funciona, integrarlo por API y desarrollar solo lo que falta. Lo comparamos en [software a medida vs. software estándar](/recursos/software-a-medida-vs-software-estandar).',
          ],
        },
      ]}
      blocks={[
        {
          kicker: 'QUÉ INCLUYE',
          title: <>Los módulos que <em>tu empresa necesita.</em></>,
          sub: 'Cada sistema se arma con los módulos de tu operación, ni más ni menos. Estos son los más habituales.',
          items: [
            ['Clientes, leads y ventas', 'Fichas de clientes, pipeline comercial, seguimiento de leads y membresías, como en el ERP/CRM de [Zellgo](/casos-de-exito/zellgo) o el CRM inmobiliario de [Peitho · Real Estate](/casos-de-exito/peitho-estates).'],
            ['Stock, caja y facturación', 'Caja por punto de venta, control de stock, usuarios y facturación electrónica A y B con ARCA, incluso sin internet, como en [Sodium Retail](/casos-de-exito/sodium-retail).'],
            ['Agenda y turnos', 'Agenda sin solapamientos, fichas, historia clínica y estudios en PDF, como en el sistema de [Instituto Ghisoni](/casos-de-exito/instituto-ghisoni).'],
            ['Operación en campo', 'Pacientes, cupos, visitas con ruteo, informes firmados y app para el profesional, como en [House24](/casos-de-exito/house24).'],
            ['Pagos y cobranzas', 'Registro de pagos, cuotas y membresías, y cobros con Mercado Pago integrados al sistema.'],
            ['Roles, auditoría y reportes', 'Permisos por rol, registro de quién hizo qué y reportes propios para la jefatura, sin armar planillas a mano.'],
          ],
        },
        {
          kicker: 'POR QUÉ A MEDIDA',
          title: <>Tu forma de trabajar, <em>no la de una plantilla.</em></>,
          items: [
            ['Reemplaza las planillas', 'La información deja de estar repartida en archivos y mensajes: una sola fuente, al día y con permisos.'],
            ['Varios negocios, un sistema', 'Sucursales o negocios distintos sobre la misma base, cada uno con su caja, stock y usuarios, y un panel para verlos juntos.'],
            ['Migración sin traumas', 'Migramos los datos del sistema anterior o de tus planillas, validados, como en el cambio de sistema de Instituto Ghisoni.'],
            ['Se integra con lo que ya usás', 'ARCA, Mercado Pago, WhatsApp, CRM, ERP y otras APIs. Más en [automatización de procesos](/automatizacion).'],
            ['Suma IA donde aporta', 'Scoring de leads, siguiente mejor acción o un agente que carga pedidos en el sistema. Más en [agentes de IA](/agentes-ia).'],
            ['El código es tuyo', 'Queda en los repositorios de tu empresa, documentado, y decidís cómo evoluciona.'],
          ],
        },
      ]}
      showProcess
      casesTitle={<>Sistemas de gestión <em>en producción.</em></>}
      cases={CASES.filter((c) => c.services.includes('sistemas-de-gestion-a-medida'))}
      faqTitle={<>Sistemas de gestión a medida: <em>preguntas frecuentes.</em></>}
      articles={['como-reemplazar-excel-por-un-sistema', 'cuanto-cuesta-un-software-a-medida', 'software-a-medida-vs-software-estandar']}
    />
  );
}
