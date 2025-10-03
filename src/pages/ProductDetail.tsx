import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { api, Product } from '../lib/supabase';
import { useCart } from '../hooks/useCart';
import { ProductCard } from '../components/ProductCard';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  React.useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const productData = await api.products.getById(id!);
      setProduct(productData);
      
      // Load related products from same category
      const { data: related } = await api.products.getAll({
        category_id: productData.category_id,
        is_active: true,
        limit: 8
      });
      
      // Filter out current product and limit to 4
      const filteredRelated = related
        .filter(p => p.id !== productData.id)
        .slice(0, 4);
      
      setRelatedProducts(filteredRelated);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="pt-20 pb-16 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-white font-aquino">CARREGANDO PRODUTO...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-20 pb-16 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-white text-2xl mb-4">Ops! Produto não encontrado</h1>
          <Link to="/catalogo" className="text-white hover:text-gray-300">
            Ver todos os produtos
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Por favor, escolha um tamanho antes de adicionar ao carrinho');
      return;
    }
    addToCart(product, selectedSize, quantity);
    alert('Produto adicionado ao carrinho com sucesso!');
  };

  return (
    <div className="pt-20 pb-16 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back button */}
        <Link 
          to="/catalogo"
          className="inline-flex items-center text-white hover:text-gray-300 transition-colors mb-8 no-underline"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar para o catálogo
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-900 rounded-2xl overflow-hidden">
              <img 
                src={product.images[selectedImageIndex]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-gray-900 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index ? 'border-white' : 'border-transparent hover:border-gray-600'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-white font-black text-3xl md:text-4xl mb-4 font-lean-forward">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-white font-bold text-3xl font-espera">
                  R$ {product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-gray-500 line-through text-xl font-espera">
                    R$ {product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-lg leading-relaxed font-espera">
                {product.description}
              </p>
            </div>

            {/* Status */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Disponibilidade:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                product.status === 'pronta entrega' 
                  ? 'bg-green-600 text-white' 
                  : product.status === 'sob encomenda'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-red-600 text-white'
              }`}>
                {product.status.toUpperCase()}
              </span>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4 font-aquino">Escolha o Tamanho</h3>
              {/* Mobile: Single horizontal line */}
              <div className="flex flex-wrap gap-2 md:grid md:grid-cols-4 md:gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 md:py-3 md:px-4 rounded-lg font-semibold transition-all font-aquino flex-shrink-0 ${
                      selectedSize === size
                        ? 'bg-white text-black'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4 font-aquino">Quantidade Desejada</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="text-white font-bold text-xl w-12 text-center font-espera">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-white text-black font-bold text-lg py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 font-aquino"
            >
              ADICIONAR AO CARRINHO
            </button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="text-center mb-12">
              <h2 className="text-white font-black text-3xl md:text-4xl mb-4 font-lean-forward">
                PRODUTOS RELACIONADOS
              </h2>
              <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto font-espera">
                Outros produtos da categoria {product.category?.name} que você pode gostar
              </p>
            </div>
            
            {/* Mobile Carousel */}
            <div className="md:hidden mb-8">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-4 px-4 pb-4">
                  {relatedProducts.map((relatedProduct) => (
                    <div key={relatedProduct.id} className="flex-shrink-0 w-40">
                      <ProductCard product={relatedProduct} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
            
            <div className="text-center">
              <Link 
                to="/catalogo" 
                className="inline-flex items-center bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 font-aquino"
              >
                VER CATÁLOGO COMPLETO
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}