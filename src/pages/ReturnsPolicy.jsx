import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ReturnsPolicy() {
  return (
    <div className="mp-container py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Garantía clara y documentada
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Política de garantía, reposición y corrección
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Al tratarse de productos y accesos digitales de entrega inmediata, protegemos tu
          compra mediante nuestra <strong>garantía de reposición o corrección</strong> durante
          todo el tiempo contratado.
        </p>

        {/* Regla principal */}
        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Sin reembolsos en dinero tras la entrega
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              Una vez que el producto digital, invitación o credencial es entregado y verificado,
              no se realizan devoluciones monetarias. En su lugar, si surge una incidencia válida,
              <strong> corregimos el acceso o emitimos una reposición equivalente sin costo adicional</strong>.
            </p>
          </div>
        </div>

        {/* Qué cubre / Qué no cubre */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <section className="mp-card p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
              Qué sí cubre la garantía
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li>• Interrupciones o caídas del acceso durante el periodo activo (1, 6 o 12 meses).</li>
              <li>• Errores de activación en la invitación o credencial entregada.</li>
              <li>• Asistencia para códigos de verificación cuando aplique al servicio.</li>
              <li>• Corrección de tiempo restante en caso de reemplazo.</li>
            </ul>
          </section>

          <section className="mp-card p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-rose-400">
              <XCircle className="h-5 w-5" />
              Qué no cubre la garantía
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li>• Modificar correo, contraseña o configuración de cuentas compartidas.</li>
              <li>• Compartir el acceso fuera del límite de dispositivos indicado.</li>
              <li>• Incompatibilidad por no revisar los requisitos del producto antes de comprar.</li>
              <li>• Solicitudes enviadas una vez vencido el periodo contratado.</li>
            </ul>
          </section>
        </div>

        {/* Cómo solicitar */}
        <section className="mp-card mt-8 p-6">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            ¿Cómo solicitar una reposición?
          </h2>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            <li>
              1. Ingresa a tu <Link to="/boveda" className="text-cyan-400 underline">Bóveda</Link> y
              ubica tu folio <span className="font-mono font-semibold text-[var(--text-primary)]">MP-XXXX</span>.
            </li>
            <li>
              2. Pulsa <strong>&quot;Reportar problema / Solicitar reposición&quot;</strong> para abrir
              un ticket prellenado en Soporte.
            </li>
            <li>
              3. También puedes escribirnos por WhatsApp Concierge o a{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-cyan-400 hover:underline">
                {SITE_CONFIG.email}
              </a>
              .
            </li>
          </ol>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/boveda" className="mp-btn-primary">
              Ir a mi Bóveda
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contacto" className="mp-btn-secondary">
              <MessageSquare className="h-4 w-4 text-cyan-400" />
              Contactar Soporte
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
