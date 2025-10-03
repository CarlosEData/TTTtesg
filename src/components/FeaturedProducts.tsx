import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { api, Product } from '../lib/supabase';

export function FeaturedProducts() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const productsPerSlide = isMobile ? 2 : 4;
  const totalSlides = Math.ceil(featuredProducts.length / productsPerSlide);

  useEffect(() => {
    loadFeaturedProducts();
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const { data } = await api.products.getAll({
        is_featured: true,
        is_active: true,
        limit: 8
      });
      setFeaturedProducts(data);
    } catch (error) {
      console.error('Error loading featured products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const nextSlide = () => {
    if (isMobile && scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }
  };

  const prevSlide = () => {
    if (isMobile && scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };

  if (isLoading) {
    return (
      <section className="featured-section">
        <div className="container">
          <div className="text-center py-16">
            <div className="text-white font-aquino">CARREGANDO PRODUTOS...</div>
          </div>
        </div>
      </section>
    );
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  if (isMobile) {
    return (
      <section className="featured-section">
        <div className="container">
          {/* Mobile: Single line title without subtitle */}
          <div className="text-center mb-8">
            <h2 className="section-title text-white font-bold font-lean-forward">PRODUTOS MAIS VENDIDOS</h2>
          </div>

          {/* Mobile: Horizontal Scroll Layout */}
          <div className="mobile-carousel mb-8" ref={scrollRef}>
            <div className="mobile-carousel-track">
              {featuredProducts.map((product) => (
                <div key={product.id} className="mobile-carousel-item">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation controls for horizontal scroll */}
          <div className="flex justify-center mb-8">
            <div className="carousel-controls">
              <button onClick={prevSlide} className="carousel-button">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextSlide} className="carousel-button">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="section-cta">
            <Link to="/catalogo" className="cta-button">
              VER CATÁLOGO COMPLETO
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="featured-section">
      <div className="container">
        <div className="section-header">
          <div className="section-title-group">
            <h2 className="section-title text-white font-bold font-lean-forward">PRODUTOS MAIS VENDIDOS</h2>
            <p className="section-subtitle font-espera">
              Os produtos mais procurados direto das ruas. Peças exclusivas e limitadas 
              que definem o verdadeiro streetwear brasileiro.
            </p>
          </div>
          
          <div className="carousel-controls">
            <button 
              onClick={prevSlide}
              className="carousel-button"
              disabled={currentSlide === 0}
            >
              <ChevronLeft size={20} />
            </button>
            <span className="carousel-indicator">
              {currentSlide + 1} / {totalSlides}
            </span>
            <button 
              onClick={nextSlide}
              className="carousel-button"
              disabled={currentSlide === totalSlides - 1}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="products-carousel">
          <div 
            className="products-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="products-slide">
                {featuredProducts
                  .slice(slideIndex * productsPerSlide, (slideIndex + 1) * productsPerSlide)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className="section-cta">
          <Link to="/catalogo" className="cta-button font-aquino">
            VER CATÁLOGO COMPLETO
          </Link>
        </div>
      </div>
    </section>
  );
}