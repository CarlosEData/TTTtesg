import React, { useState, useEffect } from 'react';
import { Star, StarOff, Search } from 'lucide-react';
import { api, Product, Category } from '../../lib/supabase';
import toast from 'react-hot-toast';

export function FeaturedManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showOnlyFeatured, setShowOnlyFeatured] = useState(false);

  useEffect(() => {
    loadData();
  }, [searchTerm, selectedCategory, showOnlyFeatured]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsResult, categoriesResult] = await Promise.all([
        api.products.getAll({
          search: searchTerm || undefined,
          category_id: selectedCategory || undefined,
          is_featured: showOnlyFeatured ? true : undefined,
          is_active: true
        }),
        api.categories.getAll()
      ]);

      setProducts(productsResult.data);
      setCategories(categoriesResult);
    } catch (error: any) {
      toast.error('Erro ao carregar produtos');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFeatured = async (product: Product) => {
    try {
      await api.products.update(product.id, { is_featured: !product.is_featured });
      toast.success(
        `Produto ${product.is_featured ? 'removido dos' : 'adicionado aos'} destaques!`
      );
      loadData();
    } catch (error: any) {
      toast.error('Erro ao atualizar produto');
    }
  };

  const featuredCount = products.filter(p => p.is_featured).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-white font-black text-2xl font-lean-forward">
          PRODUTOS MAIS VENDIDOS
        </h1>
        <p className="text-gray-400 font-espera">
          {featuredCount} produtos em destaque
        </p>
      </div>

      {/* Info Card */}
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-2xl p-6">
        <div className="flex items-center space-x-3 mb-3">
          <Star size={24} className="text-yellow-400" />
          <h3 className="text-yellow-300 font-bold font-aquino">
            SOBRE OS PRODUTOS EM DESTAQUE
          </h3>
        </div>
        <p className="text-yellow-200 font-espera">
          Os produtos marcados como "em destaque" aparecerão na seção "Produtos Mais Vendidos" 
          da página inicial. Recomendamos manter entre 6-12 produtos em destaque para melhor 
          experiência do usuário.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
          >
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Featured Filter */}
          <label className="flex items-center space-x-3 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3">
            <input
              type="checkbox"
              checked={showOnlyFeatured}
              onChange={(e) => setShowOnlyFeatured(e.target.checked)}
              className="w-5 h-5 text-yellow-400 bg-gray-700 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
            />
            <span className="text-white font-aquino">APENAS EM DESTAQUE</span>
          </label>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
              setShowOnlyFeatured(false);
            }}
            className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino"
          >
            LIMPAR FILTROS
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="text-white font-aquino">CARREGANDO PRODUTOS...</div>
          </div>
        ) : products.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-gray-400 font-espera">Nenhum produto encontrado</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {products.map((product) => (
              <div
                key={product.id}
                className={`bg-gray-800 rounded-lg p-4 border transition-all ${
                  product.is_featured
                    ? 'border-yellow-400 bg-yellow-900/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {/* Product Image */}
                <div className="relative mb-4">
                  {product.images.length > 0 && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  )}
                  
                  {/* Featured Badge */}
                  {product.is_featured && (
                    <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-1 rounded-lg flex items-center space-x-1">
                      <Star size={14} />
                      <span className="text-xs font-bold font-aquino">DESTAQUE</span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="text-white font-bold font-aquino">{product.name}</h3>
                    <p className="text-gray-400 text-sm font-espera">
                      {product.category?.name}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold font-espera">
                        R$ {product.price.toFixed(2)}
                      </div>
                      {product.original_price && (
                        <div className="text-gray-500 text-sm line-through font-espera">
                          R$ {product.original_price.toFixed(2)}
                        </div>
                      )}
                    </div>

                    <div className="text-gray-400 text-sm font-espera">
                      Estoque: {product.stock_quantity}
                    </div>
                  </div>

                  {/* Toggle Button */}
                  <button
                    onClick={() => toggleFeatured(product)}
                    className={`w-full py-3 px-4 rounded-lg font-bold transition-all flex items-center justify-center space-x-2 font-aquino ${
                      product.is_featured
                        ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                        : 'bg-gray-700 text-white hover:bg-gray-600 border border-gray-600'
                    }`}
                  >
                    {product.is_featured ? (
                      <>
                        <StarOff size={16} />
                        <span>REMOVER DESTAQUE</span>
                      </>
                    ) : (
                      <>
                        <Star size={16} />
                        <span>ADICIONAR DESTAQUE</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}