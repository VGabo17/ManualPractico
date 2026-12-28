import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Bot, X, ExternalLink, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function FloatingSupport() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2 lg:bottom-6 lg:right-6">
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl animate-fade-in-up">
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-4.5 w-4.5" size={18} />
              <div>
                <div className="text-xs font-bold leading-tight">Manu IA · Soporte 24h</div>
                <div className="text-[10px] text-white/80">Respuesta media: {SITE_CONFIG.responseTime}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú de soporte"
              className="rounded-lg p-1 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2 p-3">
            <p className="text-xs text-[var(--text-secondary)]">
              ¿Dudas con tasas BCV, pagos locales o activación? Elige cómo prefieres continuar:
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/15 transition-colors"
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Concierge
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/contacto"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-cyan-500/50 transition-colors"
            >
              <span>Abrir centro de tickets</span>
              <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />
            </Link>
            <p className="px-1 pt-1 text-[10px] text-[var(--text-muted)]">
              Chat guiado completo de Manu IA disponible en Fase 4.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir soporte WhatsApp y Manu IA"
        className="flex h-12 items-center gap-2 rounded-full border border-emerald-500/30 bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] shadow-soft backdrop-blur-md transition-all hover:border-emerald-400/60 hover:scale-[1.03] active:scale-[0.98]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4 text-emerald-400" />}
        <span className="hidden sm:inline">Manu IA / Ayuda</span>
      </button>
    </div>
  );
}
