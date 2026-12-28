import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { CURRENCIES } from '../data/rates';
import { useExchangeRates } from '../hooks/useExchangeRates';

const STORAGE_KEYS = {
  theme: 'mp_theme',
  currency: 'mp_currency',
  cart: 'mp_cart',
  favorites: 'mp_favorite_guides',
  orders: 'mp_orders',
  tickets: 'mp_tickets',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.theme, 'dark'));
  const [currency, setCurrency] = useState(() => readStorage(STORAGE_KEYS.currency, 'USD'));
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favoriteGuides, setFavoriteGuides] = useState(() =>
    readStorage(STORAGE_KEYS.favorites, [])
  );
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));
  const [tickets, setTickets] = useState(() => readStorage(STORAGE_KEYS.tickets, []));
  const [toast, setToast] = useState(null);

  const exchange = useExchangeRates();

  // Aplicar tema claro/oscuro al elemento html
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => writeStorage(STORAGE_KEYS.currency, currency), [currency]);
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.favorites, favoriteGuides), [favoriteGuides]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.tickets, tickets), [tickets]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const currentCurrencyMeta = useMemo(
    () => CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0],
    [currency]
  );

  const convertPrice = useCallback(
    (priceUsd, targetCode = currency) => {
      const rate = exchange.rates[targetCode] ?? 1;
      return Number(priceUsd || 0) * rate;
    },
    [currency, exchange.rates]
  );

  const formatPrice = useCallback(
    (priceUsd, targetCode = currency) => {
      const meta = CURRENCIES.find((c) => c.code === targetCode) || CURRENCIES[0];
      const converted = convertPrice(priceUsd, targetCode);

      if (targetCode === 'USD') {
        return `$${converted.toFixed(2)}`;
      }
      if (targetCode === 'USDT') {
        return `${converted.toFixed(2)} USDT`;
      }
      if (targetCode === 'VES') {
        return `Bs. ${converted.toLocaleString('es-VE', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      }
      if (targetCode === 'COP') {
        return `COP ${Math.round(converted).toLocaleString('es-CO')}`;
      }
      if (targetCode === 'BRL') {
        return `R$ ${converted.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      }
      return `${meta.symbol} ${converted.toFixed(meta.decimals)}`;
    },
    [currency, convertPrice]
  );

  const addToCart = useCallback(
    (product, variant, quantity = 1) => {
      const key = `${product.id}__${variant.duration}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            duration: variant.duration,
            durationLabel: variant.label,
            priceUsd: variant.priceUsd,
            quantity,
          },
        ];
      });
      showToast(`${product.name} (${variant.label}) agregado al carrito`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotalUsd = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0),
    [cart]
  );

  const toggleFavoriteGuide = useCallback(
    (slug) => {
      setFavoriteGuides((prev) => {
        const exists = prev.includes(slug);
        showToast(
          exists ? 'Guía quitada de Favoritas' : 'Guía guardada en Favoritas',
          exists ? 'info' : 'success'
        );
        return exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      });
    },
    [showToast]
  );

  const createOrder = useCallback((orderData) => {
    const folio = `MP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: folio,
      createdAt: new Date().toISOString(),
      status: 'En verificación',
      ...orderData,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const addTicket = useCallback((ticketData) => {
    const id = `TK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket = {
      id,
      createdAt: new Date().toISOString(),
      status: 'Abierto',
      ...ticketData,
    };
    setTickets((prev) => [newTicket, ...prev]);
    return newTicket;
  }, []);

  const value = {
    theme,
    toggleTheme,
    currency,
    setCurrency,
    currentCurrencyMeta,
    exchange,
    convertPrice,
    formatPrice,
    cart,
    cartCount,
    cartTotalUsd,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    favoriteGuides,
    toggleFavoriteGuide,
    orders,
    setOrders,
    createOrder,
    tickets,
    addTicket,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}
