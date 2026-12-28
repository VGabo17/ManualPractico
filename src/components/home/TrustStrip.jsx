import React from 'react';
import { ShieldCheck, Wallet, RefreshCw, MessageSquare } from 'lucide-react';
import { TRUST_ITEMS } from '../../data/siteConfig';

const ICONS = { ShieldCheck, Wallet, RefreshCw, MessageSquare };

const ACCENT_STYLES = {
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
  blue: 'bg-blue-600/15 text-blue-400 border-blue-500/25',
};

export default function TrustStrip() {
  return (
    <section className="border-b border-[var(--border-color)] bg-[var(--bg-surface)]/50">
      <div className="mp-container py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = ICONS[item.icon] || ShieldCheck;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    ACCENT_STYLES[item.accent] || ACCENT_STYLES.blue
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
