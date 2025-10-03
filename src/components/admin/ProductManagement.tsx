import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { api, Product, Category } from '../../lib/supabase';
import { ProductForm } from './ProductForm';
import toast from 'react-hot-toast';

export function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 10;

  useEffect(() => {
    loadData();
  }, [currentPage, searchTerm, selectedCategory]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsResult, categoriesResult] = await Promise.all([
        api.products.getAll({
          search: searchTerm || undefined,
          category_id: selectedCategory || undefined,
          limit: itemsPerPage,
          offset: (currentPage - 1) * itemsPerPage
        }),
        api.categories.getAll()
      ]);

      setProducts(productsResult.data);
      setTotalCount(productsResult.count);
      setCategories(categoriesResult);
    } catch (error: any) {
      toast.error('Erro ao carregar produtos');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;

    try {
      await api.products.delete(id);
      toast.success('Produto excluído com sucesso!');
      loadData();
    } catch (error: any) {
      toast.error('Erro ao excluir produto');
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      await api.products.update(product.id, { is_active: !product.is_active });
      toast.success(`Produto ${product.is_active ? 'desativado' : 'ativado'} com sucesso!`);
      loadData();
    } catch (error: any) {
      toast.error('Erro ao atualizar produto');
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingProduct(null);
    loadData();
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  if (showForm) {
    return (
      <ProductForm
        product={editingProduct}
        categories={categories}
        onSuccess={handleFormSuccess}
        onCancel={() => {
          setShowForm(false);
          setEditingProduct(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-white font-black text-2xl font-lean-forward">
            GERENCIAR PRODUTOS
          </h1>
          <p className="text-gray-400 font-espera">
            {totalCount} produtos encontrados
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all flex items-center space-x-2 font-aquino"
        >
          <Plus size={20} />
          <span>NOVO PRODUTO</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
          >
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
              setCurrentPage(1);
            }}
            className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino"
          >
            LIMPAR FILTROS
          </button>
        </div>
      </div>

      {/* Products Table */}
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
          <div className="overflow-x-auto admin-table">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-800 border-b border-gray-700">
                <tr>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">PRODUTO</th>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">CATEGORIA</th>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">PREÇO</th>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">ESTOQUE</th>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">STATUS</th>
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 text-white font-bold font-aquino text-sm lg:text-base">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <div className="flex items-center space-x-4">
                        {product.images.length > 0 && (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-8 h-8 lg:w-12 lg:h-12 object-cover rounded-lg"
                          />
                        )}
                        <div>
                          <div className="text-white font-bold font-aquino text-sm lg:text-base">{product.name}</div>
                          <div className="text-gray-400 text-xs lg:text-sm font-espera">
                            {product.description.substring(0, 50)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <span className="text-gray-300 font-espera text-sm lg:text-base">
                        {product.category?.name}
                      </span>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <div className="text-white font-bold font-espera text-sm lg:text-base">
                        R$ {product.price.toFixed(2)}
                      </div>
                      {product.original_price && (
                        <div className="text-gray-500 text-xs lg:text-sm line-through font-espera">
                          R$ {product.original_price.toFixed(2)}
                        </div>
                      )}
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <span className={`font-espera text-sm lg:text-base ${product.stock_quantity > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {product.stock_quantity}
                      </span>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${product.is_active ? 'bg-green-400' : 'bg-red-400'}`} />
                        <span className={`text-xs lg:text-sm font-espera ${product.is_active ? 'text-green-400' : 'text-red-400'}`}>
                          {product.is_active ? 'Ativo' : 'Inativo'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleToggleActive(product)}
                          className="p-1 lg:p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                          title={product.is_active ? 'Desativar' : 'Ativar'}
                        >
                          {product.is_active ? (
                            <EyeOff size={14} className="lg:w-4 lg:h-4 text-gray-300" />
                          ) : (
                            <Eye size={14} className="lg:w-4 lg:h-4 text-gray-300" />
                          )}
                        </button>
                        <button
                          onClick={() => {
                            setEditingProduct(product);
                            setShowForm(true);
                          }}
                          className="p-1 lg:p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit size={14} className="lg:w-4 lg:h-4 text-white" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1 lg:p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={14} className="lg:w-4 lg:h-4 text-white" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-gray-400 font-espera">
            Página {currentPage} de {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed font-aquino"
            >
              ANTERIOR
            </button>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed font-aquino"
            >
              PRÓXIMA
            </button>
          </div>
        </div>
      )}
    </div>
  );
}