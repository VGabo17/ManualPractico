import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { CATALOG, CATEGORIES } from '../data/catalog';
import { CURRENCIES } from '../data/rates';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ui/ProductCard';
import RateBadge from '../components/ui/RateBadge';
import SkeletonCard from '../components/ui/SkeletonCard';

export default function Catalog({ countryMode = null }) {
  const { currency, setCurrency } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [sortBy, setSortBy] = useState('featured');
  const [isFiltering, setIsFiltering] = useState(false);

  const isVenezuela = countryMode === 've';

  useEffect(() => {
    if (isVenezuela && currency !== 'VES') {
      setCurrency('VES');
    }
  }, [isVenezuela, currency, setCurrency]);

  const triggerFilterFeedback = (fn) => {
    setIsFiltering(true);
    fn();
    setTimeout(() => setIsFiltering(false), 120);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = CATALOG.filter((item) => {
      const matchCat = category === 'Todas' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) => (a.variants[0]?.priceUsd || 0) - (b.variants[0]?.priceUsd || 0)
      );
    } else if (sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) => (b.variants[0]?.priceUsd || 0) - (a.variants[0]?.priceUsd || 0)
      );
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [search, category, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setCategory('Todas');
    setSortBy('featured');
  };

  return (
    <div className="mp-container py-10 sm:py-14">
      {/* Banner superior */}
      <div
        className={`rounded-3xl border p-6 sm:p-8 ${
          isVenezuela
            ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-surface)] to-blue-600/10'
            : 'border-[var(--border-color)] bg-[var(--bg-surface)]'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mp-badge-verified">
                <ShieldCheck className="h-3.5 w-3.5" />
                {isVenezuela ? 'Tienda Venezuela · Pago Móvil BCV' : 'Catálogo digital verificado'}
              </span>
              <RateBadge showRefresh compact />
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {isVenezuela
                ? 'Software, IA y Streaming en bolívares (BCV)'
                : 'Explora todo el catálogo digital'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              {isVenezuela
                ? 'Todos los precios están calculados automáticamente a la tasa oficial BCV. También puedes alternar a USDT Binance Pay o Wally.'
                : 'Filtra por categoría, cambia tu moneda local y selecciona la duración ideal (1, 6 o 12 meses). Precios referenciales editables.'}
            </p>
          </div>

          {!isVenezuela && (
            <Link
              to="/pais/venezuela"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/15 transition-colors lg:self-auto"
            >
              <span>🇻🇪 Ver vista Venezuela (BCV)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Barra de búsqueda, moneda y orden */}
      <div className="mt-6 grid gap-3 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar IA, Canva, CapCut, Prime Video, Figma..."
            aria-label="Buscar productos en el catálogo"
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

        <div className="flex items-center gap-2 lg:col-span-3">
          <label htmlFor="catalog-currency" className="sr-only">
            Moneda / País
          </label>
          <select
            id="catalog-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.label} ({c.country})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 lg:col-span-3">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--text-muted)] hidden sm:block" />
          <label htmlFor="catalog-sort" className="sr-only">
            Ordenar por
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
          >
            <option value="featured">Ordenar: Destacados</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
          </select>
        </div>
      </div>

      {/* Chips de categoría */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => triggerFilterFeedback(() => setCategory(cat))}
              className={`shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'border-blue-500/60 bg-blue-600 text-white shadow-sm'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-cyan-500/40 hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Contador */}
      <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>
          Mostrando <strong className="text-[var(--text-primary)]">{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'producto' : 'productos'}
        </span>
        {(search || category !== 'Todas' || sortBy !== 'featured') && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-cyan-400 hover:underline"
          >
            Restablecer filtros
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {isFiltering
          ? Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)
          : filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>

      {/* Estado vacío */}
      {!isFiltering && filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="font-display text-base font-bold text-[var(--text-primary)]">
            No encontramos resultados para tu búsqueda
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Prueba con otro término (ej. IA, Canva, streaming) o limpia los filtros.
          </p>
          <button type="button" onClick={resetFilters} className="mp-btn-secondary mt-5">
            Ver todos los productos
          </button>
        </div>
      )}
    </div>
  );
}
