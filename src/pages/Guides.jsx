import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Bookmark, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { GUIDES, GUIDE_CATEGORIES } from '../data/guides';
import { useApp } from '../context/AppContext';

export default function Guides() {
  const { favoriteGuides, toggleFavoriteGuide } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GUIDES.filter((guide) => {
      if (activeCategory === 'Favoritas') {
        if (!favoriteGuides.includes(guide.slug)) return false;
      } else if (activeCategory !== 'Todas' && guide.category !== activeCategory) {
        return false;
      }

      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.excerpt.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory, favoriteGuides]);

  return (
    <div className="mp-container py-10 sm:py-14">
      {/* Encabezado */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
          <BookOpen className="h-3.5 w-3.5" />
          Centro de aprendizaje gratuito · {GUIDES.length} guías
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Guías prácticas paso a paso en español
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Aprende a pagar herramientas digitales sin tarjeta internacional, optimizar tu
          flujo de trabajo con IA y evitar errores frecuentes. Guarda tus favoritas en este navegador.
        </p>
      </div>

      {/* Buscador */}
      <div className="mt-7 relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por tema (ej. BCV, Canva, Binance, Gmail...)"
          aria-label="Buscar guías gratuitas"
          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Limpiar búsqueda"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Chips de categorías */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        {GUIDE_CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          const isFavTab = cat === 'Favoritas';
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'border-blue-500/60 bg-blue-600 text-white shadow-sm'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-cyan-500/40 hover:text-[var(--text-primary)]'
              }`}
            >
              {isFavTab && <Bookmark className="h-3.5 w-3.5" />}
              <span>{cat}</span>
              {isFavTab && favoriteGuides.length > 0 && (
                <span className="ml-0.5 rounded-full bg-emerald-400/20 px-1.5 py-0.2 text-[10px] text-emerald-300">
                  {favoriteGuides.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Listado */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((guide) => {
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
                  Leer guía
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Estado vacío */}
      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="font-display text-base font-bold text-[var(--text-primary)]">
            {activeCategory === 'Favoritas'
              ? 'Aún no has guardado guías favoritas'
              : 'No encontramos guías para esa búsqueda'}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            {activeCategory === 'Favoritas'
              ? 'Pulsa el ícono de marcador en cualquier guía para tenerla a mano.'
              : 'Intenta con otra palabra clave o vuelve a la categoría Todas.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('Todas');
              setSearch('');
            }}
            className="mp-btn-secondary mt-5"
          >
            Ver todas las guías
          </button>
        </div>
      )}
    </div>
  );
}
