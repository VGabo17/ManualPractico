import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  Upload,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Copy,
  Check,
  ShoppingBag,
} from 'lucide-react';
import { PAYMENT_METHODS, getPaymentMethodById } from '../data/paymentMethods';
import { useApp } from '../context/AppContext';
import RateBadge from '../components/ui/RateBadge';

export default function Checkout() {
  const navigate = useNavigate();
  const {
    cart,
    cartTotalUsd,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    currency,
    formatPrice,
    createOrder,
    showToast,
  } = useApp();

  const initialMethodId = useMemo(() => {
    if (currency === 'VES') return 'pago-movil-bcv';
    if (currency === 'USDT') return 'binance-usdt';
    if (currency === 'COP') return 'bre-b';
    if (currency === 'BRL') return 'pix';
    return 'pago-movil-bcv';
  }, [currency]);

  const [paymentMethodId, setPaymentMethodId] = useState(initialMethodId);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('+58 ');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [proofPreview, setProofPreview] = useState(null);
  const [proofName, setProofName] = useState('');
  const [copiedValue, setCopiedValue] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedMethod = getPaymentMethodById(paymentMethodId);

  const handleCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopiedValue(val);
    showToast('Dato copiado al portapapeles');
    setTimeout(() => setCopiedValue(null), 1600);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Sube una imagen válida (PNG, JPG o WEBP) como comprobante.');
      return;
    }
    setErrorMsg('');
    setProofName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setProofPreview(String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg('Tu carrito está vacío.');
      return;
    }
    if (!buyerName.trim() || !buyerEmail.trim() || !buyerPhone.trim()) {
      setErrorMsg('Completa tu nombre, correo y WhatsApp para continuar.');
      return;
    }
    if (selectedMethod.id !== 'pix' && !reference.trim()) {
      setErrorMsg('Ingresa el número o código de referencia de tu pago.');
      return;
    }

    const order = createOrder({
      items: cart,
      totalUsd: cartTotalUsd,
      paymentMethod: selectedMethod.name,
      paymentCurrency: selectedMethod.currency,
      totalFormatted: formatPrice(cartTotalUsd, selectedMethod.currency),
      buyer: {
        name: buyerName.trim(),
        email: buyerEmail.trim(),
        phone: buyerPhone.trim(),
      },
      reference: reference.trim() || 'PENDIENTE-PIX-24H',
      notes: notes.trim(),
      proofName: proofName || null,
      proofPreview: proofPreview ? proofPreview.slice(0, 120) : null,
      hasProof: Boolean(proofPreview),
    });

    clearCart();
    showToast(`Pedido ${order.id} creado en estado "En verificación"`);
    navigate('/boveda');
  };

  if (cart.length === 0) {
    return (
      <div className="mp-container py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-cyan-400">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-xl font-extrabold text-[var(--text-primary)]">
            Tu carrito está vacío
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Agrega al menos un producto del catálogo para probar el flujo de checkout.
          </p>
          <Link to="/catalogo" className="mp-btn-primary mt-6">
            Ir al catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mp-container py-8 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Seguir comprando
        </Link>
        <RateBadge showRefresh compact />
      </div>

      <h1 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        Finalizar pedido (Demo)
      </h1>
      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
        No se realiza ningún cobro real. Al confirmar se generará un folio{' '}
        <span className="font-mono font-semibold text-cyan-400">MP-XXXX</span> en tu Bóveda.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Columna principal */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Resumen editable */}
          <section className="mp-card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              1. Revisa tus productos
            </h2>
            <ul className="mt-4 divide-y divide-[var(--border-color)]">
              {cart.map((item) => (
                <li key={item.key} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {item.durationLabel} · {item.category}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-0.5">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Restar unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-[var(--bg-surface)]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Sumar unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-[var(--bg-surface)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="w-24 text-right text-sm font-bold text-[var(--text-primary)]">
                      {formatPrice(item.priceUsd * item.quantity, selectedMethod.currency)}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Quitar ${item.name}`}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Método de pago */}
          <section className="mp-card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              2. Elige tu método de pago
            </h2>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const active = method.id === paymentMethodId;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethodId(method.id)}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-blue-500 bg-blue-600/15 ring-1 ring-blue-500/40'
                        : 'border-[var(--border-color)] bg-[var(--bg-elevated)]/50 hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {method.name}
                      </span>
                      <span className="rounded-md bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-cyan-400">
                        {method.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                      {method.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Alerta PIX 24h */}
            {selectedMethod.alert && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{selectedMethod.alert}</span>
              </div>
            )}

            {/* Datos de pago demo */}
            <div className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/70 p-4">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Datos de pago (Demostración)
              </div>
              <div className="space-y-2">
                {selectedMethod.instructions.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[var(--text-muted)]">{row.label}:</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(row.value)}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--text-primary)] hover:text-cyan-400 transition-colors"
                    >
                      <span>{row.value}</span>
                      {copiedValue === row.value ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-60" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Datos del comprador y comprobante */}
          <section className="mp-card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              3. Datos de entrega y comprobante
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="buyer-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Nombre completo *
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="buyer-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Correo electrónico *
                </label>
                <input
                  id="buyer-email"
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="buyer-phone" className="block text-xs font-medium text-[var(--text-secondary)]">
                  WhatsApp (con prefijo) *
                </label>
                <input
                  id="buyer-phone"
                  type="tel"
                  required
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="+58 412 000 0000"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="payment-ref" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Número de referencia {selectedMethod.id === 'pix' ? '(opcional para PIX bajo demanda)' : '*'}
                </label>
                <input
                  id="payment-ref"
                  type="text"
                  required={selectedMethod.id !== 'pix'}
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="Ej. 04928173 / Pay ID / últimos 6 dígitos"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-mono text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {/* Upload preview visual */}
              <div className="sm:col-span-2">
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  Comprobante de pago (vista previa local, opcional en demo)
                </span>
                <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/50 p-5 text-center transition-colors hover:border-cyan-500/50">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {proofPreview ? (
                    <div className="w-full space-y-2">
                      <img
                        src={proofPreview}
                        alt="Vista previa del comprobante"
                        className="mx-auto max-h-48 rounded-xl border border-[var(--border-color)] object-contain"
                      />
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{proofName}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-6 w-6 text-cyan-400" />
                      <span className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                        Toca para adjuntar captura del comprobante
                      </span>
                      <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        PNG, JPG o WEBP (solo vista previa local en tu navegador)
                      </span>
                    </>
                  )}
                </label>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="buyer-notes" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Notas adicionales (opcional)
                </label>
                <textarea
                  id="buyer-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Correo a invitar, duda de dispositivo, etc."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Columna derecha: resumen sticky */}
        <div className="lg:col-span-5">
          <div className="mp-card sticky top-28 p-6 shadow-glow">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Resumen de pago
            </h2>

            <div className="mt-4 space-y-2.5 border-b border-[var(--border-color)] pb-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Método seleccionado</span>
                <span className="font-semibold text-[var(--text-primary)]">{selectedMethod.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Total referencial USD</span>
                <span className="font-semibold text-[var(--text-primary)]">${cartTotalUsd.toFixed(2)} USD</span>
              </div>
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  Total a pagar ({selectedMethod.currency})
                </span>
                <span className="font-display text-2xl font-extrabold text-emerald-400">
                  {formatPrice(cartTotalUsd, selectedMethod.currency)}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-300">
                {errorMsg}
              </div>
            )}

            <button type="submit" className="mp-btn-primary mt-5 w-full py-3.5 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              Confirmar pedido simulado
            </button>

            <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Al confirmar, tu pedido se guarda en <strong className="text-[var(--text-secondary)]">localStorage</strong> en estado &quot;En verificación&quot; y serás redirigido a tu Bóveda digital.
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
