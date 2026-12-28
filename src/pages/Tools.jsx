import React, { useState } from 'react';
import { Calculator, Sparkles, Wrench } from 'lucide-react';
import CurrencyCalculator from '../components/tools/CurrencyCalculator';
import HookGenerator from '../components/tools/HookGenerator';

export default function Tools() {
  const [tab, setTab] = useState('calculators');

  return (
    <div className="mp-container py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-400">
          <Wrench className="h-3.5 w-3.5" />
          Suite gratuita · Sin registro
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Herramientas diarias para Latinoamérica
        </h1>
        <p className="mt-2.5 text-sm text-[var(--text-secondary)] sm:text-base">
          Convierte monedas al instante con la tasa oficial BCV, calcula comisiones exactas de
          PayPal y genera ganchos virales listos para grabar.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-7 inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1.5">
        <button
          type="button"
          onClick={() => setTab('calculators')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
            tab === 'calculators'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Calculator className="h-4 w-4" />
          Calculadoras BCV y PayPal
        </button>
        <button
          type="button"
          onClick={() => setTab('hooks')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
            tab === 'hooks'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Generador de Ganchos Virales
        </button>
      </div>

      <div className="mt-6">
        {tab === 'calculators' ? <CurrencyCalculator /> : <HookGenerator />}
      </div>
    </div>
  );
}
