import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  Eye,
  EyeOff,
  AlertTriangle,
  KeyRound,
  ShoppingBag,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

function buildDemoCredential(order) {
  const firstItem = order.items?.[0];
  const slug = firstItem?.slug || 'acceso-digital';
  const suffix = String(order.id || 'MP-0000').replace('MP-', '');
  return {
    email: `acceso.${suffix}@manualpractico.demo`,
    key: `MP-KEY-${slug.slice(0, 4).toUpperCase()}-${suffix}-9X`,
    note: 'Credencial ficticia de demostración. En producción se muestra el acceso real verificado.',
  };
}

export default function Vault() {
  const navigate = useNavigate();
  const { orders, setOrders, createOrder, showToast } = useApp();
  const [revealedIds, setRevealedIds] = useState({});
  const [copiedKey, setCopiedKey] = useState(null);

  const toggleStatusDemo = (orderId) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              status: ord.status === 'Entregado' ? 'En verificación' : 'Entregado',
            }
          : ord
      )
    );
    showToast('Estado del pedido actualizado (demo)');
  };

  const toggleReveal = (orderId) => {
    setRevealedIds((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  const handleCopy = (value, label) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(label);
    showToast('Copiado al portapapeles');
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleReportProblem = (order) => {
    navigate('/contacto', {
      state: {
        prefillSubject: 'Reposición / Garantía',
        prefillMessage: `Hola, necesito revisar mi pedido ${order.id} (${order.items?.[0]?.name || 'producto digital'}).`,
      },
    });
  };

  const createSampleOrder = () => {
    const order = createOrder({
      items: [
        {
          key: 'gemini-plus__1m',
          productId: 'gemini-plus',
          slug: 'gemini-plus',
          name: 'Gemini Plus',
          category: 'IA',
          duration: '1m',
          durationLabel: '1 Mes',
          priceUsd: 4.7,
          quantity: 1,
        },
      ],
      totalUsd: 4.7,
      paymentMethod: 'Pago Móvil (BCV)',
      paymentCurrency: 'VES',
      totalFormatted: '$4.70 USD (demo)',
      buyer: {
        name: 'Usuario Demo',
        email: 'demo@manualpractico.com',
        phone: '+58 412 000 0000',
      },
      reference: 'DEMO-849201',
    });
    showToast(`Pedido de prueba ${order.id} agregado a tu Bóveda`);
  };

  return (
    <div className="mp-container py-10 sm:py-14">
      {/* Encabezado */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="mp-badge-verified">
            <ShieldCheck className="h-3.5 w-3.5" />
            Entrega digital persistente (localStorage)
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Mi Bóveda digital
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            Consulta tus pedidos simulados, cambia su estado para probar la vista de entrega
            y copia credenciales o solicita una reposición cuando lo necesites.
          </p>
        </div>

        <Link to="/catalogo" className="mp-btn-secondary shrink-0 self-start sm:self-auto">
          <ShoppingBag className="h-4 w-4" />
          Ir al catálogo
        </Link>
      </div>

      {/* Estado vacío */}
      {orders.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center sm:p-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/15 text-cyan-400">
            <KeyRound className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-lg font-extrabold text-[var(--text-primary)]">
            Aún no tienes pedidos en tu Bóveda
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
            Realiza un pedido simulado en el checkout o genera uno de prueba aquí mismo para
            probar el panel de entregas y credenciales.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={createSampleOrder} className="mp-btn-primary">
              <Sparkles className="h-4 w-4" />
              Crear pedido de prueba
            </button>
            <Link to="/catalogo" className="mp-btn-secondary">
              Explorar catálogo
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {orders.map((order) => {
            const isDelivered = order.status === 'Entregado';
            const isRevealed = Boolean(revealedIds[order.id]);
            const credential = buildDemoCredential(order);
            const dateStr = order.createdAt
              ? new Date(order.createdAt).toLocaleString('es-VE', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : 'Reciente';

            return (
              <article key={order.id} className="mp-card overflow-hidden p-5 sm:p-6">
                {/* Header del pedido */}
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-color)] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-base font-extrabold text-cyan-400">
                        {order.id}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isDelivered
                            ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                            : 'border-amber-500/30 bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {isDelivered ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Clock className="h-3.5 w-3.5" />
                        )}
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {dateStr} · {order.paymentMethod} · Ref: {order.reference || 'N/A'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="text-left sm:text-right">
                      <div className="font-display text-lg font-extrabold text-[var(--text-primary)]">
                        {order.totalFormatted || `$${Number(order.totalUsd || 0).toFixed(2)}`}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        Ref. ${Number(order.totalUsd || 0).toFixed(2)} USD
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleStatusDemo(order.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-[11px] font-semibold text-[var(--text-primary)] hover:border-cyan-500/50 transition-colors"
                      title="Alternar estado para pruebas de demo"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-cyan-400" />
                      {isDelivered ? 'Pasar a verificación' : 'Simular entrega'}
                    </button>
                  </div>
                </div>

                {/* Ítems */}
                <ul className="mt-4 space-y-2">
                  {(order.items || []).map((item, idx) => (
                    <li
                      key={`${order.id}-${item.key || idx}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg-elevated)]/60 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-[var(--text-primary)]">
                        {item.quantity}x {item.name}{' '}
                        <span className="font-normal text-[var(--text-muted)]">
                          ({item.durationLabel})
                        </span>
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        ${(Number(item.priceUsd || 0) * Number(item.quantity || 1)).toFixed(2)} USD
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Credencial si está Entregado */}
                {isDelivered ? (
                  <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                        <KeyRound className="h-4 w-4" />
                        <span>Credencial / Clave digital (Demo)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleReveal(order.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/15 transition-colors"
                      >
                        {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {isRevealed ? 'Ocultar' : 'Mostrar'}
                      </button>
                    </div>

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-[var(--bg-surface)] px-3 py-2 text-xs">
                        <span className="truncate font-mono text-[var(--text-primary)]">
                          {isRevealed ? credential.email : '••••••••••@manualpractico.demo'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(credential.email, `${order.id}-email`)}
                          aria-label="Copiar usuario"
                          className="shrink-0 text-emerald-400 hover:text-emerald-300"
                        >
                          {copiedKey === `${order.id}-email` ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-[var(--bg-surface)] px-3 py-2 text-xs">
                        <span className="truncate font-mono text-[var(--text-primary)]">
                          {isRevealed ? credential.key : '••••-••••-••••-••••'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(credential.key, `${order.id}-key`)}
                          aria-label="Copiar clave"
                          className="shrink-0 text-emerald-400 hover:text-emerald-300"
                        >
                          {copiedKey === `${order.id}-key` ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[11px] text-emerald-200/80">{credential.note}</p>
                  </div>
                ) : (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>
                      Tu pago está en revisión. Pulsa <strong>&quot;Simular entrega&quot;</strong> arriba
                      para previsualizar cómo aparece tu credencial o clave digital una vez aprobada.
                    </span>
                  </div>
                )}

                {/* Acción de soporte / reposición */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    ¿Tuviste un inconveniente con tu acceso?
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReportProblem(order)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/15 transition-colors"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Reportar problema / Solicitar reposición
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
