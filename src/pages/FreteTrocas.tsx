import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Truck, RefreshCw, Clock, Shield, Package, CreditCard } from 'lucide-react';

export function FreteTrocas() {
  return (
    <div className="pt-20 pb-16 bg-black min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back button */}
        <Link 
          to="/"
          className="inline-flex items-center text-white hover:text-gray-300 transition-colors mb-8 no-underline"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar para Home
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Truck size={32} className="text-white mr-3" />
            <h1 className="text-white font-black text-4xl md:text-5xl font-espera">
              FRETE E TROCAS
            </h1>
          </div>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Todas as informações sobre entrega e política de trocas da Twenty Two Imports
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Frete */}
          <div className="space-y-8">
            <div className="bg-gray-900 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Truck size={24} className="text-white mr-3" />
                <h2 className="text-white font-bold text-2xl font-espera">ENTREGA</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Clock size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">Prazo de Entrega</h3>
                    <ul className="text-gray-300 space-y-1">
                      <li>• São Paulo Capital: 1-2 dias úteis</li>
                      <li>• Grande São Paulo: 2-3 dias úteis</li>
                      <li>• Interior de SP: 3-5 dias úteis</li>
                      <li>• Outras capitais: 3-7 dias úteis</li>
                      <li>• Interior: 5-10 dias úteis</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CreditCard size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">Valores de Frete</h3>
                    <ul className="text-gray-300 space-y-1">
                      <li>• <strong>FRETE GRÁTIS</strong> para compras acima de R$ 299</li>
                      <li>• São Paulo Capital: R$ 15,90</li>
                      <li>• Grande São Paulo: R$ 19,90</li>
                      <li>• Demais regiões: R$ 24,90</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Package size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">Processamento</h3>
                    <p className="text-gray-300">
                      Pedidos aprovados até 14h são enviados no mesmo dia. 
                      Após às 14h, são enviados no próximo dia útil.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Shield size={24} className="text-white mr-3" />
                <h2 className="text-white font-bold text-2xl font-espera">RASTREAMENTO</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Assim que seu pedido for enviado, você receberá o código de rastreamento 
                por email e WhatsApp para acompanhar a entrega em tempo real.
              </p>
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-white font-bold text-sm">💡 DICA:</p>
                <p className="text-gray-300 text-sm">
                  Mantenha seus dados atualizados para receber todas as notificações
                </p>
              </div>
            </div>
          </div>

          {/* Trocas */}
          <div className="space-y-8">
            <div className="bg-gray-900 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <RefreshCw size={24} className="text-white mr-3" />
                <h2 className="text-white font-bold text-2xl font-espera">TROCAS E DEVOLUÇÕES</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-bold mb-2">Prazo para Troca</h3>
                  <p className="text-gray-300">
                    Você tem até <strong className="text-white">30 dias</strong> após o recebimento 
                    para solicitar troca ou devolução.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-2">Condições para Troca</h3>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Produto sem uso e com etiquetas</li>
                    <li>• Embalagem original preservada</li>
                    <li>• Nota fiscal incluída</li>
                    <li>• Sem odores ou manchas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-2">Como Solicitar</h3>
                  <ol className="text-gray-300 space-y-1">
                    <li>1. Entre em contato via WhatsApp</li>
                    <li>2. Informe o número do pedido</li>
                    <li>3. Descreva o motivo da troca</li>
                    <li>4. Aguarde as instruções de envio</li>
                  </ol>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <h4 className="text-white font-bold mb-2">Primeira Troca Grátis</h4>
                  <p className="text-gray-300 text-sm">
                    A primeira troca por tamanho é por nossa conta. 
                    Trocas adicionais têm custo de frete.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8">
              <h3 className="text-white font-bold text-xl mb-4">Produtos Não Trocáveis</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Produtos em promoção acima de 50% off</li>
                <li>• Itens personalizados</li>
                <li>• Produtos com sinais de uso</li>
                <li>• Acessórios íntimos (bonés, meias)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 bg-gray-900 rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-4">Precisa de Ajuda?</h3>
          <p className="text-gray-300 mb-6">
            Nossa equipe está pronta para esclarecer suas dúvidas sobre frete e trocas
          </p>
          <a 
            href="https://wa.me/5511999999999" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}