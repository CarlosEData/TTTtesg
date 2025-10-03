import React, { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { api, Product, Category } from '../lib/supabase';
import { useSearchParams } from 'react-router-dom';

export function Catalog() {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    sizes: [],
    colors: [],
    priceRange: [0, 1000],
    materials: [],
    styles: [],
    sortBy: 'newest'
  });
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  React.useEffect(() => {
    loadData();
  }, [searchTerm]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsResult, categoriesResult] = await Promise.all([
        api.products.getAll({
          search: searchTerm || undefined,
          is_active: true
        }),
        api.categories.getAll()
      ]);
      
      setProducts(productsResult.data);
      setCategories(categoriesResult);
    } catch (error) {
      console.error('Error loading catalog data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const activeFiltersCount = useMemo(() => {
    return (
      filters.categories.length +
      filters.brands.length +
      filters.sizes.length +
      filters.colors.length +
      filters.materials.length +
      filters.styles.length +
      (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0)
    );
  }, [filters]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Apply filters
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.includes(product.category?.slug || '')
      );
    }

    // Apply search filter
    if (searchTerm.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter from URL
    const urlParams = new URLSearchParams(window.location.search);
    const categorySlug = urlParams.get('categoria');
    if (categorySlug) {
      filtered = filtered.filter(product => 
        product.category?.slug === categorySlug
      );
    }

    // Price filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Sort products
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'popularity':
        filtered.sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0));
        break;
      default:
        // Keep original order (newest)
        break;
    }

    return filtered;
  }, [products, filters, searchTerm]);

  if (isLoading) {
    return (
      <div className="catalog-page">
        <div className="catalog-container">
          <div className="catalog-main">
            <div className="text-center py-16">
              <div className="text-white font-aquino">CARREGANDO CATÁLOGO...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="catalog-container">
        {/* Filter Sidebar */}
        <FilterSidebar
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          filters={filters}
          onFilterChange={setFilters}
          activeFiltersCount={activeFiltersCount}
        />

        {/* Main Content */}
        <div className="catalog-main">
          {/* Header */}
          <div className="catalog-header">
            <div className="catalog-header-content">
              <div className="catalog-title-section">
                <h1 className="catalog-title font-lean-forward">CATÁLOGO COMPLETO</h1>
                <p className="catalog-subtitle font-espera">
                  Descubra toda nossa coleção de streetwear autêntico
                </p>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="catalog-toolbar">
            <div className="toolbar-left">
              <button 
                className="filter-toggle font-aquino"
                onClick={() => setIsFilterOpen(true)}
              >
                <Filter size={18} />
                <span>FILTROS</span>
                {activeFiltersCount > 0 && (
                  <span className="filter-badge">{activeFiltersCount}</span>
                )}
              </button>
            </div>

            <div className="toolbar-right">
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                className="sort-select font-aquino"
              >
                <option value="newest">Novos</option>
                <option value="price-low">Menor Preço</option>
                <option value="price-high">Maior Preço</option>
                <option value="name">A-Z</option>
                <option value="popularity">Populares</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="catalog-products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <h3 className="font-aquino">Ops! Nenhum produto encontrado</h3>
              <p className="font-espera">Tente ajustar os filtros ou buscar por outros termos. Nossa coleção está sempre crescendo!</p>
              <button
                onClick={() => setFilters({
                  categories: [],
                  brands: [],
                  sizes: [],
                  colors: [],
                  priceRange: [0, 1000],
                  materials: [],
                  styles: [],
                  sortBy: 'newest'
                })}
                className="clear-filters-button font-aquino"
              >
                VER TODOS OS PRODUTOS
              </button>
            </div>
          )}

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <div className="load-more-section">
              <button className="load-more-button font-aquino">
                VER MAIS PRODUTOS
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}