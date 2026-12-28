import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Mail, Layers, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-color)] bg-[var(--bg-surface)] pb-24 lg:pb-12">
      <div className="mp-container py-12">
        {/* Aviso antifraude */}
        <div className="mb-10 flex flex-col gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Aviso antifraude: verifica nuestros canales oficiales
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Nuestro único perfil oficial de referencia es{' '}
                <span className="font-semibold text-amber-400">
                  {SITE_CONFIG.officialHandle}
                </span>
                . Nunca solicitamos claves bancarias ni códigos SMS por privado.
              </p>
            </div>
          </div>
          <Link
            to="/quienes-somos"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-500/30 px-3.5 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/10 transition-colors"
          >
            Verificar canales
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Layers className="h-4 w-4" />
              </div>
              <span className="font-display text-base font-extrabold text-[var(--text-primary)]">
                Manual<span className="text-cyan-400">Práctico</span>
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              Rediseño conceptual de plataforma digital para Latinoamérica:
              software, IA, streaming, guías gratuitas y herramientas de uso
              diario con pagos locales verificados.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-cyan-400 hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" />
              {SITE_CONFIG.email}
            </a>
          </div>

          {/* Plataforma */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Explorar
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li><Link to="/catalogo" className="hover:text-cyan-400 transition-colors">Catálogo digital</Link></li>
              <li><Link to="/pais/venezuela" className="hover:text-cyan-400 transition-colors">Tienda Venezuela (BCV)</Link></li>
              <li><Link to="/guias" className="hover:text-cyan-400 transition-colors">Guías gratuitas</Link></li>
              <li><Link to="/herramientas" className="hover:text-cyan-400 transition-colors">Calculadora y herramientas</Link></li>
              <li><Link to="/boveda" className="hover:text-cyan-400 transition-colors">Mi Bóveda (Entregas)</Link></li>
            </ul>
          </div>

          {/* Ayuda y Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Confianza y legal
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li><Link to="/quienes-somos" className="hover:text-cyan-400 transition-colors">Quiénes somos</Link></li>
              <li><Link to="/politica-de-devoluciones" className="hover:text-cyan-400 transition-colors">Política de garantía y reposición</Link></li>
              <li><Link to="/contacto" className="hover:text-cyan-400 transition-colors">Centro de soporte y tickets</Link></li>
            </ul>
          </div>

          {/* Métodos de pago */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Métodos compatibles
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                'Pago Móvil BCV',
                'Binance USDT',
                'Wally',
                'PayPal',
                'Zelle',
                'Bre-B CO',
                'PIX BR',
              ].map((method) => (
                <span
                  key={method}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {method}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[var(--text-muted)]">
              {SITE_CONFIG.supportHours}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-color)] pt-6 text-[11px] text-[var(--text-muted)] sm:flex-row">
          <p>
            © 2026 ManualPráctico — Demo funcional conceptual. Los precios y
            flujos de compra son simulados con fines de demostración.
          </p>
          <p>
            Canal oficial: <span className="text-[var(--text-secondary)]">{SITE_CONFIG.officialHandle}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
