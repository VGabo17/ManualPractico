import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Sparkles, ArrowRight, Copy, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RateBadge from '../ui/RateBadge';

const SAMPLE_HOOKS = [
  'Si sigues pagando suscripciones en dólares con comisiones ocultas, guarda este checklist antes de renovar.',
  '3 errores que te hacen perder tiempo al crear contenido con IA (y cómo resolverlos hoy en menos de 10 minutos).',
  'Así organizo mis herramientas de diseño y productividad gastando una fracción del precio habitual.',
];

export default function ToolsPreview() {
  const { exchange, showToast } = useApp();
  const [usdAmount, setUsdAmount] = useState('10');
  const [hookIdx, setHookIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const numericUsd = Math.max(0, Number(usdAmount) || 0);
  const bcvTotal = numericUsd * exchange.bcvRate;
  const paypalGrossToReceive = numericUsd > 0 ? (numericUsd + 0.3) / (1 - 0.054) : 0;

  const handleCopyHook = () => {
    navigator.clipboard?.writeText(SAMPLE_HOOKS[hookIdx]);
    setCopied(true);
    showToast('Gancho copiado al portapapeles');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="mp-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Herramientas gratuitas
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Utilidades diarias sin registro
            </h2>
          </div>
          <Link
            to="/herramientas"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Abrir suite completa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* Preview Calculadora BCV / PayPal */}
          <div className="mp-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    Calculadora BCV / PayPal
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">Convierte en segundos</p>
                </div>
              </div>
              <RateBadge compact />
            </div>

            <div className="mt-5">
              <label
                htmlFor="preview-usd-input"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Monto base en USD
              </label>
              <input
                id="preview-usd-input"
                type="number"
                min="0"
                step="0.5"
                value={usdAmount}
                onChange={(e) => setUsdAmount(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-display text-lg font-bold text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="text-[11px] text-[var(--text-muted)]">Equivalente BCV (VES)</div>
                <div className="mt-1 font-display text-lg font-extrabold text-emerald-400">
                  Bs. {bcvTotal.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="text-[11px] text-[var(--text-muted)]">Enviar por PayPal (aprox.)</div>
                <div className="mt-1 font-display text-lg font-extrabold text-cyan-400">
                  ${paypalGrossToReceive.toFixed(2)} USD
                </div>
              </div>
            </div>

            <Link
              to="/herramientas"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-cyan-400"
            >
              Ver calculadora multimoneda completa
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Preview Generador de Ganchos */}
          <div className="mp-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    Generador de Ganchos Virales
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Plantillas listas para Reels, TikTok y Shorts
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/80 p-4">
                <p className="text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                  “{SAMPLE_HOOKS[hookIdx]}”
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHookIdx((i) => (i + 1) % SAMPLE_HOOKS.length)}
                  className="rounded-xl border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-cyan-500/50 transition-colors"
                >
                  Otro gancho
                </button>
                <button
                  type="button"
                  onClick={handleCopyHook}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/15 px-3.5 py-2 text-xs font-semibold text-blue-400 hover:bg-blue-600/25 transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>

              <Link
                to="/herramientas"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Abrir generador
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
