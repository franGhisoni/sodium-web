import type { DetailSection } from './casos';

export const DETALLE_FLUX: DetailSection[] = [
  {
    title: 'Del dato suelto al informe',
    lead: 'Flux toma los resultados publicitarios desde Google Sheets y los convierte en un tablero por marca, con lectura automática de cada período.',
    flow: [
      ['Lee las planillas', 'Consulta los datos de cada marca directamente desde Google Sheets.'],
      ['Compara períodos', 'Enfrenta el período elegido con el anterior, canal por canal.'],
      ['Escribe el análisis', 'La IA redacta un resumen y lo que pasó en awareness, consideración y conversión.'],
      ['Sugiere el próximo paso', 'Cierra cada análisis con una sugerencia, según la industria, el objetivo y el tono de la marca.'],
    ],
  },
  {
    title: 'Pensado para sumar marcas',
    lead: 'Cada cliente tiene su propio espacio, y sumar uno nuevo es cuestión de configuración.',
    grid: [
      ['Vistas de análisis', 'Resumen general, detalle por canal, comparación y exploración libre de los datos.'],
      ['Una configuración por cliente', 'Una marca nueva se agrega desde un solo archivo, con su industria, objetivo y tono.'],
    ],
  },
];

export const DETALLE_METRON: DetailSection[] = [
  {
    title: 'Finanzas personales, a la argentina',
    lead: 'Metron está pensado para quien maneja pesos y dólares a la vez, y para las tarjetas de crédito con sus fechas de cierre y vencimiento.',
    grid: [
      ['Pesos y dólares', 'Cada movimiento se guarda en ARS y USD, con cotizaciones blue, oficial y MEP que se actualizan cada 15 minutos.'],
      ['Tarjetas de verdad', 'Resúmenes según los días de cierre y vencimiento de cada tarjeta, también en los meses cortos.'],
      ['Lo que viene', 'Proyección de ingresos y gastos recurrentes para anticipar el mes.'],
      ['Metas y grupos', 'Planificación de objetivos y grupos para compartir las finanzas con otras personas.'],
      ['Inversiones', 'Seguimiento de la cartera con cotizaciones de mercado e historial de patrimonio neto.'],
      ['Siempre a mano', 'Se instala en el celular como una app.'],
    ],
  },
];

export const DETALLE_ZELLGO: DetailSection[] = [
  {
    title: 'Toda la operación en un solo lugar',
    lead: 'Zellgo reúne la cara pública de la empresa y las herramientas internas de cada equipo.',
    grid: [
      ['Paneles por rol', 'Administración y vendedores tienen cada uno su tablero, con acceso según el perfil.'],
      ['Gestión comercial', 'Ventas, solicitudes y tickets, cada uno con su detalle y su seguimiento.'],
      ['Notificaciones', 'Avisos internos que cada persona configura desde su cuenta.'],
      ['Estadísticas', 'Una vista con los números de la operación.'],
      ['Procesos automáticos', 'Tareas programadas que mantienen los datos al día sin carga manual.'],
      ['Sitio institucional', 'Servicios, equipo, blog y contacto conectados con el mismo sistema.'],
    ],
  },
];

export const DETALLE_ZURGO: DetailSection[] = [
  {
    title: 'Un viaje, tres pantallas',
    lead: 'Demo interactiva con datos simulados: pasajero, despacho y chofer se ven lado a lado, y cada acción aparece al instante en las otras pantallas.',
    flow: [
      ['Pide', 'El pasajero marca origen y destino, ve el valor exacto y confirma.'],
      ['Se asigna', 'El panel sugiere el chofer más cercano. También puede asignar solo y probar con el siguiente si no responde.'],
      ['Viaja', 'El chofer acepta, y el pasajero ve auto, patente y recorrido en el mapa.'],
      ['Cierra', 'Al terminar, el pasajero califica y puede dejar propina.'],
    ],
  },
  {
    title: 'La gestión detrás de cada viaje',
    lead: 'La demo también recorre lo que necesita una remisería para operar todos los días.',
    grid: [
      ['Administración', 'Tarifas con simulador, pagos y caja, cuentas corrientes, liquidaciones, reportes y auditoría.'],
      ['Módulos a medida', 'Cada función adicional se prende o se apaga en vivo, incluido el asistente de WhatsApp con IA.'],
      ['Casos difíciles', 'Direcciones ambiguas, falta de altura, destinos fuera de zona y pedidos duplicados.'],
      ['Clientes frecuentes', 'Recuerda los datos de quien vuelve y reconoce los teléfonos autorizados de cuenta corriente.'],
    ],
  },
];

export const DETALLE_INSTITUTO: DetailSection[] = [
  {
    title: 'Hecho para la rutina del consultorio',
    lead: 'Secretaría y profesionales trabajan sobre la misma información, cada uno con los permisos que le corresponden.',
    grid: [
      ['Agenda sin solapamientos', 'La base de datos rechaza los choques de profesional o consultorio, incluso con cargas simultáneas. Un sobreturno exige marcar la excepción y dejar el motivo.'],
      ['Historia clínica', 'Fichas, consultas y antecedentes estructurados, con el registro de cada consulta reservado al rol profesional.'],
      ['Estudios privados', 'Los PDF de ecografías y estudios se guardan en forma privada.'],
      ['Auditoría', 'Quedan registrados los accesos a las fichas y los cambios.'],
    ],
  },
  {
    title: 'Un cambio de sistema sin traumas',
    lead: 'Cambiar de sistema después de años de uso es el verdadero desafío, así que la transición se pensó desde el principio.',
    grid: [
      ['Modo clásico', 'Quienes vienen del sistema anterior encuentran la misma disposición de pantallas, con letra ajustable y los mismos datos y permisos.'],
      ['Migración ensayada', 'Las copias del sistema anterior se leen sin modificarlas y se cargan en una base aislada, en modo de solo lectura, para validarlas antes del paso definitivo.'],
    ],
    notes: ['Las imágenes y la demo de este caso usan datos ficticios.'],
  },
];

export const DETALLE_LAKSHMI: DetailSection[] = [
  {
    title: 'Una marca, cuatro mundos',
    lead: 'La misma identidad contada de cuatro maneras. Cada una se puede abrir y recorrer.',
    films: [
      { file: 'lakshmi-ticket', title: 'El ticket', text: 'Entra girando y queda en la mano, listo para moverlo.', href: 'https://lakshmi.sodium.ghisoni.com.ar/ticket' },
      { file: 'lakshmi-agua', title: 'El agua', text: 'Letras doradas sobre un fondo de agua en movimiento.', href: 'https://lakshmi.sodium.ghisoni.com.ar/agua' },
      { file: 'lakshmi-estrellas', title: 'Las estrellas', text: 'Un recorrido de partículas que termina formando a la diosa.', href: 'https://lakshmi.sodium.ghisoni.com.ar/estrellas' },
      { file: 'lakshmi-minimal', title: 'El sitio', text: 'La versión en producción: blanco, silencio y tipografía.', href: 'https://lakshmi.sodium.ghisoni.com.ar/' },
    ],
  },
  {
    title: 'Un regalo que se abre',
    lead: 'El turno deja de ser un mail de confirmación y se convierte en un objeto para tocar.',
    flow: [
      ['Llega', 'El golden ticket se entrega con una animación de entrada.'],
      ['Se explora', 'Se gira con el dedo o el mouse, y se ve el frente y el dorso.'],
      ['Se rasga', 'Se corta por la línea perforada para confirmar el turno.'],
      ['Queda el talón', 'Del otro lado queda el talón con su QR.'],
    ],
  },
  {
    title: 'La voz de la marca, de punta a punta',
    lead: 'Detrás del ticket hay un ecosistema completo, con un lenguaje propio cuidado en cada pantalla.',
    grid: [
      ['Lakshmi conversa', 'Un agente con el tono de la marca: voseo, frases cortas y sin inventar técnicas, aceites ni efectos.'],
      ['Un relato que se escribe', 'Las frases aparecen letra por letra y acompañan el scroll, respetando a quien prefiere menos movimiento.'],
      ['Panel de gestión', 'Agenda con turnos que se mueven entre horarios, salas y masajistas, siempre con una alternativa táctil.'],
      ['Vouchers de regalo', 'Regalar una experiencia también tiene su propio recorrido.'],
    ],
    notes: ['En esta demo la conversación con Lakshmi es real; el pago y la reserva desde el chat están simulados.'],
  },
];

export const DETALLE_ETERNA: DetailSection[] = [
  {
    title: 'Del primer mensaje a la seña',
    lead: 'La consulta por depilación láser o estética se convierte en un turno reservado, sin esperar a que alguien responda.',
    flow: [
      ['Conversa', 'El chat con IA responde consultas, y conoce precios por zona y promociones.'],
      ['Reserva', 'Ofrece disponibilidad y arma la reserva, cada una con su propia página.'],
      ['Cobra la seña', 'Por Mercado Pago o por transferencia con comprobante.'],
      ['Verifica', 'La IA revisa el comprobante de la transferencia para ayudar a confirmar el pago.'],
    ],
  },
  {
    title: 'El equipo sigue al mando',
    lead: 'Todo lo que hace el chat se puede ver y ajustar desde un panel interno.',
    grid: [
      ['Panel interno', 'Reservas, pacientes, calendario de disponibilidad y comprobantes en un solo lugar.'],
      ['Precios y promociones', 'Lista de precios por zona y promociones editables.'],
      ['Diálogo editable', 'El prompt del chat se cambia desde el panel, sin tocar código.'],
      ['Sitio de la marca', 'Una web pensada para mostrar los tratamientos y llevar a la consulta.'],
    ],
  },
];

export const DETALLE_TALLER: DetailSection[] = [
  {
    title: 'De la medida al corte',
    lead: 'Se carga la medida una sola vez y el resto sale solo, sin planillas ni cuentas a mano.',
    flow: [
      ['Se mide', 'Se elige el mueble o la abertura y se cargan las medidas. El dibujo se actualiza solo.'],
      ['Se despieza', 'El sistema calcula cada pieza, con los descuentos de la línea o del material.'],
      ['Se optimiza', 'Placas, barras y vidrios se acomodan para gastar menos, y los sobrantes vuelven al stock.'],
      ['Se fabrica', 'El taller recibe su hoja con dibujos y plan de corte, sin ver costos ni márgenes.'],
    ],
  },
  {
    title: 'Un mismo motor, dos oficios',
    lead: 'El cálculo está separado de las pantallas, así que cada rubro usa sus propias reglas sobre la misma base.',
    grid: [
      ['Muebles', 'Módulos editables, veta, espesor de sierra y planos de corte por placa.'],
      ['Aluminio y vidrio', 'Tipologías de aberturas, corte de barras y uso de sobrantes de vidrio.'],
      ['Presupuesto', 'Materiales, mano de obra y margen, listo para mandar en PDF.'],
      ['Cada uno ve lo suyo', 'Los permisos los controla el servidor: el taller no recibe precios ni datos de clientes.'],
    ],
    notes: ['Las imágenes muestran una demo con obras, clientes y precios de ejemplo.'],
  },
];

export const DETALLE_TURNOS: DetailSection[] = [
  {
    title: 'Menos fila, menos teléfono',
    lead: 'Pensado para que lo use cualquiera, también quien no se lleva bien con la tecnología.',
    flow: [
      ['Entra al link', 'El paciente elige especialidad, profesional, día y horario.'],
      ['Pide su receta', 'O carga la medicación que necesita, con su obra social y número de afiliado.'],
      ['El médico resuelve', 'Cada pedido le llega a su bandeja, separado por obra social.'],
      ['Se avisa', 'Secretaría manda el aviso de "lista para retirar" con el mensaje de WhatsApp ya armado.'],
    ],
  },
  {
    title: 'El centro, ordenado',
    lead: 'Secretaría y profesionales trabajan sobre la misma información.',
    grid: [
      ['Agenda del centro', 'Todos los profesionales juntos, o la vista propia de cada médico.'],
      ['Recordatorios', 'Los turnos del día siguiente, con el mensaje listo para enviar.'],
      ['Links con QR', 'Para el mostrador, la puerta o las redes del centro.'],
      ['Copagos', 'Valores por obra social siempre a mano.'],
    ],
    notes: ['Las imágenes muestran una demo con pacientes y profesionales ficticios.'],
  },
];

export const DETALLE_PEPPER: DetailSection[] = [
  {
    title: 'Lo hicimos para nosotros',
    lead: 'Pepper nació para ordenar nuestra propia operación, y se adapta a la de otras empresas de servicios.',
    grid: [
      ['Ventas', 'Pipeline por etapas, con próximo paso, historial y acuerdos de cada proyecto.'],
      ['Cobros', 'Cuotas, mantenimientos recurrentes y vencimientos, en pesos y en dólares.'],
      ['Bóveda', 'Links, repositorios y variables de entorno cifradas por proyecto.'],
      ['Portal de clientes', 'Cada cliente entra a ver lo suyo, con permisos por rol.'],
    ],
  },
  {
    title: 'Los agentes también lo usan',
    lead: 'Un servidor MCP deja que la IA consulte y cargue información, siempre con límites claros.',
    grid: [
      ['Trabaja con contexto', 'Un agente puede buscar un cliente, leer el historial y dejar anotado lo que se habló.'],
      ['Queda firmado', 'Todo lo que escribe la IA figura con su nombre en el historial.'],
      ['Los secretos no se leen', 'Las variables de entorno se pueden cargar desde un agente, pero no consultar.'],
    ],
    notes: ['La captura muestra una versión adaptada para un equipo de ventas, con datos de prueba.'],
  },
];
