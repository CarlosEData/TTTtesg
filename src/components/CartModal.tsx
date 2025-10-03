import React from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export function CartModal() {
  const {
    cart,
    toggleCart,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    checkout,
  } = useCart();

  if (!cart.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black bg-opacity-80"
        onClick={toggleCart}
      />
      <div className="relative bg-black border border-gray-800 rounded-lg w-full max-w-md mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white font-lean-forward">
            MEU CARRINHO
          </h2>
          <button
            onClick={toggleCart}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-96">
          {cart.items.length === 0 ? (
            <p className="text-gray-400 text-center py-8 font-espera">
              Seu carrinho está vazio.
              <br />
              <span className="text-sm">
                Que tal dar uma olhada nos nossos lançamentos?
              </span>
            </p>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.size}-${index}`}
                  className="flex items-center space-x-4 bg-gray-900 p-4 rounded-lg"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-sm font-aquino">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-400 text-xs font-espera">
                      Tamanho: {item.size}
                    </p>
                    <p className="text-white font-bold font-espera">
                      R$ {item.product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      className="p-1 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
                    >
                      <Minus size={14} className="text-white" />
                    </button>
                    <span className="text-white font-semibold w-8 text-center font-espera">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      className="p-1 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
                    >
                      <Plus size={14} className="text-white" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.items.length > 0 && (
          <div className="border-t border-gray-800 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white font-semibold font-aquino">
                TOTAL A PAGAR:
              </span>
              <span className="text-white font-bold text-xl font-espera">
                R$ {getTotalPrice().toFixed(2)}
              </span>
            </div>
            <button
              onClick={checkout}
              className="w-full bg-white text-black font-bold py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 tracking-wide font-aquino"
            >
              FINALIZAR PEDIDO
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
