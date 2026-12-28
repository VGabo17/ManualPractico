import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Guides from './pages/Guides';
import GuideDetail from './pages/GuideDetail';
import Tools from './pages/Tools';
import Vault from './pages/Vault';
import Contact from './pages/Contact';
import About from './pages/About';
import ReturnsPolicy from './pages/ReturnsPolicy';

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
            <Route path="/guias" element={<Guides />} />
            <Route path="/guias/:slug" element={<GuideDetail />} />
            <Route path="/herramientas" element={<Tools />} />

            {/* Fase 4 */}
            <Route path="/boveda" element={<Vault />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/quienes-somos" element={<About />} />
            <Route path="/politica-de-devoluciones" element={<ReturnsPolicy />} />

            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
