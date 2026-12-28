import React, { useState } from 'react';
import { Calculator, Copy, Check, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RateBadge from '../ui/RateBadge';

const FIELDS = [
  { code: 'USD', label: 'Dólares (USD)', flag: '🇺🇸', step: '0.01', decimals: 2 },
  { code: 'VES', label: 'Bolívares BCV (VES)', flag: '🇻🇪', step: '0.01', decimals: 2 },
  { code: 'COP', label: 'Pesos Colombianos (COP)', flag: '🇨🇴', step: '100', decimals: 0 },
  { code: 'USDT', label: 'USDT (Binance Pay)', flag: '🪙', step: '0.01', decimals: 2 },
  { code: 'BRL', label: 'Reales PIX (BRL)', flag: '🇧🇷', step: '0.01', decimals: 2 },
];

export default function CurrencyCalculator() {
  const { exchange, showToast } = useApp();
  const [baseUsd, setBaseUsd] = useState(10);
  const [activeField, setActiveField] = useState('USD');
  const [rawInput, setRawInput] = useState('10');
  const [copiedCode, setCopiedCode] = useState(null);

  // PayPal calculator state
  const [paypalMode, setPaypalMode] = useState('receive'); // 'receive' | 'send'
  const [paypalAmount, setPaypalAmount] = useState('25');
  const [feePercent, setFeePercent] = useState('5.4');
  const [feeFixed, setFeeFixed] = useState('0.30');

  const handleCurrencyChange = (code, value) => {
    setActiveField(code);
    setRawInput(value);
    const num = parseFloat(value);
    if (!Number.isFinite(num) || num < 0) {
      setBaseUsd(0);
      return;
    }
    const rate = exchange.rates[code] || 1;
    setBaseUsd(num / rate);
  };

  const getDisplayValue = (code, decimals) => {
    if (code === activeField) return rawInput;
    const rate = exchange.rates[code] || 1;
    const val = baseUsd * rate;
    return decimals === 0 ? String(Math.round(val)) : val.toFixed(decimals);
  };

  const copyValue = (code, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedCode(code);
    showToast(`${code} copiado: ${value}`);
    setTimeout(() => setCopiedCode(null), 1600);
  };

  // PayPal calculations
  const pAmount = Math.max(0, parseFloat(paypalAmount) || 0);
  const pPct = Math.max(0, Math.min(30, parseFloat(feePercent) || 0)) / 100;
  const pFix = Math.max(0, parseFloat(feeFixed) || 0);

  const grossToSend = pAmount > 0 ? (pAmount + pFix) / (1 - pPct) : 0;
  const feeForReceive = Math.max(0, grossToSend - pAmount);

  const feeForSend = pAmount > 0 ? pAmount * pPct + pFix : 0;
  const netReceived = Math.max(0, pAmount - feeForSend);

  return (
    <div className="space-y-6">
      {/* Calculadora Multimoneda */}
      <section className="mp-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                Calculadora Multimoneda en tiempo real
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Edita cualquier campo para convertir al instante entre USD, Bs. BCV, COP, USDT y BRL.
              </p>
            </div>
          </div>
          <RateBadge showRefresh />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FIELDS.map((field) => {
            const val = getDisplayValue(field.code, field.decimals);
            const isActive = activeField === field.code;
            return (
              <div
                key={field.code}
                className={`rounded-2xl border p-4 transition-colors ${
                  isActive
                    ? 'border-cyan-500/60 bg-cyan-500/5'
                    : 'border-[var(--border-color)] bg-[var(--bg-elevated)]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`calc-${field.code}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    <span>{field.flag}</span>
                    <span>{field.label}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => copyValue(field.code, val)}
                    aria-label={`Copiar valor en ${field.code}`}
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-cyan-400 transition-colors"
                  >
                    {copiedCode === field.code ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <input
                  id={`calc-${field.code}`}
                  type="number"
                  min="0"
                  step={field.step}
                  value={val}
                  onChange={(e) => handleCurrencyChange(field.code, e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-display text-xl font-extrabold text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />

                {field.code !== 'USD' && field.code !== 'USDT' && (
                  <div className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                    Tasa: 1 USD ={' '}
                    {(exchange.rates[field.code] || 1).toLocaleString('es-VE', {
                      maximumFractionDigits: 2,
                    })}{' '}
                    {field.code}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Botones rápidos */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--text-muted)]">Montos rápidos:</span>
          {[5, 10, 20, 50, 100].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleCurrencyChange('USD', String(preset))}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-semibold text-[var(--text-primary)] hover:border-cyan-500/50 transition-colors"
            >
              ${preset}
            </button>
          ))}
        </div>
      </section>

      {/* Calculadora de Comisiones PayPal */}
      <section className="mp-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <ArrowLeftRight className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                Calculadora exacta de comisiones PayPal
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Calcula el monto bruto o neto con comisión configurable (por defecto 5.4% + $0.30).
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setPaypalMode('receive')}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                paypalMode === 'receive'
                  ? 'bg-blue-600 text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Para recibir X
            </button>
            <button
              type="button"
              onClick={() => setPaypalMode('send')}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                paypalMode === 'send'
                  ? 'bg-blue-600 text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Si envío X
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label
                htmlFor="paypal-amount"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                {paypalMode === 'receive'
                  ? '¿Cuánto quieres recibir exacto? (USD)'
                  : '¿Cuánto vas a enviar? (USD)'}
              </label>
              <input
                id="paypal-amount"
                type="number"
                min="0"
                step="0.01"
                value={paypalAmount}
                onChange={(e) => setPaypalAmount(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-display text-xl font-extrabold text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="paypal-pct"
                  className="block text-[11px] font-medium text-[var(--text-muted)]"
                >
                  Comisión (%)
                </label>
                <input
                  id="paypal-pct"
                  type="number"
                  min="0"
                  max="30"
                  step="0.1"
                  value={feePercent}
                  onChange={(e) => setFeePercent(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="paypal-fix"
                  className="block text-[11px] font-medium text-[var(--text-muted)]"
                >
                  Cargo fijo (USD)
                </label>
                <input
                  id="paypal-fix"
                  type="number"
                  min="0"
                  step="0.01"
                  value={feeFixed}
                  onChange={(e) => setFeeFixed(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
              <div>
                <div className="text-xs font-medium text-emerald-300">
                  {paypalMode === 'receive'
                    ? 'Debes enviar (bruto)'
                    : 'El destinatario recibe (neto)'}
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-emerald-400">
                  ${(paypalMode === 'receive' ? grossToSend : netReceived).toFixed(2)} USD
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  copyValue(
                    'PayPal',
                    (paypalMode === 'receive' ? grossToSend : netReceived).toFixed(2)
                  )
                }
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-500/30 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/15 transition-colors"
              >
                {copiedCode === 'PayPal' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                Copiar monto
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/70 p-5">
              <div>
                <div className="text-xs font-medium text-[var(--text-muted)]">
                  Comisión estimada PayPal
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)]">
                  ${(paypalMode === 'receive' ? feeForReceive : feeForSend).toFixed(2)} USD
                </div>
              </div>
              <p className="mt-4 text-[11px] text-[var(--text-muted)]">
                Equivalente aprox. BCV: Bs.{' '}
                {(
                  (paypalMode === 'receive' ? grossToSend : netReceived) *
                  exchange.bcvRate
                ).toLocaleString('es-VE', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
