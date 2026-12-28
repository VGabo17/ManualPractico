import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import PhasePlaceholder from './pages/PhasePlaceholder';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Fase 2 */}
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/pais/venezuela" element={<Catalog countryMode="ve" />} />
            <Route path="/producto/:slug" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />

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
