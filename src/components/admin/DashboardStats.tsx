import React, { useState, useEffect } from 'react';
import { Package, FolderOpen, Image, Star, TrendingUp, Users } from 'lucide-react';
import { api } from '../../lib/supabase';

interface Stats {
  totalProducts: number;
  activeProducts: number;
  totalCategories: number;
  featuredProducts: number;
  heroImages: number;
  outOfStock: number;
}

export function DashboardStats() {
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    activeProducts: 0,
    totalCategories: 0,
    featuredProducts: 0,
    heroImages: 0,
    outOfStock: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [products, categories, heroImages] = await Promise.all([
        api.products.getAll(),
        api.categories.getAll(),
        api.heroImages.getAll()
      ]);

      const activeProducts = products.data.filter(p => p.is_active).length;
      const featuredProducts = products.data.filter(p => p.is_featured).length;
      const outOfStock = products.data.filter(p => p.stock_quantity === 0).length;

      setStats({
        totalProducts: products.data.length,
        activeProducts,
        totalCategories: categories.length,
        featuredProducts,
        heroImages: heroImages.length,
        outOfStock
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total de Produtos',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-600',
      textColor: 'text-blue-100'
    },
    {
      title: 'Produtos Ativos',
      value: stats.activeProducts,
      icon: TrendingUp,
      color: 'bg-green-600',
      textColor: 'text-green-100'
    },
    {
      title: 'Categorias',
      value: stats.totalCategories,
      icon: FolderOpen,
      color: 'bg-purple-600',
      textColor: 'text-purple-100'
    },
    {
      title: 'Produtos em Destaque',
      value: stats.featuredProducts,
      icon: Star,
      color: 'bg-yellow-600',
      textColor: 'text-yellow-100'
    },
    {
      title: 'Imagens do Banner',
      value: stats.heroImages,
      icon: Image,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-100'
    },
    {
      title: 'Produtos Esgotados',
      value: stats.outOfStock,
      icon: Users,
      color: 'bg-red-600',
      textColor: 'text-red-100'
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white font-aquino">CARREGANDO ESTATÍSTICAS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
        <h1 className="text-white font-black text-3xl mb-4 font-lean-forward">
          BEM-VINDO AO PAINEL ADMINISTRATIVO
        </h1>
        <p className="text-gray-300 text-lg font-espera">
          Gerencie todos os aspectos da Twenty Two Imports de forma simples e eficiente.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-aquino mb-1">
                    {card.title.toUpperCase()}
                  </p>
                  <p className="text-white text-3xl font-black font-lean-forward">
                    {card.value}
                  </p>
                </div>
                <div className={`${card.color} p-3 rounded-xl`}>
                  <Icon size={24} className={card.textColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
        <h2 className="text-white font-bold text-xl mb-6 font-aquino">
          AÇÕES RÁPIDAS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all font-aquino">
            NOVO PRODUTO
          </button>
          <button className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino">
            NOVA CATEGORIA
          </button>
          <button className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino">
            GERENCIAR BANNER
          </button>
          <button className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino">
            VER SITE
          </button>
        </div>
      </div>
    </div>
  );
}