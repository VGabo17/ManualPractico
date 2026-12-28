import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, Bookmark, Trash2, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NICHES = [
  'IA y tecnología',
  'Diseño y creación',
  'E-commerce / Ventas',
  'Educación / Productividad',
  'Streaming y entretenimiento',
];

const FORMATS = [
  'Reel / TikTok 30s',
  'Carrusel educativo',
  'Video YouTube / Short',
  'Historia / Anuncio',
];

const HOOKS_STORAGE_KEY = 'mp_saved_hooks';

function buildHooks(niche, topic, format) {
  const cleanTopic = topic.trim() || 'tus herramientas digitales';
  return [
    `Si todavía pierdes tiempo con ${cleanTopic}, mira este atajo de ${niche} que casi nadie aplica (${format}).`,
    `Probé 3 formas distintas de mejorar ${cleanTopic} y solo una me funcionó sin gastar de más.`,
    `No compres nada relacionado con ${cleanTopic} antes de revisar estos 3 puntos clave.`,
    `El error más común al empezar con ${cleanTopic} en ${niche} (y cómo corregirlo en 5 minutos).`,
    `Así pasé de improvisar ${cleanTopic} a tener un flujo profesional listo para ${format}.`,
    `Guarda esto: 3 pasos simples para dominar ${cleanTopic} desde cero en Latinoamérica.`,
  ];
}

export default function HookGenerator() {
  const { showToast } = useApp();
  const [niche, setNiche] = useState(NICHES[0]);
  const [format, setFormat] = useState(FORMATS[0]);
  const [topic, setTopic] = useState('pagar IA sin tarjeta internacional');
  const [hooks, setHooks] = useState(() =>
    buildHooks(NICHES[0], 'pagar IA sin tarjeta internacional', FORMATS[0])
  );
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [savedHooks, setSavedHooks] = useState(() => {
    try {
      const raw = window.localStorage.getItem(HOOKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(HOOKS_STORAGE_KEY, JSON.stringify(savedHooks));
    } catch {
      // ignorar si localStorage falla
    }
  }, [savedHooks]);

  const handleGenerate = (e) => {
    e?.preventDefault();
    const generated = buildHooks(niche, topic, format);
    // Rotar orden ligeramente para dar variedad en cada clic
    setHooks([...generated].sort(() => Math.random() - 0.5));
    showToast('6 nuevos ganchos generados');
  };

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedIdx(key);
    showToast('Gancho copiado al portapapeles');
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  const handleSave = (text) => {
    if (savedHooks.some((item) => item.text === text)) {
      showToast('Este gancho ya estaba guardado', 'info');
      return;
    }
    setSavedHooks((prev) => [
      { id: Date.now(), text, niche, format },
      ...prev,
    ]);
    showToast('Gancho guardado en tu lista');
  };

  const handleDeleteSaved = (id) => {
    setSavedHooks((prev) => prev.filter((item) => item.id !== id));
    showToast('Gancho eliminado', 'info');
  };

  return (
    <section className="mp-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/15 text-cyan-400">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
            Generador de Ganchos Virales
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Plantillas inteligentes 100% locales por nicho, tema y formato (sin API externa).
          </p>
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={handleGenerate} className="mt-6 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-4">
          <label htmlFor="hook-niche" className="block text-xs font-medium text-[var(--text-secondary)]">
            Nicho
          </label>
          <select
            id="hook-niche"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
          >
            {NICHES.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="hook-format" className="block text-xs font-medium text-[var(--text-secondary)]">
            Formato
          </label>
          <select
            id="hook-format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
          >
            {FORMATS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5">
          <label htmlFor="hook-topic" className="block text-xs font-medium text-[var(--text-secondary)]">
            Tema principal
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="hook-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Ej. diseñar en Canva en 5 minutos"
              className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
            />
            <button type="submit" className="mp-btn-primary shrink-0 px-4 py-2.5 text-xs">
              <RefreshCw className="h-4 w-4" />
              Generar
            </button>
          </div>
        </div>
      </form>

      {/* Resultados */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {hooks.map((text, idx) => {
          const isSaved = savedHooks.some((s) => s.text === text);
          const key = `gen-${idx}`;
          return (
            <div
              key={`${idx}-${text.slice(0, 12)}`}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-4"
            >
              <p className="text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                “{text}”
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-color)] pt-3">
                <button
                  type="button"
                  onClick={() => handleCopy(text, key)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/15 px-3 py-1.5 text-xs font-semibold text-blue-400 hover:bg-blue-600/25 transition-colors"
                >
                  {copiedIdx === key ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedIdx === key ? 'Copiado' : 'Copiar gancho'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(text)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSaved
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                      : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-cyan-500/50'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Guardado' : 'Guardar'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ganchos guardados */}
      {savedHooks.length > 0 && (
        <div className="mt-8 border-t border-[var(--border-color)] pt-6">
          <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
            Tus ganchos guardados ({savedHooks.length})
          </h3>
          <ul className="mt-3 space-y-2.5">
            {savedHooks.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[var(--text-primary)]">“{item.text}”</p>
                  <span className="mt-1 inline-block text-[10px] text-[var(--text-muted)]">
                    {item.niche} · {item.format}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.text, `saved-${item.id}`)}
                    aria-label="Copiar gancho guardado"
                    className="rounded-lg border border-[var(--border-strong)] p-1.5 text-[var(--text-secondary)] hover:text-cyan-400"
                  >
                    {copiedIdx === `saved-${item.id}` ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    aria-label="Eliminar gancho guardado"
                    className="rounded-lg border border-[var(--border-strong)] p-1.5 text-[var(--text-muted)] hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
