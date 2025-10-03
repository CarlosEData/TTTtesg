import { useState, createContext, useContext, ReactNode } from 'react';
import { CartState, CartItem, Product } from '../types';

// WhatsApp Integration
const WHATSAPP_NUMBER = '5511933358701';

const generateWhatsAppMessage = (items: CartItem[]): string => {
  const productList = items.map(item => 
    `• ${item.product.name} (Tamanho: ${item.size}, Quantidade: ${item.quantity}) - R$ ${(item.product.price * item.quantity).toFixed(2)}`
  ).join('\n');
  
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  return `Olá! Tudo bem? Vi no seu catálogo os seguintes produtos que estão disponíveis e gostaria de mais informações para adquirir eles:

${productList}

*Total: R$ ${total.toFixed(2)}*

Aguardo retorno! 😊`;
};

interface CartContextType {
  cart: CartState;
  addToCart: (product: Product, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  checkout: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>({
    items: [],
    isOpen: false
  });

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCart(prev => {
      const existingItem = prev.items.find(
        item => item.product.id === product.id && item.size === size
      );

      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map(item =>
            item.product.id === product.id && item.size === size
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        };
      }

      return {
        ...prev,
        items: [...prev.items, { product, size, quantity }]
      };
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart(prev => ({
      ...prev,
      items: prev.items.filter(
        item => !(item.product.id === productId && item.size === size)
      )
    }));
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }

    setCart(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    }));
  };

  const toggleCart = () => {
    setCart(prev => ({ ...prev, isOpen: !prev.isOpen }));
  };

  const getTotalItems = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const checkout = () => {
    if (cart.items.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }

    const message = generateWhatsAppMessage(cart.items);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleCart,
      getTotalItems,
      getTotalPrice,
      checkout
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}