import { useState, useEffect, useCallback } from 'react';
import { BCV_API_URL, BCV_TIMEOUT_MS, FALLBACK_RATES } from '../data/rates';

/**
 * Consulta la tasa oficial BCV en bolívares desde https://ve.dolarapi.com/v1/dolares/oficial
 * con un timeout estricto de 4 segundos y fallback configurable.
 */
export function useExchangeRates() {
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [isLiveBcv, setIsLiveBcv] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(null);

  const fetchBcvRate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), BCV_TIMEOUT_MS);

    try {
      const response = await fetch(BCV_API_URL, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const promedio = Number(data?.promedio);

      if (!Number.isFinite(promedio) || promedio <= 0) {
        throw new Error('Respuesta BCV inválida');
      }

      setRates({
        ...FALLBACK_RATES,
        VES: promedio,
      });
      setIsLiveBcv(true);
      setLastUpdated(data?.fechaActualizacion || new Date().toISOString());
    } catch (err) {
      setRates(FALLBACK_RATES);
      setIsLiveBcv(false);
      setError(err?.name === 'AbortError' ? 'timeout' : err?.message || 'error');
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBcvRate();
  }, [fetchBcvRate]);

  return {
    rates,
    bcvRate: rates.VES,
    isLiveBcv,
    isLoading,
    lastUpdated,
    error,
    refreshRates: fetchBcvRate,
  };
}
