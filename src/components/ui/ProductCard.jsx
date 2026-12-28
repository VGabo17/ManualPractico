import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Palette,
  Layers,
  Video,
  Image,
  Tv,
  PlayCircle,
  Film,
  Music,
  GraduationCap,
  PenTool,
  Cpu,
  BookOpen,
  ShieldCheck,
  ShoppingCart,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ICON_MAP = {
  Sparkles,
  Palette,
  Layers,
  Video,
  Image,
  Tv,
  PlayCircle,
  Film,
  Music,
  GraduationCap,
  PenTool,
  Cpu,
  BookOpen,
};

export default function ProductCard({ product }) {
  const { currency, formatPrice, addToCart } = useApp();
  const [selectedDuration, setSelectedDuration] = useState(
    product.variants[0]?.duration || '1m'
  );

  const activeVariant =
    product.variants.find((v) => v.duration === selectedDuration) ||
    product.variants[0];

  const Icon = ICON_MAP[product.iconName] || Sparkles;

  return (
    <article className="mp-card mp-card-hover flex h-full flex-col p-5 group">
      {/* Header de tarjeta */}
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-gradient-to-br ${product.accent} text-cyan-400`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className="mp-badge-verified">
            <ShieldCheck className="h-3 w-3" />
            Entrega verificada
          </span>
          <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            {product.category}
          </span>
        </div>
      </div>

      {/* Título y descripción */}
      <div className="mt-4 flex-1">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/producto/${product.slug}`}
            className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-cyan-400"
          >
            {product.name}
          </Link>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {product.tagline}
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <Clock className="h-3.5 w-3.5 text-cyan-400" />
          <span>Entrega estimada: {product.deliveryTime}</span>
        </div>
      </div>

      {/* Selector rápido de duración */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-medium text-[var(--text-muted)]">Duración</span>
          <span className="text-[var(--text-muted)]">{activeVariant.note}</span>
        </div>
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--bg-elevated)] p-1"
          role="group"
          aria-label={`Seleccionar duración para ${product.name}`}
        >
          {product.variants.map((variant) => {
            const isSelected = variant.duration === activeVariant.duration;
            return (
              <button
                key={variant.duration}
                type="button"
                onClick={() => setSelectedDuration(variant.duration)}
                className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Precio y acciones */}
      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--border-color)] pt-4">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {formatPrice(activeVariant.priceUsd, currency)}
            </span>
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {currency !== 'USD' ? `Ref. $${activeVariant.priceUsd.toFixed(2)} USD` : 'Precio referencial'}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/producto/${product.slug}`}
            aria-label={`Ver ficha de ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product, activeVariant, 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-all hover:bg-blue-500 active:scale-[0.97]"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
