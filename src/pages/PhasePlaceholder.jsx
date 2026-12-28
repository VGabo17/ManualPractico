import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';

export default function PhasePlaceholder({ title, phase, description }) {
  return (
    <section className="mp-container py-20">
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-cyan-400">
          <Construction className="h-6 w-6" />
        </div>
        <span className="mt-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-400">
          Programado para {phase}
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-[var(--text-primary)]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {description}
        </p>
        <Link to="/" className="mp-btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
