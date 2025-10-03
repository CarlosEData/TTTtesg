import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FolderOpen, 
  Image, 
  Star, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { api } from '../lib/supabase';
import { ProductManagement } from '../components/admin/ProductManagement';
import { CategoryManagement } from '../components/admin/CategoryManagement';
import { HeroManagement } from '../components/admin/HeroManagement';
import { FeaturedManagement } from '../components/admin/FeaturedManagement';
import { DashboardStats } from '../components/admin/DashboardStats';
import toast from 'react-hot-toast';

type ActiveTab = 'dashboard' | 'products' | 'categories' | 'hero' | 'featured';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const isAdmin = await api.auth.isAdmin();
      if (!isAdmin) {
        navigate('/admin/login');
        return;
      }
    } catch (error) {
      navigate('/admin/login');
      return;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await api.auth.signOut();
      toast.success('Logout realizado com sucesso!');
      navigate('/admin/login');
    } catch (error: any) {
      toast.error('Erro ao fazer logout');
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Produtos', icon: Package },
    { id: 'categories', label: 'Categorias', icon: FolderOpen },
    { id: 'hero', label: 'Banner Principal', icon: Image },
    { id: 'featured', label: 'Mais Vendidos', icon: Star },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl font-aquino">CARREGANDO...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden admin-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out admin-sidebar
        ${isSidebarOpen ? 'translate-x-0 open' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 lg:p-6 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <img 
                src="/logo.png" 
                alt="Twenty Two Imports" 
                className="h-6 lg:h-8 w-auto"
              />
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>
            <h1 className="text-white font-bold text-xs lg:text-sm mt-2 font-aquino">
              PAINEL ADMIN
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-2 lg:p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActiveTab(item.id as ActiveTab);
                        setIsSidebarOpen(false);
                      }}
                      className={`
                        w-full flex items-center space-x-2 lg:space-x-3 px-2 lg:px-4 py-2 lg:py-3 rounded-lg transition-all font-aquino text-sm lg:text-base admin-button
                        ${activeTab === item.id 
                          ? 'bg-white text-black' 
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }
                      `}
                    >
                      <Icon size={16} className="lg:w-5 lg:h-5" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-2 lg:p-4 border-t border-gray-800">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center space-x-2 lg:space-x-3 px-2 lg:px-4 py-2 lg:py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-all font-aquino text-sm lg:text-base admin-button"
            >
              <LogOut size={16} className="lg:w-5 lg:h-5" />
              <span>SAIR</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-gray-900 border-b border-gray-800 px-4 lg:px-6 py-3 lg:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <Menu size={24} />
              </button>
              <h2 className="text-white font-bold text-lg lg:text-xl font-lean-forward">
                {menuItems.find(item => item.id === activeTab)?.label.toUpperCase()}
              </h2>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {activeTab === 'dashboard' && <DashboardStats />}
          {activeTab === 'products' && <ProductManagement />}
          {activeTab === 'categories' && <CategoryManagement />}
          {activeTab === 'hero' && <HeroManagement />}
          {activeTab === 'featured' && <FeaturedManagement />}
        </main>
      </div>
    </div>
  );
}