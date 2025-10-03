import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, ChevronDown, Search } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { api, Category } from '../lib/supabase';

export function Header() {
  const { getTotalItems, toggleCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.categories.getAll();
      // Filtrar apenas categorias ativas
      const activeCategories = data.filter(cat => cat.is_active);
      setCategories(activeCategories);
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      const searchUrl = `/catalogo?search=${encodeURIComponent(searchTerm)}`;
      window.location.href = searchUrl;
      setIsSearchOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <img 
            src="/logo.png" 
            alt="Twenty Two Imports" 
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            HOME
          </Link>
          
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setActiveDropdown('catalogo')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link to="/catalogo" className="nav-link dropdown-trigger font-aquino">
              CATÁLOGO <ChevronDown size={16} />
            </Link>
            {activeDropdown === 'catalogo' && (
              <div className="dropdown-menu">
                {categories.length > 0 ? (
                  <div className="dropdown-section">
                    <h4 className="font-aquino">CATEGORIAS</h4>
                    {categories.map(category => (
                      <Link 
                        key={category.id} 
                        to={`/catalogo?categoria=${category.slug}`} 
                        className="dropdown-link font-espera"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="dropdown-section">
                    <p className="text-gray-400 font-espera">Carregando categorias...</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <Link to="/sobre" className="nav-link">
            SOBRE NÓS
          </Link>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          {/* Search */}
          <div className="search-container">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="Buscar produtos, marcas, estilos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input-header font-espera"
                  autoFocus
                  onBlur={() => {
                    setTimeout(() => setIsSearchOpen(false), 200);
                  }}
                />
                <button type="submit" className="search-submit">
                  <Search size={16} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="header-action search-toggle"
              >
                <Search size={20} />
              </button>
            )}
          </div>

          <button
            onClick={toggleCart}
            className="header-action cart-button"
          >
            <ShoppingCart size={20} />
            {getTotalItems() > 0 && (
              <span className="cart-badge">
                {getTotalItems()}
              </span>
            )}
          </button>
          
          <button 
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <Link to="/" className="mobile-nav-link font-aquino" onClick={() => setIsMenuOpen(false)}>
            HOME
          </Link>
          <Link to="/catalogo" className="mobile-nav-link font-aquino" onClick={() => setIsMenuOpen(false)}>
            CATÁLOGO
          </Link>
          {categories.map(category => (
            <Link 
              key={category.id}
              to={`/catalogo?categoria=${category.slug}`} 
              className="mobile-nav-link font-espera pl-4" 
              onClick={() => setIsMenuOpen(false)}
            >
              {category.name}
            </Link>
          ))}
          <Link to="/sobre" className="mobile-nav-link font-aquino" onClick={() => setIsMenuOpen(false)}>
            SOBRE NÓS
          </Link>
        </div>
      )}
    </header>
  );
}