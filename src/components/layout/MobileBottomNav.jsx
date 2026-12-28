import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Store, BookOpen, Calculator, ShieldCheck } from 'lucide-react';

const ITEMS = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/catalogo', label: 'Catálogo', icon: Store },
  { to: '/guias', label: 'Guías', icon: BookOpen },
  { to: '/herramientas', label: 'Tools', icon: Calculator },
  { to: '/boveda', label: 'Bóveda', icon: ShieldCheck },
];

export default function MobileBottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 backdrop-blur-xl lg:hidden"
      aria-label="Navegación móvil inferior"
    >
      <div className="grid grid-cols-5">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-cyan-400' : 'text-[var(--text-muted)]'
              }`
            }
          >
            <Icon className="h-4.5 w-4.5" size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
