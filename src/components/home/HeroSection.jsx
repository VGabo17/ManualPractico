import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldCheck, Sparkles, Zap, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RateBadge from '../ui/RateBadge';

export default function HeroSection() {
  const { formatPrice, currency } = useApp();

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-color)]">
      {/* Fondo sutil radial sin exceso de neón */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute top-12 right-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="mp-container relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="mp-badge-verified">
                <ShieldCheck className="h-3.5 w-3.5" />
                Plataforma verificada para Latam
              </span>
              <RateBadge compact />
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[54px]">
              Software, IA y Streaming{' '}
              <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                sin tarjeta internacional
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Activa herramientas de inteligencia artificial, diseño, productividad y
              entretenimiento pagando en tu moneda local. Entrega guiada en minutos,
              garantía de reposición y guías gratuitas en español.
            </p>

            {/* Doble CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/catalogo" className="mp-btn-primary px-6 py-3.5 text-sm sm:text-base">
                Explorar catálogo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/guias" className="mp-btn-secondary px-6 py-3.5 text-sm sm:text-base">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                Ver guías gratis
              </Link>
            </div>

            {/* Micro puntos de confianza */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Pago Móvil BCV, USDT, Bre-B y PIX
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Soporte 24h (Manu IA + equipo)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Sin cargos sorpresa
              </span>
            </div>
          </div>

          {/* Columna visual: Panel de conversión rápida */}
          <div className="lg:col-span-5">
            <div className="mp-card relative overflow-hidden p-5 sm:p-6 shadow-glow">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                    <Zap className="h-4.5 w-4.5" size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      Acceso más pedido hoy
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Precios referenciales en {currency}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-2.5 py-1 text-[10px] font-semibold text-cyan-400">
                  Demo
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { name: 'Gemini Plus', plan: '1 Mes · IA', usd: 4.7, slug: 'gemini-plus' },
                  { name: 'Canva Pro', plan: '1 Mes · Diseño', usd: 3.5, slug: 'canva-pro' },
                  { name: 'Prime Video', plan: '1 Mes · Streaming', usd: 3.5, slug: 'prime-video' },
                  { name: 'Adobe Express', plan: '12 Meses · Oferta', usd: 5.0, slug: 'adobe-express' },
                ].map((item) => (
                  <Link
                    key={item.slug}
                    to={`/producto/${item.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 transition-colors hover:border-cyan-500/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="h-4 w-4 text-cyan-400" />
                      <div>
                        <div className="text-xs font-semibold text-[var(--text-primary)]">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">{item.plan}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {formatPrice(item.usd)}
                      </div>
                      <div className="text-[10px] text-emerald-400">Entrega verificada</div>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/herramientas"
                className="mt-4 flex items-center justify-between rounded-xl border border-blue-500/25 bg-blue-600/10 px-3.5 py-2.5 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-600/15"
              >
                <span>Calcula tu monto exacto en Bs. BCV o PayPal</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
