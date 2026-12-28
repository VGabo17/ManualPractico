import React from 'react';
import { CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/siteConfig';

export default function ComparisonTable() {
  return (
    <section className="border-y border-[var(--border-color)] bg-[var(--bg-surface)]/40 py-16 sm:py-20">
      <div className="mp-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Transparencia total
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            ManualPráctico vs. Suscripción tradicional vs. Vendedores informales
          </h2>
          <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
            Compara antes de decidir cómo pagar tus herramientas digitales en Latinoamérica.
          </p>
        </div>

        {/* Tabla scrollable horizontal en móvil */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-elevated)]/70">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Criterio
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  ManualPráctico
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Suscripción tradicional
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Vendedores informales
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-[var(--bg-elevated)]/30">
                  <td className="px-5 py-4 font-medium text-[var(--text-primary)]">
                    {row.feature}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 font-semibold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {row.mp}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-2">
                      <MinusCircle className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                      {row.traditional}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-2">
                      <XCircle className="h-4 w-4 shrink-0 text-rose-400/80" />
                      {row.informal}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
