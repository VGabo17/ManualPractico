import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Bot,
  X,
  Send,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useApp } from '../../context/AppContext';

const QUICK_REPLIES = [
  { id: 'pagos', label: 'Métodos de pago' },
  { id: 'bcv', label: 'Tasa BCV hoy' },
  { id: 'garantia', label: 'Garantía' },
  { id: 'entrega', label: 'Tiempos de entrega' },
  { id: 'boveda', label: '¿Cómo veo mi pedido?' },
];

/**
 * Respuesta local guiada para el demo.
 * Preparado para conectarse fácilmente a un endpoint/API en producción.
 */
function resolveManuReply(input, exchange) {
  const q = input.toLowerCase();
  const formattedBcv = exchange.bcvRate.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  if (q.includes('bcv') || q.includes('tasa') || q.includes('bolivar') || q.includes('dolar')) {
    return `Hoy mostramos la tasa ${
      exchange.isLiveBcv ? 'oficial BCV en vivo' : 'referencial de respaldo'
    }: **Bs. ${formattedBcv} por USD**. Puedes hacer conversiones exactas en /herramientas.`;
  }
  if (q.includes('pago') || q.includes('binance') || q.includes('zelle') || q.includes('pix') || q.includes('bre-b') || q.includes('paypal') || q.includes('wally')) {
    return 'Aceptamos Pago Móvil (BCV), Binance Pay / USDT, Wally, PayPal, Zelle, Bre-B (Colombia) y PIX bajo demanda (Brasil — alerta: enlace válido por máximo 24h).';
  }
  if (q.includes('garantia') || q.includes('garantía') || q.includes('reembolso') || q.includes('reposic')) {
    return 'Todos los accesos incluyen **garantía de reposición o corrección** durante el periodo contratado. No realizamos reembolsos en dinero tras la entrega. Revisa /politica-de-devoluciones.';
  }
  if (q.includes('entrega') || q.includes('tiempo') || q.includes('tarda') || q.includes('demora')) {
    return 'La entrega digital estimada es de **5 a 30 minutos** según el producto, una vez verificada tu referencia de pago. Los cursos suelen habilitarse de inmediato en tu Bóveda.';
  }
  if (q.includes('boveda') || q.includes('bóveda') || q.includes('pedido') || q.includes('compra') || q.includes('folio')) {
    return 'Después de confirmar tu pedido en /checkout, te asignamos un folio MP-XXXX que aparece en **/boveda**. Allí puedes revisar el estado, copiar credenciales o reportar incidencias.';
  }
  return `Entendido. Puedo ayudarte con métodos de pago, tasa BCV (Bs. ${formattedBcv}), tiempos de entrega o garantía de reposición. Si necesitas atención humana directa, abre un ticket en /contacto o escríbenos por WhatsApp.`;
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'bot',
    text: '¡Hola! Soy **Manu IA**. Puedo resolver tus dudas sobre pagos locales, tasa BCV, tiempos de entrega y garantía de reposición.',
  },
];

function renderFormattedText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-[var(--text-primary)]">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function FloatingSupport() {
  const { exchange } = useApp();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg = { id: Date.now(), role: 'user', text: clean };
    const botMsg = {
      id: Date.now() + 1,
      role: 'bot',
      text: resolveManuReply(clean, exchange),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(draft);
  };

  const resetChat = () => setMessages(INITIAL_MESSAGES);

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2 lg:bottom-6 lg:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Asistente Manu IA"
          className="flex h-[460px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-[350px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl animate-fade-in-up"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                <Bot className="h-4.5 w-4.5" size={18} />
              </div>
              <div>
                <div className="text-xs font-bold leading-tight">Manu IA · Soporte 24h</div>
                <div className="text-[10px] text-white/85">
                  Demo guiada · API-ready
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reiniciar conversación"
                title="Reiniciar chat"
                className="rounded-lg p-1.5 hover:bg-white/15 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar Manu IA"
                className="rounded-lg p-1.5 hover:bg-white/15 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mensajes */}
          <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] rounded-bl-sm'
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Respuestas rápidas */}
          <div className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-3 pt-2.5 pb-1.5">
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.id}
                  type="button"
                  onClick={() => sendMessage(qr.label)}
                  className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[10px] font-semibold text-cyan-400 hover:bg-cyan-500/20 transition-colors"
                >
                  {qr.label}
                </button>
              ))}
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:underline"
              >
                <MessageCircle className="h-3 w-3" />
                WhatsApp humano
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
              <Link
                to="/contacto"
                onClick={() => setOpen(false)}
                className="font-semibold text-blue-400 hover:underline"
              >
                Abrir ticket
              </Link>
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-2.5"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escribe tu pregunta..."
              aria-label="Escribir mensaje a Manu IA"
              className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir chat Manu IA y soporte WhatsApp"
        className="flex h-12 items-center gap-2 rounded-full border border-emerald-500/30 bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] shadow-soft backdrop-blur-md transition-all hover:border-emerald-400/60 hover:scale-[1.03] active:scale-[0.98]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
        {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4 text-emerald-400" />}
        <span className="hidden sm:inline">Manu IA / Ayuda</span>
      </button>
    </div>
  );
}
