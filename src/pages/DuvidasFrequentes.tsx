import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';

export function DuvidasFrequentes() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      category: 'Pedidos',
      questions: [
        {
          question: 'Como faço um pedido?',
          answer: 'Navegue pelo nosso catálogo, escolha os produtos, selecione o tamanho e clique em "Adicionar ao Carrinho". Depois, finalize o pedido no carrinho.'
        },
        {
          question: 'Posso alterar meu pedido após a confirmação?',
          answer: 'Sim, mas apenas se o pedido ainda não foi enviado. Entre em contato conosco pelo WhatsApp o mais rápido possível.'
        },
        {
          question: 'Como acompanho meu pedido?',
          answer: 'Após a confirmação do pagamento, você receberá um código de rastreamento por email e WhatsApp.'
        }
      ]
    },
    {
      category: 'Pagamento',
      questions: [
        {
          question: 'Quais formas de pagamento vocês aceitam?',
          answer: 'Aceitamos cartão de crédito, débito, PIX e boleto bancário. Parcelamos em até 12x sem juros no cartão.'
        },
        {
          question: 'O pagamento é seguro?',
          answer: 'Sim! Utilizamos criptografia SSL e processadores de pagamento certificados para garantir total segurança.'
        },
        {
          question: 'Quando o pagamento é processado?',
          answer: 'PIX: instantâneo. Cartão: até 2 dias úteis. Boleto: até 3 dias úteis após o pagamento.'
        }
      ]
    },
    {
      category: 'Produtos',
      questions: [
        {
          question: 'Como escolher o tamanho certo?',
          answer: 'Consulte nossa tabela de medidas detalhada. Em caso de dúvida, entre em contato conosco pelo WhatsApp.'
        },
        {
          question: 'Os produtos são originais?',
          answer: 'Sim! Todos os nossos produtos são 100% originais e vêm com garantia de autenticidade.'
        },
        {
          question: 'Vocês lançam produtos novos com que frequência?',
          answer: 'Lançamos novos produtos semanalmente. Siga nossas redes sociais para não perder nenhum lançamento!'
        }
      ]
    },
    {
      category: 'Entrega',
      questions: [
        {
          question: 'Qual o prazo de entrega?',
          answer: 'Varia por região: São Paulo capital (1-2 dias), outras capitais (3-7 dias), interior (5-10 dias úteis).'
        },
        {
          question: 'Vocês entregam em todo o Brasil?',
          answer: 'Sim! Entregamos em todo território nacional via Correios e transportadoras parceiras.'
        },
        {
          question: 'Como funciona o frete grátis?',
          answer: 'Frete grátis para compras acima de R$ 299,00 para todo o Brasil.'
        }
      ]
    },
    {
      category: 'Trocas',
      questions: [
        {
          question: 'Posso trocar se não gostar do produto?',
          answer: 'Sim! Você tem 30 dias para trocar, desde que o produto esteja sem uso e com etiquetas.'
        },
        {
          question: 'A primeira troca é grátis?',
          answer: 'Sim! A primeira troca por tamanho é gratuita. Trocas adicionais têm custo de frete.'
        },
        {
          question: 'Como solicito uma troca?',
          answer: 'Entre em contato pelo WhatsApp informando o número do pedido e o motivo da troca.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-20 pb-16 bg-black min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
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
            <HelpCircle size={32} className="text-white mr-3" />
            <h1 className="text-white font-black text-4xl md:text-5xl font-espera">
              DÚVIDAS FREQUENTES
            </h1>
          </div>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Encontre respostas rápidas para as perguntas mais comuns sobre a Twenty Two Imports
          </p>
        </div>

        {/* Search */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar dúvidas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFaqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gray-900 rounded-2xl p-8">
              <h2 className="text-white font-bold text-2xl font-espera mb-6">
                {category.category.toUpperCase()}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 100 + faqIndex;
                  const isOpen = openFaq === globalIndex;
                  
                  return (
                    <div key={faqIndex} className="border border-gray-700 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleFaq(globalIndex)}
                        className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-between"
                      >
                        <span className="text-white font-semibold">{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp size={20} className="text-gray-400 flex-shrink-0 ml-4" />
                        ) : (
                          <ChevronDown size={20} className="text-gray-400 flex-shrink-0 ml-4" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 py-4 bg-gray-800 border-t border-gray-700">
                          <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {searchTerm && filteredFaqs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg mb-4">
              Nenhuma dúvida encontrada para "{searchTerm}"
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-white hover:text-gray-300 underline"
            >
              Limpar busca
            </button>
          </div>
        )}

        {/* Contact CTA */}
        <div className="text-center mt-12 bg-gray-900 rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-4">Não encontrou sua dúvida?</h3>
          <p className="text-gray-300 mb-6">
            Nossa equipe está pronta para te ajudar com qualquer questão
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