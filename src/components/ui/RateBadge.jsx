import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RateBadge({ showRefresh = false, compact = false }) {
  const { exchange } = useApp();
  const { bcvRate, isLiveBcv, isLoading, refreshRates } = exchange;

  const formattedRate = bcvRate.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border text-[11px] font-medium transition-colors ${
        compact ? 'px-2 py-0.5' : 'px-2.5 py-1'
      } ${
        isLiveBcv
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
          : 'border-amber-500/30 bg-amber-500/10 text-amber-400'
      }`}
      title={
        isLiveBcv
          ? 'Tasa oficial BCV obtenida en tiempo real'
          : 'Usando tasa referencial de respaldo (API no disponible)'
      }
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isLiveBcv ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
        }`}
      />
      <span>
        {isLoading
          ? 'Actualizando BCV...'
          : isLiveBcv
          ? `Tasa BCV en vivo: Bs. ${formattedRate}`
          : `Tasa referencial: Bs. ${formattedRate}`}
      </span>
      {showRefresh && (
        <button
          type="button"
          onClick={refreshRates}
          aria-label="Actualizar tasa BCV"
          className="ml-0.5 opacity-80 hover:opacity-100 transition-opacity"
        >
          <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      )}
    </div>
  );
}
