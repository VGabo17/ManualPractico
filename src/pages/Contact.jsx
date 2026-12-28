import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MessageCircle,
  Mail,
  Clock,
  ExternalLink,
  CheckCircle2,
  Send,
  Ticket,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useApp } from '../context/AppContext';

const REASONS = [
  'Consulta antes de comprar',
  'Confirmación de pago',
  'Reposición / Garantía',
  'Duda de activación o dispositivo',
  'Otro motivo',
];

export default function Contact() {
  const location = useLocation();
  const { tickets, addTicket, showToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [reason, setReason] = useState(
    location.state?.prefillSubject || REASONS[0]
  );
  const [message, setMessage] = useState(location.state?.prefillMessage || '');
  const [lastCreated, setLastCreated] = useState(null);

  useEffect(() => {
    if (location.state?.prefillSubject) setReason(location.state.prefillSubject);
    if (location.state?.prefillMessage) setMessage(location.state.prefillMessage);
  }, [location.state]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !whatsapp.trim()) {
      showToast('Completa nombre, correo y WhatsApp', 'info');
      return;
    }

    const created = addTicket({
      name: name.trim(),
      email: email.trim(),
      whatsapp: `+58 ${whatsapp.replace(/^\+?58\s*/, '').trim()}`,
      reason,
      message: message.trim(),
    });

    setLastCreated(created);
    setName('');
    setEmail('');
    setWhatsapp('');
    setMessage('');
    showToast(`Ticket ${created.id} creado correctamente`);
  };

  return (
    <div className="mp-container py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
          <Clock className="h-3.5 w-3.5" />
          Atención continua · {SITE_CONFIG.responseTime}
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Centro de Soporte
        </h1>
        <p className="mt-2.5 text-sm text-[var(--text-secondary)] sm:text-base">
          ¿Necesitas ayuda con un pago, código de verificación o reposición? Elige tu canal
          rápido o abre un ticket con trazabilidad en tu navegador.
        </p>
      </div>

      {/* Cards de canal rápido */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mp-card mp-card-hover flex flex-col justify-between p-5"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
              WhatsApp Concierge
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Tiempo medio de respuesta: <strong className="text-emerald-400">2–5 min</strong>.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            Escribir ahora
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="mp-card mp-card-hover flex flex-col justify-between p-5"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
              Correo electrónico
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)] break-all">
              {SITE_CONFIG.email}
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400">
            Enviar correo
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>

        <div className="mp-card flex flex-col justify-between p-5">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
              Horario de atención
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Lunes a Domingo · 24h (Manu IA inmediato + equipo humano para casos complejos).
            </p>
          </div>
          <span className="mt-4 text-[11px] font-semibold text-cyan-400">
            Usa el botón flotante para chatear con Manu IA
          </span>
        </div>
      </div>

      {/* Formulario de tickets + historial */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="mp-card p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <Ticket className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
              Abrir un ticket de soporte
            </h2>
          </div>

          {lastCreated && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                ¡Listo! Tu solicitud quedó registrada con el número{' '}
                <strong className="font-mono text-white">{lastCreated.id}</strong> en{' '}
                <code>localStorage</code>.
              </span>
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="tk-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                Nombre completo *
              </label>
              <input
                id="tk-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tk-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                Correo electrónico *
              </label>
              <input
                id="tk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tk-whatsapp" className="block text-xs font-medium text-[var(--text-secondary)]">
                WhatsApp (VE +58) *
              </label>
              <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] focus-within:border-cyan-400">
                <span className="flex items-center border-r border-[var(--border-color)] px-3 text-xs font-semibold text-[var(--text-muted)]">
                  +58
                </span>
                <input
                  id="tk-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="412 000 0000"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="tk-reason" className="block text-xs font-medium text-[var(--text-secondary)]">
                Motivo *
              </label>
              <select
                id="tk-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="tk-message" className="block text-xs font-medium text-[var(--text-secondary)]">
                Detalles (incluye tu folio MP-XXXX si aplica)
              </label>
              <textarea
                id="tk-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Cuéntanos brevemente cómo podemos ayudarte..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <button type="submit" className="mp-btn-primary mt-5 w-full sm:w-auto">
            <Send className="h-4 w-4" />
            Generar ticket de soporte
          </button>
        </form>

        {/* Historial de tickets */}
        <aside className="mp-card p-6 lg:col-span-5">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            Tus tickets recientes ({tickets.length})
          </h2>

          {tickets.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-[var(--border-strong)] p-5 text-xs text-[var(--text-muted)]">
              Aún no has enviado tickets desde este navegador. Cuando crees uno, aparecerá aquí con su código <span className="font-mono">TK-XXXX</span>.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {tickets.map((tk) => (
                <li
                  key={tk.id}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-cyan-400">
                      {tk.id}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                      {tk.status}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-bold text-[var(--text-primary)]">
                    {tk.reason}
                  </div>
                  {tk.message && (
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {tk.message}
                    </p>
                  )}
                  <div className="mt-2 text-[10px] text-[var(--text-muted)]">
                    {tk.whatsapp} · {tk.email}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
