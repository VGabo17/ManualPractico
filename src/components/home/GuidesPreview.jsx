import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Bookmark } from 'lucide-react';
import { GUIDES } from '../../data/guides';
import { useApp } from '../../context/AppContext';

export default function GuidesPreview() {
  const { favoriteGuides, toggleFavoriteGuide } = useApp();
  const recentGuides = GUIDES.slice(0, 3);

  return (
    <section className="border-t border-[var(--border-color)] py-16 sm:py-20">
      <div className="mp-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Guías gratuitas recientes
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Aprende paso a paso antes de comprar
            </h2>
          </div>
          <Link
            to="/guias"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Ver todas las guías
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {recentGuides.map((guide) => {
            const isFav = favoriteGuides.includes(guide.slug);
            return (
              <article key={guide.slug} className="mp-card mp-card-hover flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-blue-600/15 px-2.5 py-1 text-[11px] font-semibold text-blue-400">
                    {guide.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFavoriteGuide(guide.slug)}
                    aria-label={isFav ? 'Quitar de favoritas' : 'Guardar en favoritas'}
                    className={`rounded-lg p-1.5 transition-colors ${
                      isFav
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <Link
                  to={`/guias/${guide.slug}`}
                  className="mt-4 font-display text-base font-bold leading-snug text-[var(--text-primary)] hover:text-cyan-400 transition-colors"
                >
                  {guide.title}
                </Link>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {guide.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-color)] pt-3.5 text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {guide.readTime} · {guide.date}
                  </span>
                  <Link
                    to={`/guias/${guide.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-cyan-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Leer
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
