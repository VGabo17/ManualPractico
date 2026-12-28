/**
 * Métodos de pago configurables para el checkout demo.
 * Todos los datos bancarios / identificadores son ficticios de demostración.
 */

export const PAYMENT_METHODS = [
  {
    id: 'pago-movil-bcv',
    name: 'Pago Móvil (BCV)',
    currency: 'VES',
    badge: 'Venezuela',
    description: 'Transferencia inmediata en bolívares a tasa oficial BCV.',
    instructions: [
      { label: 'Banco', value: 'Banesco / Mercantil (Demo)' },
      { label: 'Teléfono', value: '0412-000-0000' },
      { label: 'Cédula / RIF', value: 'J-00000000-0' },
    ],
  },
  {
    id: 'binance-usdt',
    name: 'Binance Pay / USDT',
    currency: 'USDT',
    badge: 'Sin comisión',
    description: 'Pago directo mediante Binance Pay ID o red TRC20/BEP20.',
    instructions: [
      { label: 'Binance Pay ID', value: '123456789 (Demo)' },
      { label: 'Alias', value: 'ManualPracticoDemo' },
      { label: 'Moneda', value: 'USDT (1:1 con USD)' },
    ],
  },
  {
    id: 'wally',
    name: 'Wally',
    currency: 'USD',
    badge: 'Rápido',
    description: 'Transferencia entre billeteras Wally en dólares.',
    instructions: [
      { label: 'Usuario / Correo', value: 'pagos-demo@manualpractico.com' },
      { label: 'Nota', value: 'Indica tu nombre en el concepto' },
    ],
  },
  {
    id: 'paypal',
    name: 'PayPal',
    currency: 'USD',
    badge: 'Internacional',
    description: 'Envío de saldo PayPal. Recuerda cubrir la comisión aplicable.',
    instructions: [
      { label: 'Correo PayPal', value: 'paypal-demo@manualpractico.com' },
      { label: 'Tip', value: 'Usa nuestra Calculadora PayPal en /herramientas' },
    ],
  },
  {
    id: 'zelle',
    name: 'Zelle',
    currency: 'USD',
    badge: 'USD',
    description: 'Transferencia directa Zelle desde bancos de EE. UU.',
    instructions: [
      { label: 'Correo Zelle', value: 'zelle-demo@manualpractico.com' },
      { label: 'Titular', value: 'ManualPractico Demo LLC' },
    ],
  },
  {
    id: 'bre-b',
    name: 'Bre-B (Colombia)',
    currency: 'COP',
    badge: 'Colombia',
    description: 'Pago inmediato en pesos colombianos vía llave Bre-B.',
    instructions: [
      { label: 'Llave Bre-B', value: '@manualpractico.demo' },
      { label: 'Moneda', value: 'COP (tasa referencial)' },
    ],
  },
  {
    id: 'pix',
    name: 'PIX bajo demanda',
    currency: 'BRL',
    badge: 'Brasil',
    description: 'Generamos tu código o enlace PIX personalizado al confirmar.',
    alert:
      'Alerta visual: el enlace PIX generado tiene una validez máxima de 24 horas. Si expira antes del pago, solicita uno nuevo en Soporte.',
    instructions: [
      { label: 'Modalidad', value: 'Enlace PIX único por pedido' },
      { label: 'Vigencia', value: 'Máximo 24 horas tras emisión' },
    ],
  },
];

export const getPaymentMethodById = (id) =>
  PAYMENT_METHODS.find((m) => m.id === id) || PAYMENT_METHODS[0];
