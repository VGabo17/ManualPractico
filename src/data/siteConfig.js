export const SITE_CONFIG = {
  brand: 'ManualPráctico',
  domain: 'manualpractico.com',
  email: 'soporte@manualpractico.com',
  officialHandle: '@manualpractico.oficial',
  whatsappNumber: '584120000000', // Número de demostración editable
  whatsappPrefill:
    'Hola, vengo de la web demo de ManualPráctico y quiero consultar sobre un producto digital.',
  supportHours: 'Lunes a Domingo · 24h (Manu IA + equipo humano)',
  responseTime: '2–5 min promedio',
};

export const TRUST_ITEMS = [
  {
    icon: 'ShieldCheck',
    title: 'Entrega digital verificada',
    description: 'Accesos revisados y guiados desde tu Bóveda digital en minutos.',
    accent: 'emerald',
  },
  {
    icon: 'Wallet',
    title: 'Pago local multimoneda',
    description: 'Bs. BCV (Pago Móvil), USDT Binance Pay, Bre-B, Wally, PayPal y PIX.',
    accent: 'cyan',
  },
  {
    icon: 'RefreshCw',
    title: 'Garantía de reposición',
    description: 'Corrección o reposición garantizada en el periodo activo (sin reembolsos en dinero).',
    accent: 'blue',
  },
  {
    icon: 'MessageSquare',
    title: 'Soporte 24h real',
    description: 'Asistente Manu IA inmediato y atención humana para incidencias y activaciones.',
    accent: 'emerald',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Pago en moneda local (Bs. BCV, COP, PIX)',
    mp: 'Sí, sin tarjeta internacional',
    traditional: 'No, exige tarjeta en USD',
    informal: 'Variable y sin comprobante',
  },
  {
    feature: 'Costo mensual accesible en Latam',
    mp: 'Planes flexibles 1M / 6M / 12M',
    traditional: 'Tarifa completa individual',
    informal: 'Barato, pero sin respaldo',
  },
  {
    feature: 'Garantía de reposición / corrección',
    mp: 'Sí, documentada y en Bóveda',
    traditional: 'Cancelación propia del usuario',
    informal: 'Frecuente pérdida de contacto',
  },
  {
    feature: 'Soporte guiado en español',
    mp: '24h (Manu IA + equipo)',
    traditional: 'Tickets lentos o en inglés',
    informal: 'Sin horario ni trazabilidad',
  },
  {
    feature: 'Guías gratuitas y herramientas',
    mp: 'Incluidas sin registro',
    traditional: 'Solo centro de ayuda técnico',
    informal: 'No incluye recursos',
  },
];

export const NAV_LINKS = [
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/guias', label: 'Guías' },
  { to: '/herramientas', label: 'Herramientas' },
  { to: '/boveda', label: 'Bóveda' },
  { to: '/contacto', label: 'Soporte' },
];
