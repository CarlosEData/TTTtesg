import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { api, HeroImage } from '../lib/supabase';

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [heroImages, setHeroImages] = useState<HeroImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHeroImages();
  }, []);

  useEffect(() => {
    if (heroImages.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const loadHeroImages = async () => {
    try {
      const images = await api.heroImages.getAll();
      const activeImages = images.filter(img => img.is_active);
      setHeroImages(activeImages);
    } catch (error) {
      console.error('Error loading hero images:', error);
      // Fallback to default images if API fails
      setHeroImages([
        {
          id: '1',
          url: '/WhatsApp Image 2025-08-14 at 23.58.01.jpeg',
          alt_text: 'Twenty Two Imports',
          order_index: 0,
          is_active: true,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="text-white font-aquino">CARREGANDO...</div>
        </div>
      </section>
    );
  }

  if (heroImages.length === 0) {
    return (
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-logo">
            <img 
              src="/logo.png" 
              alt="Twenty Two Imports" 
              className="hero-logo-img mx-auto"
            />
          </div>
          
          <h1 className="hero-title text-white font-bold">TWENTY TWO IMPORTS</h1>
          
          <h2 className="hero-subtitle text-white font-bold font-aquino">AS RUAS VESTEM 22!</h2>
          
          <p className="hero-description font-espera">
            <span className="font-bold text-white">Qualidade e Estilo Premium.</span>
          </p>
          
          <Link to="/catalogo" className="hero-cta font-aquino">
            EXPLORAR COLEÇÃO
            <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="hero-section">
      {/* Background Carousel */}
      <div className="hero-carousel">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image.url})` }}
          />
        ))}
      </div>
      
      <div className="hero-overlay"></div>
      <div className="hero-video-overlay"></div>
      
      <div className="hero-content">
        <div className="hero-logo">
          <img 
            src="/logo.png" 
            alt="Twenty Two Imports" 
            className="hero-logo-img mx-auto"
          />
        </div>
        
        <h1 className="hero-title text-white font-bold">TWENTY TWO IMPORTS</h1>
        
        <h2 className="hero-subtitle text-white font-bold font-aquino">AS RUAS VESTEM 22!</h2>
        
        <p className="hero-description font-espera">
          <span className="font-bold text-white">Qualidade e Estilo Premium.</span>
        </p>
        
        <Link to="/catalogo" className="hero-cta font-aquino">
          EXPLORAR COLEÇÃO
          <span className="arrow">→</span>
        </Link>
      </div>
      
      <div className="scroll-indicator">
        <ChevronDown size={20} />
        <span>Role para baixo</span>
      </div>
    </section>
  );
}