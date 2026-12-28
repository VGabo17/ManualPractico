import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Layers } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { useApp } from '../../context/AppContext';
import CurrencySelector from '../ui/CurrencySelector';
import RateBadge from '../ui/RateBadge';

export default function Header() {
  const { theme, toggleTheme, cartCount, setIsCartOpen } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 backdrop-blur-xl">
      {/* Top strip discreto de tasa BCV */}
      <div className="hidden border-b border-[var(--border-color)] bg-[var(--bg-surface)]/60 sm:block">
        <div className="mp-container flex h-8 items-center justify-between text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span>Demo conceptual — precios referenciales editables</span>
            <span className="hidden text-[var(--border-strong)] md:inline">|</span>
            <Link
              to="/politica-de-devoluciones"
              className="hidden hover:text-cyan-400 transition-colors md:inline"
            >
              Garantía de reposición verificada
            </Link>
          </div>
          <RateBadge showRefresh compact />
        </div>
      </div>

      {/* Main navbar */}
      <div className="mp-container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-extrabold tracking-tight text-[var(--text-primary)]">
              Manual<span className="text-cyan-400">Práctico</span>
            </div>
            <div className="hidden text-[10px] font-medium text-[var(--text-muted)] sm:block">
              {SITE_CONFIG.domain}
            </div>
          </div>
        </Link>

        {/* Navegación escritorio */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Acciones derecha */}
        <div className="flex items-center gap-2">
          <CurrencySelector compact />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Abrir carrito (${cartCount} artículos)`}
            className="relative flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3 text-xs font-semibold text-white transition-all hover:bg-blue-500 active:scale-[0.97]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            {cartCount > 0 && (
              <span className="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-400 px-1 text-[10px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sub-barra compacta en móvil con estado BCV */}
      <div className="flex items-center justify-center border-t border-[var(--border-color)] bg-[var(--bg-surface)]/50 py-1.5 sm:hidden">
        <RateBadge showRefresh compact />
      </div>
    </header>
  );
}
