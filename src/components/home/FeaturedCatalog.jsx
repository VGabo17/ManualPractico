import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATALOG, CATEGORIES } from '../../data/catalog';
import ProductCard from '../ui/ProductCard';
import SkeletonCard from '../ui/SkeletonCard';

export default function FeaturedCatalog() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [isSwitching, setIsSwitching] = useState(false);

  const handleCategoryChange = (cat) => {
    if (cat === activeCategory) return;
    setIsSwitching(true);
    setActiveCategory(cat);
    // Micro-skeleton suave al cambiar filtro
    setTimeout(() => setIsSwitching(false), 180);
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todas') {
      return CATALOG.filter((item) => item.featured).slice(0, 6);
    }
    return CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-16 sm:py-20" id="catalogo-destacado">
      <div className="mp-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Catálogo destacado
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Elige tu herramienta y la duración ideal
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Cambia entre 1, 6 o 12 meses dentro de cada tarjeta. Los precios se
              recalculan automáticamente según tu moneda seleccionada.
            </p>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Ver todo el catálogo ({CATALOG.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filtros por categoría */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
          {CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-blue-500/60 bg-blue-600 text-white shadow-sm'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-cyan-500/40 hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid de productos */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isSwitching
            ? Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
            : filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        {!isSwitching && filteredProducts.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-strong)] p-10 text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              No hay productos destacados en esta categoría.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('Todas')}
              className="mt-3 text-xs font-semibold text-cyan-400 hover:underline"
            >
              Volver a mostrar todos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
