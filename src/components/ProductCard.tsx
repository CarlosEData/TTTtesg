import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../lib/supabase';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addToCart } = useCart();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-stock':
        return { text: 'DISPONÍVEL', color: 'badge-success' };
      case 'pre-order':
        return { text: 'SOB ENCOMENDA', color: 'badge-warning' };
      case 'out-of-stock':
        return { text: 'ESGOTADO', color: 'badge-error' };
      default:
        return { text: 'NOVO', color: 'badge-new' };
    }
  };

  const badge = getStatusBadge(product.status);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes.length > 0) {
      addToCart(product, product.sizes[0], 1);
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="product-card product-card-list">
        <Link to={`/produto/${product.id}`} className="product-link">
          <div className="product-image-container">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="product-image"
            />
            <div className="product-badges">
              <span className={`badge ${badge.color}`}>
                {badge.text}
              </span>
              {product.originalPrice && (
                <span className="badge badge-sale">SALE</span>
              )}
            </div>
          </div>
          
          <div className="product-info">
            <h3 className="product-title font-lean-forward">{product.name}</h3>
            <p className="product-description font-espera">{product.description}</p>
            <div className="product-price">
              <span className="font-espera">R$ {product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="original-price font-espera">
                  R$ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <div className="product-sizes">
              {product.sizes.slice(0, 4).map(size => (
                <span key={size} className="size-tag font-espera">{size}</span>
              ))}
              {product.sizes.length > 4 && (
                <span className="size-tag font-espera">+{product.sizes.length - 4}</span>
              )}
            </div>
          </div>

          <div className="product-actions">
            <button 
              onClick={handleAddToCart}
              className="action-button add-to-cart-button"
              disabled={product.stock_quantity === 0}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="product-card">
      <Link to={`/produto/${product.id}`} className="product-link">
        <div className="product-image-container">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="product-badges">
            <span className={`badge ${badge.color}`}>
              {badge.text}
            </span>
            {product.originalPrice && (
              <span className="badge badge-sale">SALE</span>
            )}
          </div>
          <div className="product-overlay">
            <div className="overlay-actions">
              <button 
                onClick={handleAddToCart}
                className="overlay-button add-to-cart-overlay"
                disabled={product.stock_quantity === 0}
              >
                <ShoppingCart size={16} />
                Adicionar
              </button>
            </div>
          </div>
        </div>
        
        <div className="product-info">
          <h3 className="product-title font-lean-forward">{product.name}</h3>
          <div className="product-price">
            <span className="font-espera">R$ {product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price font-espera">
                R$ {product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}