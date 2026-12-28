import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Check,
  Clock,
  ShoppingCart,
  Zap,
  AlertTriangle,
  ChevronDown,
  Laptop,
} from 'lucide-react';
import { CATALOG, getProductBySlug } from '../data/catalog';
import { CURRENCIES } from '../data/rates';
import { useApp } from '../context/AppContext';
import RateBadge from '../components/ui/RateBadge';
import ProductCard from '../components/ui/ProductCard';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currency, formatPrice, addToCart, setIsCartOpen } = useApp();

  const product = getProductBySlug(slug);
  const [selectedDuration, setSelectedDuration] = useState(
    product?.variants?.[0]?.duration || '1m'
  );
  const [openFaq, setOpenFaq] = useState(0);

  const related = useMemo(() => {
    if (!product) return [];
    const sameCat = CATALOG.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = CATALOG.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <div className="mp-container py-20 text-center">
        <div className="mx-auto max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8">
          <h1 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
            Producto no encontrado
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Es posible que el enlace haya cambiado o no exista en el catálogo demo.
          </p>
          <Link to="/catalogo" className="mp-btn-primary mt-5">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.duration === selectedDuration) ||
    product.variants[0];

  const handleAddToCart = () => {
    addToCart(product, activeVariant, 1);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, activeVariant, 1);
    navigate('/checkout');
  };

  return (
    <div className="mp-container py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>
        <RateBadge showRefresh compact />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Columna izquierda: info principal */}
        <div className="lg:col-span-7 space-y-6">
          <div className="mp-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mp-badge-verified">
                <ShieldCheck className="h-3.5 w-3.5" />
                Entrega verificada
              </span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-3 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-blue-600/15 px-3 py-0.5 text-[11px] font-semibold text-blue-400">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {product.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-cyan-400" />
                Entrega estimada: <strong className="text-[var(--text-primary)]">{product.deliveryTime}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Laptop className="h-4 w-4 text-emerald-400" />
                Acceso multi-dispositivo según plan
              </span>
            </div>

            {/* Qué incluye */}
            <div className="mt-7 border-t border-[var(--border-color)] pt-6">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                ¿Qué incluye este acceso?
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requisitos */}
            <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                Requisitos de compatibilidad
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {product.requirements}
              </p>
            </div>
          </div>

          {/* FAQ del producto */}
          {product.faq?.length > 0 && (
            <div className="mp-card p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 divide-y divide-[var(--border-color)]">
                {product.faq.map((entry, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={entry.q} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-[var(--text-primary)] hover:text-cyan-400 transition-colors"
                      >
                        <span>{entry.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {entry.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Columna derecha: caja de compra sticky */}
        <div className="lg:col-span-5">
          <div className="mp-card sticky top-28 p-6 shadow-glow">
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Selecciona duración
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {product.variants.map((variant) => {
                const active = variant.duration === activeVariant.duration;
                return (
                  <button
                    key={variant.duration}
                    type="button"
                    onClick={() => setSelectedDuration(variant.duration)}
                    className={`rounded-xl border px-3 py-3 text-center transition-all ${
                      active
                        ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
                        : 'border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-cyan-500/50'
                    }`}
                  >
                    <div className="text-xs font-bold">{variant.label}</div>
                    <div className={`mt-0.5 text-[11px] ${active ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                      ${variant.priceUsd.toFixed(2)}
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-xs text-[var(--text-muted)]">
              {activeVariant.note}
            </p>

            {/* Precio principal */}
            <div className="mt-5 border-t border-[var(--border-color)] pt-5">
              <div className="text-xs text-[var(--text-muted)]">Total en tu moneda ({currency})</div>
              <div className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {formatPrice(activeVariant.priceUsd, currency)}
              </div>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                Precio referencial demo. Equivalencias aproximadas:
              </p>

              {/* Desglose en todas las monedas */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {CURRENCIES.map((c) => (
                  <div
                    key={c.code}
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      c.code === currency
                        ? 'border-cyan-500/40 bg-cyan-500/10'
                        : 'border-[var(--border-color)] bg-[var(--bg-elevated)]/60'
                    }`}
                  >
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {c.flag} {c.label}
                    </div>
                    <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                      {formatPrice(activeVariant.priceUsd, c.code)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleBuyNow}
                className="mp-btn-primary w-full py-3.5 text-sm"
              >
                <Zap className="h-4 w-4" />
                Comprar ahora
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className="mp-btn-secondary w-full py-3 text-sm"
              >
                <ShoppingCart className="h-4 w-4" />
                Agregar al carrito
              </button>
            </div>

            {/* Advertencia garantía de reposición */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-amber-400">Garantía de reposición:</strong>{' '}
                si ocurre una caída durante tu periodo activo, corregimos o reponemos el acceso sin costo.{' '}
                No aplica reembolso en dinero una vez entregado el servicio.{' '}
                <Link to="/politica-de-devoluciones" className="underline hover:text-cyan-400">
                  Ver política
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[var(--border-color)] pt-12">
          <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
            También te puede interesar
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
