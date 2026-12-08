import { ServicePage } from '../components/ServicePage';
import { CASES } from '../content/casos';

export default function SoftwareAMedida() {
  return (
    <ServicePage
      path="/software-a-medida"
      kicker="DESARROLLO DE SOFTWARE A MEDIDA"
      title={<>Desarrollo de software a medida <em>para empresas en Argentina.</em></>}
      sub="Construimos sistemas que se adaptan a cómo trabaja tu empresa, y no al revés: gestión, plataformas, aplicaciones e integraciones, con mantenimiento y evolución después del lanzamiento."
      prose={[
        {
          h2: 'Qué es el desarrollo de software a medida',
          paragraphs: [
            'Desarrollar software a medida es construir un sistema pensado para la operación de una empresa en particular: sus flujos, sus roles, sus reglas y los sistemas con los que tiene que convivir. En lugar de adaptar la empresa a un producto estándar, el software se adapta a cómo trabaja tu equipo.',
            'Sodium es una [software factory](/software-factory) de Buenos Aires que desarrolla software a medida para empresas de Argentina: [sistemas de gestión, ERP y CRM](/sistemas-de-gestion-a-medida), plataformas web, aplicaciones, paneles internos e integraciones, y les suma [inteligencia artificial](/desarrollo-ia) y [automatización](/automatizacion) donde aportan. Trabajamos como equipo completo o integrados al tuyo, con demos semanales y el código en tus repositorios.',
          ],
        },
        {
          h2: 'Cuándo conviene un software a medida',
          paragraphs: [
            'Conviene cuando un proceso clave depende de planillas, cargas manuales o sistemas que no se hablan entre sí; cuando el software estándar resuelve una parte pero no lo que hace distinta a tu operación; o cuando necesitás integrar varios sistemas, sumar IA a un flujo real o manejar varios negocios sobre una misma base.',
            'Si lo que necesitás ya lo resuelve bien un producto del mercado, te lo vamos a decir. Muchas veces la mejor opción es combinar: mantener lo que funciona, integrarlo y desarrollar solo lo que falta.',
          ],
        },
        {
          h2: 'Cuánto cuesta y cuánto tarda',
          paragraphs: [
            'Todo lo que hacemos es modular: se puede empezar con muy poco y sumar módulos a medida que el negocio lo necesita. Como referencia, una web simple arranca desde USD 250 y un sistema grande, con muchos módulos e integraciones, puede rondar los USD 25.000 a 30.000. Entre esos dos extremos, el costo depende del alcance, los usuarios y roles, las integraciones, la migración de datos, la IA y el mantenimiento. Lo explicamos en detalle en [cuánto cuesta desarrollar un software a medida](/recursos/cuanto-cuesta-un-software-a-medida). Para cotizar empezamos por un brief de 30 minutos y en 48 horas enviamos un primer diagnóstico con el alcance.',
            'En plazos, el diagnóstico lleva 48 horas, la priorización una semana, el rediseño del flujo de una a dos semanas y la implementación de un sistema integrado entre 4 y 10 semanas. El detalle está en [cuánto tarda desarrollar un software](/recursos/cuanto-tarda-desarrollar-un-software).',
          ],
        },
      ]}
      blocks={[
        {
          kicker: 'QUÉ DESARROLLAMOS',
          title: <>Software pensado para <em>tu operación.</em></>,
          items: [
            ['Sistemas de gestión', 'ERP y CRM a medida: clientes, pagos, stock, facturación electrónica con ARCA y reportes propios, como [Zellgo](/casos-de-exito/zellgo) o [Sodium Retail](/casos-de-exito/sodium-retail).', '/sistemas-de-gestion-a-medida'],
            ['Plataformas sectoriales', 'Sistemas para la rutina de cada equipo: clínicos como [Instituto Ghisoni](/casos-de-exito/instituto-ghisoni), de salud domiciliaria como [House24](/casos-de-exito/house24) o de movilidad como [Zur Go](/casos-de-exito/zur-go).'],
            ['Sitios y experiencias web', 'Sitios con diseño editorial, reservas integradas y experiencias 3D con WebGL y Three.js, como [Rosaura](/casos-de-exito/rosaura) o [Lakshmi · Intencionate](/casos-de-exito/lakshmi-intencionate).'],
            ['Paneles y dashboards', 'Paneles internos por roles, métricas y reportes que se leen, como el dashboard de [Flux Marketing](/casos-de-exito/flux-marketing).'],
            ['Portales B2B', 'Plataformas de activos de marca, catálogo y especificaciones técnicas para distribuidores, como el tradesite de Rutini Wines.'],
            ['Integraciones y APIs', 'Conectamos el sistema con lo que ya usás: CRM, ERP, WhatsApp, Mercado Pago, ARCA y otras APIs. Más en [automatización de procesos](/automatizacion).'],
          ],
        },
        {
          kicker: 'POR QUÉ A MEDIDA',
          title: <>Lo estándar resuelve lo común. <em>Lo a medida, lo tuyo.</em></>,
          sub: <>Un software estándar resuelve lo que hacen todas las empresas; uno a medida resuelve lo que hace distinta a la tuya. Comparamos las dos opciones en <a className="text-link" href="/recursos/software-a-medida-vs-software-estandar">software a medida vs. software estándar</a>.</>,
          items: [
            ['Se adapta al proceso', 'Los flujos, roles y reglas del sistema son los de tu operación, no los de una plantilla.'],
            ['Crece con el negocio', 'Se pueden sumar módulos, negocios o sucursales sobre la misma base, como en Sodium Retail, donde cada negocio tiene su caja, stock, usuarios y facturación.'],
            ['Convive con lo que ya hay', 'Se integra con tus sistemas actuales y, cuando hace falta reemplazar uno, migramos los datos, como en el cambio de sistema de Instituto Ghisoni.'],
            ['Es tuyo', 'El código queda en tus repositorios, documentado, y decidís cómo evoluciona.'],
          ],
        },
      ]}
      showProcess
      faqTitle={<>Software a medida: <em>preguntas frecuentes.</em></>}
      casesTitle={<>Software a medida <em>en producción.</em></>}
      cases={CASES.filter((c) => c.services.includes('software-a-medida'))}
      articles={['cuanto-cuesta-un-software-a-medida', 'como-reemplazar-excel-por-un-sistema', 'como-elegir-una-software-factory']}
    />
  );
}
