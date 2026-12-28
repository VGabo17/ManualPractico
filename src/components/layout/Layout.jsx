import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShoppingBag, X } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import FloatingSupport from './FloatingSupport';
import { useApp } from '../../context/AppContext';

export default function Layout({ children }) {
  const { toast, isCartOpen, setIsCartOpen, cartCount, cartTotalUsd, formatPrice } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />
      <MobileBottomNav />
      <FloatingSupport />

      {/* Aviso temporal de carrito en Fase 1 (CartDrawer completo en Fase 2) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Cerrar panel de carrito"
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-cyan-400" />
                <h2 className="font-display text-base font-bold">Tu carrito ({cartCount})</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold">
                {cartCount > 0
                  ? `${cartCount} producto(s) guardados (${formatPrice(cartTotalUsd)})`
                  : 'Tu carrito está vacío por ahora'}
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                Los ítems ya persisten en localStorage. El CartDrawer editable y el Checkout se habilitarán en la Fase 2.
              </p>
              <Link
                to="/catalogo"
                onClick={() => setIsCartOpen(false)}
                className="mp-btn-primary mt-5"
              >
                Seguir explorando
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-2xl animate-fade-in-up"
        >
          {toast.type === 'info' ? (
            <Info className="h-4 w-4 text-cyan-400" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
