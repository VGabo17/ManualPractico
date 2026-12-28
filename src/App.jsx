import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import PhasePlaceholder from './pages/PhasePlaceholder';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Fase 2 */}
            <Route
              path="/catalogo"
              element={
                <PhasePlaceholder
                  title="Catálogo filtrable"
                  phase="Fase 2"
                  description="Buscador en tiempo real, filtros por categoría, país/moneda y orden por precio."
                />
              }
            />
            <Route
              path="/pais/venezuela"
              element={
                <PhasePlaceholder
                  title="Tienda Venezuela (BCV)"
                  phase="Fase 2"
                  description="Catálogo filtrado con precios en bolívares a tasa oficial BCV y Pago Móvil."
                />
              }
            />
            <Route
              path="/producto/:slug"
              element={
                <PhasePlaceholder
                  title="Ficha de producto"
                  phase="Fase 2"
                  description="Selector de variante/duración, qué incluye, requisitos, FAQ y compra directa."
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <PhasePlaceholder
                  title="Checkout multimoneda"
                  phase="Fase 2"
                  description="Pago Móvil BCV, Binance Pay, Wally, PayPal, Zelle, Bre-B y PIX con comprobante local."
                />
              }
            />

            {/* Fase 3 */}
            <Route
              path="/guias"
              element={
                <PhasePlaceholder
                  title="Centro de guías gratuitas"
                  phase="Fase 3"
                  description="Más de 12 guías SEO paso a paso con buscador, categorías y Favoritas."
                />
              }
            />
            <Route
              path="/guias/:slug"
              element={
                <PhasePlaceholder
                  title="Detalle de guía"
                  phase="Fase 3"
                  description="Estructura paso a paso, tablas comparativas y producto recomendado."
                />
              }
            />
            <Route
              path="/herramientas"
              element={
                <PhasePlaceholder
                  title="Suite de herramientas gratuitas"
                  phase="Fase 3"
                  description="Calculadora Multimoneda BCV/PayPal y Generador de Ganchos Virales completo."
                />
              }
            />

            {/* Fase 4 */}
            <Route
              path="/boveda"
              element={
                <PhasePlaceholder
                  title="Mi Bóveda digital"
                  phase="Fase 4"
                  description="Historial de pedidos simulados, estados, credenciales y solicitud de reposición."
                />
              }
            />
            <Route
              path="/contacto"
              element={
                <PhasePlaceholder
                  title="Centro de Soporte"
                  phase="Fase 4"
                  description="Canales rápidos, formulario de tickets en localStorage y chat Manu IA."
                />
              }
            />
            <Route
              path="/quienes-somos"
              element={
                <PhasePlaceholder
                  title="Quiénes somos"
                  phase="Fase 4"
                  description="Proceso de verificación en 3 pasos y perfiles oficiales antifraude."
                />
              }
            />
            <Route
              path="/politica-de-devoluciones"
              element={
                <PhasePlaceholder
                  title="Política de garantía y reposición"
                  phase="Fase 4"
                  description="Condiciones claras de corrección o reposición (sin reembolsos en dinero)."
                />
              }
            />

            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
