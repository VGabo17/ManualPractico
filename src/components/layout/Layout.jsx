import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import FloatingSupport from './FloatingSupport';
import CartDrawer from '../cart/CartDrawer';
import { useApp } from '../../context/AppContext';

export default function Layout({ children }) {
  const { toast } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />
      <MobileBottomNav />
      <FloatingSupport />

      <CartDrawer />

      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-2xl animate-fade-in-up"
        >
          {toast.type === 'info' ? (
            <Info className="h-4 w-4 text-cyan-400" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
