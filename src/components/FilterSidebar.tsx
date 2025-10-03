import React, { useState } from 'react';
import { Search, Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { api, Category } from '../lib/supabase';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: any;
  onFilterChange: (filters: any) => void;
  activeFiltersCount: number;
}

export function FilterSidebar({ isOpen, onClose, filters, onFilterChange, activeFiltersCount }: FilterSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: false,
    size: false,
    color: false,
    price: true,
    material: false,
    style: false
  });

  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  React.useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.categories.getAll();
      const activeCategories = data.filter(cat => cat.is_active);
      setCategories(activeCategories);
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
    }
  };

  const brands = [
    { id: 'nike', name: 'Nike', count: 34 },
    { id: 'adidas', name: 'Adidas', count: 28 },
    { id: 'vans', name: 'Vans', count: 22 },
    { id: 'supreme', name: 'Supreme', count: 18 },
    { id: 'off-white', name: 'Off-White', count: 12 }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { id: 'preto', name: 'Preto', hex: '#000000' },
    { id: 'cinza-escuro', name: 'Cinza Escuro', hex: '#222222' },
    { id: 'cinza-medio', name: 'Cinza Médio', hex: '#333333' },
    { id: 'asfalto', name: 'Asfalto', hex: '#2F2F2F' },
    { id: 'noite', name: 'Noite', hex: '#1A1A1A' }
  ];

  const materials = ['Algodão', 'Poliéster', 'Couro Sintético', 'Denim', 'Moletom'];
  const styles = ['Oversized', 'Slim Fit', 'Vintage', 'Streetwear', 'Casual'];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    if (value.length > 2) {
      // Simulate autocomplete suggestions
      const mockSuggestions = [
        'camiseta preta oversized',
        'tênis nike air',
        'calça cargo',
        'moletom streetwear'
      ].filter(s => s.toLowerCase().includes(value.toLowerCase()));
      setSuggestions(mockSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const clearAllFilters = () => {
    onFilterChange({
      categories: [],
      brands: [],
      sizes: [],
      colors: [],
      priceRange: [0, 1000],
      materials: [],
      styles: [],
      sortBy: 'newest'
    });
    setPriceRange([0, 1000]);
    setSearchTerm('');
  };

  const applyFilters = () => {
    // Apply current filters
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`filter-overlay ${isOpen ? 'block' : 'hidden'}`} 
        onClick={onClose} 
      />
      
      {/* Sidebar */}
      <div className={`filter-sidebar ${isOpen ? 'filter-sidebar-open' : ''}`}>
        <div className="filter-header">
          <div className="filter-title font-aquino">
            <Filter size={20} />
            <span>FILTRAR PRODUTOS</span>
            {activeFiltersCount > 0 && (
              <span className="filter-count">{activeFiltersCount}</span>
            )}
          </div>
          <button className="filter-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="filter-content">
          {/* Search */}
          <div className="filter-search">
            <div className="search-input-container">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Digite o que procura..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="search-input font-espera"
              />
            </div>
            {suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="suggestion-item font-espera"
                    onClick={() => setSearchTerm(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header font-aquino"
              onClick={() => toggleSection('category')}
            >
              <span>TIPO DE PRODUTO</span>
              {expandedSections.category ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.category && (
              <div className="filter-options">
                {categories.map(category => (
                  <label key={category.id} className="filter-option">
                    <input
                      type="checkbox"
                      checked={filters.categories?.includes(category.slug) || false}
                      onChange={(e) => {
                        const newCategories = e.target.checked
                          ? [...(filters.categories || []), category.slug]
                          : (filters.categories || []).filter((c: string) => c !== category.slug);
                        onFilterChange({ ...filters, categories: newCategories });
                      }}
                    />
                    <span className="checkmark"></span>
                    <span className="option-label font-espera">{category.name}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Brand Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('brand')}
            >
              <span>MARCAS</span>
              {expandedSections.brand ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.brand && (
              <div className="filter-options">
                {brands.map(brand => (
                  <label key={brand.id} className="filter-option">
                    <input
                      type="checkbox"
                      checked={filters.brands?.includes(brand.id) || false}
                      onChange={(e) => {
                        const newBrands = e.target.checked
                          ? [...(filters.brands || []), brand.id]
                          : (filters.brands || []).filter((b: string) => b !== brand.id);
                        onFilterChange({ ...filters, brands: newBrands });
                      }}
                    />
                    <span className="checkmark"></span>
                    <span className="option-label">{brand.name}</span>
                    <span className="option-count">({brand.count})</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Size Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('size')}
            >
              <span>TAMANHO</span>
              {expandedSections.size ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.size && (
              <div className="filter-options size-options">
                {sizes.map(size => (
                  <button
                    key={size}
                    className={`size-button ${filters.sizes?.includes(size) ? 'size-button-active' : ''}`}
                    onClick={() => {
                      const newSizes = filters.sizes?.includes(size)
                        ? (filters.sizes || []).filter((s: string) => s !== size)
                        : [...(filters.sizes || []), size];
                      onFilterChange({ ...filters, sizes: newSizes });
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('color')}
            >
              <span>COR</span>
              {expandedSections.color ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.color && (
              <div className="filter-options color-options">
                {colors.map(color => (
                  <button
                    key={color.id}
                    className={`color-swatch ${filters.colors?.includes(color.id) ? 'color-swatch-active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => {
                      const newColors = filters.colors?.includes(color.id)
                        ? (filters.colors || []).filter((c: string) => c !== color.id)
                        : [...(filters.colors || []), color.id];
                      onFilterChange({ ...filters, colors: newColors });
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Price Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('price')}
            >
              <span>FAIXA DE PREÇO</span>
              {expandedSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.price && (
              <div className="filter-options">
                <div className="price-range">
                  <div className="price-inputs">
                    <input
                      type="number"
                      placeholder="Mín"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="price-input"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      placeholder="Máx"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000])}
                      className="price-input"
                    />
                  </div>
                  <div className="price-display">
                    R$ {priceRange[0]} - R$ {priceRange[1]}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Material Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('material')}
            >
              <span>MATERIAL</span>
              {expandedSections.material ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.material && (
              <div className="filter-options">
                {materials.map(material => (
                  <label key={material} className="filter-option">
                    <input
                      type="checkbox"
                      checked={filters.materials?.includes(material) || false}
                      onChange={(e) => {
                        const newMaterials = e.target.checked
                          ? [...(filters.materials || []), material]
                          : (filters.materials || []).filter((m: string) => m !== material);
                        onFilterChange({ ...filters, materials: newMaterials });
                      }}
                    />
                    <span className="checkmark"></span>
                    <span className="option-label">{material}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Style Filter */}
          <div className="filter-section">
            <button 
              className="filter-section-header"
              onClick={() => toggleSection('style')}
            >
              <span>ESTILO</span>
              {expandedSections.style ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {expandedSections.style && (
              <div className="filter-options">
                {styles.map(style => (
                  <label key={style} className="filter-option">
                    <input
                      type="checkbox"
                      checked={filters.styles?.includes(style) || false}
                      onChange={(e) => {
                        const newStyles = e.target.checked
                          ? [...(filters.styles || []), style]
                          : (filters.styles || []).filter((s: string) => s !== style);
                        onFilterChange({ ...filters, styles: newStyles });
                      }}
                    />
                    <span className="checkmark"></span>
                    <span className="option-label">{style}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filter Actions */}
        <div className="filter-actions">
          <button className="filter-button filter-button-clear font-aquino" onClick={clearAllFilters}>
            LIMPAR FILTROS
          </button>
          <button className="filter-button filter-button-apply font-aquino" onClick={applyFilters}>
            APLICAR
          </button>
        </div>
      </div>
    </>
  );
}