import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Clock,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { getGuideBySlug, GUIDES } from '../data/guides';
import { getProductBySlug } from '../data/catalog';
import { useApp } from '../context/AppContext';

export default function GuideDetail() {
  const { slug } = useParams();
  const { favoriteGuides, toggleFavoriteGuide, formatPrice } = useApp();

  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <div className="mp-container py-20 text-center">
        <div className="mx-auto max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8">
          <h1 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
            Guía no encontrada
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            La guía que buscas no existe o fue movida.
          </p>
          <Link to="/guias" className="mp-btn-primary mt-5">
            Volver a Guías
          </Link>
        </div>
      </div>
    );
  }

  const isFav = favoriteGuides.includes(guide.slug);
  const recommended = getProductBySlug(guide.recommendedSlug);
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);

  return (
    <article className="mp-container py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        {/* Top bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/guias"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al centro de guías
          </Link>

          <button
            type="button"
            onClick={() => toggleFavoriteGuide(guide.slug)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isFav
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-cyan-500/50'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isFav ? 'currentColor' : 'none'} />
            {isFav ? 'Guardada en Favoritas' : 'Guardar en Favoritas'}
          </button>
        </div>

        {/* Cabecera */}
        <header className="mp-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-lg bg-blue-600/15 px-2.5 py-1 font-semibold text-blue-400">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime} · {guide.date}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {guide.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {guide.excerpt}
          </p>
        </header>

        {/* Paso a paso */}
        <section className="mt-8 space-y-4">
          <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
            Paso a paso recomendado
          </h2>

          <ol className="space-y-3.5">
            {guide.steps.map((step, index) => (
              <li
                key={step.title}
                className="mp-card flex items-start gap-4 p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 font-display text-sm font-extrabold text-cyan-400">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Tabla de precios / límites */}
        {guide.table && (
          <section className="mt-8">
            <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
              {guide.table.title}
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
              <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-color)] bg-[var(--bg-elevated)]/70">
                    {guide.table.headers.map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {guide.table.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${
                            cIdx === 0
                              ? 'font-semibold text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Producto recomendado */}
        {recommended && (
          <section className="mt-10 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-surface)] to-blue-600/10 p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="mp-badge-verified">
                  <ShieldCheck className="h-3 w-3" />
                  Producto recomendado para esta guía
                </span>
                <h2 className="mt-2.5 font-display text-xl font-extrabold text-[var(--text-primary)]">
                  {recommended.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] max-w-md">
                  {recommended.tagline}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    Desde {formatPrice(recommended.variants[0].priceUsd)} ({recommended.variants[0].label})
                  </span>
                </div>
              </div>

              <Link
                to={`/producto/${recommended.slug}`}
                className="mp-btn-primary shrink-0"
              >
                Ver producto
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        )}

        {/* Otras guías */}
        <section className="mt-10 border-t border-[var(--border-color)] pt-8">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            Otras guías útiles
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                to={`/guias/${g.slug}`}
                className="mp-card mp-card-hover p-4"
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                  {g.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {g.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
