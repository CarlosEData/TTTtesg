import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { CartModal } from './components/CartModal';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { TabelaMedidas } from './pages/TabelaMedidas';
import { FreteTrocas } from './pages/FreteTrocas';
import { DuvidasFrequentes } from './pages/DuvidasFrequentes';
import { PoliticaPrivacidade } from './pages/PoliticaPrivacidade';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { CartProvider } from './hooks/useCart';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-black-pure text-white">
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Public Routes */}
            <Route path="/*" element={
              <>
                <Header />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/catalogo" element={<Catalog />} />
                    <Route path="/produto/:id" element={<ProductDetail />} />
                    <Route path="/new-arrivals" element={<Catalog />} />
                    <Route path="/sale" element={<Catalog />} />
                    <Route path="/tabela-medidas" element={<TabelaMedidas />} />
                    <Route path="/frete-trocas" element={<FreteTrocas />} />
                    <Route path="/duvidas-frequentes" element={<DuvidasFrequentes />} />
                    <Route path="/politica-privacidade" element={<PoliticaPrivacidade />} />
                  </Routes>
                </main>
                <Footer />
                <CartModal />
              </>
            } />
          </Routes>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1f2937',
                color: '#ffffff',
                border: '1px solid #374151'
              }
            }}
          />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;