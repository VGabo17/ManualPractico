import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Wallet,
  KeyRound,
  Mail,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Elige tu herramienta y duración',
    detail:
      'Explora el catálogo con precios claros en USD, Bs. BCV, COP, USDT o BRL. Selecciona 1, 6 o 12 meses según lo que realmente necesites.',
  },
  {
    number: '02',
    icon: Wallet,
    title: 'Paga en moneda local y reporta tu referencia',
    detail:
      'Realiza el pago por Pago Móvil (BCV), Binance Pay, Wally, PayPal, Zelle, Bre-B o PIX y adjunta tu referencia en el checkout.',
  },
  {
    number: '03',
    icon: KeyRound,
    title: 'Recibe y gestiona todo en tu Bóveda',
    detail:
      'Una vez verificado el pago, tu acceso aparece listo en /boveda con guía de activación y soporte 24h durante toda tu vigencia.',
  },
];

export default function About() {
  return (
    <div className="mp-container py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        {/* Intro */}
        <section className="text-center">
          <span className="mp-badge-verified">
            <ShieldCheck className="h-3.5 w-3.5" />
            Transparencia y confianza digital
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Quiénes somos en{' '}
            <span className="text-cyan-400">{SITE_CONFIG.brand}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Nacimos para resolver un problema cotidiano en Latinoamérica: acceder a
            software de inteligencia artificial, diseño, productividad, streaming y
            educación práctica sin necesitar tarjetas internacionales ni depender de
            vendedores sin respaldo.
          </p>
        </section>

        {/* Proceso en 3 pasos */}
        <section className="mt-12">
          <h2 className="text-center font-display text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
            Proceso de compra y verificación en 3 pasos
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="mp-card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[var(--border-strong)]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Verificación de canales oficiales */}
        <section className="mt-12 rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-400" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                Verificación de canales oficiales (Antifraude)
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Para evitar suplantaciones, confirma siempre que estás interactuando únicamente
                con nuestros canales listados aquí:
              </p>

              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5 text-[var(--text-primary)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Dominio web oficial:{' '}
                    <strong className="font-mono text-cyan-400">{SITE_CONFIG.domain}</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5 text-[var(--text-primary)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Perfil oficial en redes:{' '}
                    <strong className="font-mono text-amber-400">{SITE_CONFIG.officialHandle}</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5 text-[var(--text-primary)]">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Correo de soporte:{' '}
                    <a href={`mailto:${SITE_CONFIG.email}`} className="font-mono text-cyan-400 hover:underline">
                      {SITE_CONFIG.email}
                    </a>
                  </span>
                </li>
              </ul>

              <p className="mt-4 text-xs text-[var(--text-muted)]">
                Nunca te pediremos contraseñas de tu banco, claves dinámicas SMS ni transferencias
                a terceros no verificados en el checkout.
              </p>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/catalogo" className="mp-btn-primary">
            Explorar catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/politica-de-devoluciones" className="mp-btn-secondary">
            Leer política de garantía
          </Link>
        </div>
      </div>
    </div>
  );
}
