import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shirt, Zap, Footprints, Watch, Package, ShoppingBag } from 'lucide-react';
import { api, Category } from '../lib/supabase';

export function Collections() {
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.categories.getAll();
      const activeCategories = data.filter(cat => cat.is_active);
      setCategories(activeCategories);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Icon mapping for categories
  const getIconForCategory = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes('camisa') || name.includes('blusa')) return Shirt;
    if (name.includes('calça') || name.includes('short')) return Zap;
    if (name.includes('tênis') || name.includes('sapato')) return Footprints;
    if (name.includes('acessório') || name.includes('relógio')) return Watch;
    if (name.includes('conjunto') || name.includes('kit')) return Package;
    if (name.includes('moletom') || name.includes('casaco')) return ShoppingBag;
    return Shirt; // Default icon
  };

  // Default image for categories without specific images
  const getImageForCategory = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes('camisa') || name.includes('blusa')) {
      return 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    if (name.includes('calça') || name.includes('short')) {
      return 'https://images.pexels.com/photos/5709664/pexels-photo-5709664.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    if (name.includes('tênis') || name.includes('sapato')) {
      return 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    if (name.includes('acessório') || name.includes('relógio')) {
      return 'https://images.pexels.com/photos/5480696/pexels-photo-5480696.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    if (name.includes('conjunto') || name.includes('kit')) {
      return 'https://images.pexels.com/photos/5709663/pexels-photo-5709663.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    if (name.includes('moletom') || name.includes('casaco')) {
      return 'https://images.pexels.com/photos/8532610/pexels-photo-8532610.jpeg?auto=compress&cs=tinysrgb&w=800';
    }
    return 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800';
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center py-16">
            <div className="text-white font-aquino">CARREGANDO CATEGORIAS...</div>
          </div>
        </div>
      </section>
    );
  }

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-white font-black text-4xl md:text-5xl mb-6 font-lean-forward">
            CATEGORIAS
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed font-espera">
            Descubra nossas categorias exclusivas, cada uma com sua personalidade única 
            e conectada com a essência da cultura urbana brasileira.
          </p>
        </div>

        {/* Categories Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {categories.map((category, index) => {
            const IconComponent = getIconForCategory(category.name);
            const categoryImage = category.image_url || getImageForCategory(category.name);
            return (
              <div 
                key={index} 
                className="group relative bg-gray-900 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl border border-gray-800"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={categoryImage} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter-none"
                  />
                  
                  {/* Dark Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Icon */}
                  <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <IconComponent size={24} className="text-white" />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-2 mb-4">
                    <h3 className="text-white font-black text-xl font-aquino tracking-wide">
                      {category.name.toUpperCase()}
                    </h3>
                    <p className="text-gray-200 text-sm leading-relaxed font-espera">
                      {category.description || `Produtos de ${category.name.toLowerCase()}`}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Link 
                    to={`/catalogo?categoria=${category.slug}`}
                    className="inline-flex items-center justify-center bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 opacity-0 group-hover:opacity-100 font-aquino"
                  >
                    <span className="mr-2">EXPLORAR</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-2xl transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Categories Carousel - Mobile */}
        <div className="md:hidden mb-16">
          <div className="categories-carousel-container">
            <div className="categories-carousel-track">
              {categories.map((category, index) => {
                const IconComponent = getIconForCategory(category.name);
                const categoryImage = category.image_url || getImageForCategory(category.name);
                return (
                  <div 
                    key={index} 
                    className="categories-carousel-item"
                  >
                    <Link 
                      to={`/catalogo?categoria=${category.slug}`}
                      className="block group relative bg-gray-900 rounded-2xl overflow-hidden transition-all duration-300 border border-gray-800"
                    >
                      {/* Background Image */}
                      <div className="aspect-[3/4] relative overflow-hidden">
                        <img 
                          src={categoryImage} 
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-active:scale-105"
                        />
                        
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      </div>

                      {/* Content */}
                      <div className="absolute inset-0 p-4 flex flex-col justify-end">
                        {/* Icon */}
                        <div className="mb-3">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <IconComponent size={20} className="text-white" />
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="space-y-1">
                          <h3 className="text-white font-black text-lg font-aquino">
                            {category.name.toUpperCase()}
                          </h3>
                          <p className="text-gray-200 text-xs leading-relaxed font-espera">
                            {category.description || `Produtos de ${category.name.toLowerCase()}`}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/* Bottom CTA */}
        <div className="text-center">
          <Link 
            to="/catalogo" 
            className="inline-flex items-center bg-white text-black font-bold text-lg py-4 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-aquino"
          >
            <span className="mr-3">VER CATÁLOGO COMPLETO</span>
            <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}