/**
 * Tasas referenciales de respaldo configurables.
 * La tasa oficial VES (BCV) se actualiza en tiempo real desde useExchangeRates()
 * consultando https://ve.dolarapi.com/v1/dolares/oficial con timeout de 4s.
 */

export const FALLBACK_RATES = {
  VES: 64.5,   // Bs. por 1 USD (respaldo BCV referencial)
  COP: 4250,   // COP por 1 USD (referencial Colombia)
  BRL: 5.75,   // BRL por 1 USD (referencial Brasil)
  USDT: 1.0,   // 1 USDT ≈ 1 USD
  USD: 1.0,
};

export const CURRENCIES = [
  {
    code: 'USD',
    country: 'Global / Latam',
    label: 'USD',
    methodHint: 'PayPal / Wally / Zelle',
    flag: '🌎',
    symbol: '$',
    decimals: 2,
  },
  {
    code: 'VES',
    country: 'Venezuela',
    label: 'Bs. BCV',
    methodHint: 'Pago Móvil (BCV)',
    flag: '🇻🇪',
    symbol: 'Bs.',
    decimals: 2,
  },
  {
    code: 'COP',
    country: 'Colombia',
    label: 'COP Bre-B',
    methodHint: 'Bre-B / Transferencia',
    flag: '🇨🇴',
    symbol: 'COP',
    decimals: 0,
  },
  {
    code: 'USDT',
    country: 'Cripto',
    label: 'USDT',
    methodHint: 'Binance Pay',
    flag: '🪙',
    symbol: 'USDT',
    decimals: 2,
  },
  {
    code: 'BRL',
    country: 'Brasil',
    label: 'BRL PIX',
    methodHint: 'PIX bajo demanda',
    flag: '🇧🇷',
    symbol: 'R$',
    decimals: 2,
  },
];

export const BCV_API_URL = 'https://ve.dolarapi.com/v1/dolares/oficial';
export const BCV_TIMEOUT_MS = 4000;
