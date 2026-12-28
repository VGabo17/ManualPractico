import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { CURRENCIES } from '../../data/rates';
import { useApp } from '../../context/AppContext';

export default function CurrencySelector({ compact = false }) {
  const { currency, setCurrency, currentCurrencyMeta, exchange } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Seleccionar país y moneda"
        className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-cyan-500/50 ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs font-medium'
        }`}
      >
        <span className="text-sm leading-none">{currentCurrencyMeta.flag}</span>
        <span>{currentCurrencyMeta.code}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-[var(--text-muted)] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-2xl animate-fade-in-up"
          role="menu"
        >
          <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            País / Moneda
          </div>
          {CURRENCIES.map((item) => {
            const active = item.code === currency;
            const rateValue = exchange.rates[item.code];
            return (
              <button
                key={item.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setCurrency(item.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                  active
                    ? 'bg-blue-600/15 text-blue-400'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{item.flag}</span>
                  <div>
                    <div className="font-semibold leading-tight">
                      {item.label}{' '}
                      <span className="font-normal text-[var(--text-muted)]">
                        · {item.country}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {item.methodHint}
                      {item.code !== 'USD' && item.code !== 'USDT'
                        ? ` · 1 USD ≈ ${rateValue.toLocaleString('es-VE', {
                            maximumFractionDigits: 2,
                          })}`
                        : ''}
                    </div>
                  </div>
                </div>
                {active && <Check className="h-4 w-4 shrink-0 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
