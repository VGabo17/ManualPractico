import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotalUsd,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    currency,
    formatPrice,
  } = useApp();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Carrito de compras">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/15 text-cyan-400">
              <ShoppingBag className="h-4.5 w-4.5" size={18} />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Tu carrito
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                {cartCount} {cartCount === 1 ? 'producto' : 'productos'} en selección
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-rose-400 transition-colors"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Cerrar panel de carrito"
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                Tu carrito está vacío
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                Explora nuestras licencias de IA, diseño, streaming y cursos con pago local en tu moneda.
              </p>
              <Link
                to="/catalogo"
                onClick={() => setIsCartOpen(false)}
                className="mp-btn-primary mt-6"
              >
                Explorar catálogo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        to={`/producto/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="block truncate text-sm font-bold text-[var(--text-primary)] hover:text-cyan-400 transition-colors"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                        <span className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-medium text-cyan-400">
                          {item.durationLabel}
                        </span>
                        <span>· {item.category}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Eliminar ${item.name}`}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0.5">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Disminuir cantidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-[var(--text-primary)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Aumentar cantidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                        {formatPrice(item.priceUsd * item.quantity, currency)}
                      </div>
                      {currency !== 'USD' && (
                        <div className="text-[10px] text-[var(--text-muted)]">
                          Ref. ${(item.priceUsd * item.quantity).toFixed(2)} USD
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
            <div className="space-y-1.5 pb-4">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Moneda seleccionada</span>
                <span className="font-semibold text-[var(--text-secondary)]">{currency}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[var(--text-primary)]">Total estimado</span>
                <div className="text-right">
                  <div className="font-display text-xl font-extrabold text-emerald-400">
                    {formatPrice(cartTotalUsd, currency)}
                  </div>
                  {currency !== 'USD' && (
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Ref. ${cartTotalUsd.toFixed(2)} USD
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mp-btn-primary w-full py-3.5 text-sm"
            >
              Ir a pagar
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Entrega verificada · Garantía de reposición</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
