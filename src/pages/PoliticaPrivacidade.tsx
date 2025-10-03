import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, UserCheck } from 'lucide-react';

export function PoliticaPrivacidade() {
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
            <Shield size={32} className="text-white mr-3" />
            <h1 className="text-white font-black text-4xl md:text-5xl font-espera">
              POLÍTICA DE PRIVACIDADE
            </h1>
          </div>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Sua privacidade é nossa prioridade. Saiba como coletamos, usamos e protegemos seus dados.
          </p>
          <p className="text-gray-400 text-sm mt-4">
            Última atualização: Janeiro de 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Coleta de Dados */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Eye size={24} className="text-white mr-3" />
              <h2 className="text-white font-bold text-2xl font-espera">COLETA DE DADOS</h2>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p>
                Coletamos informações quando você:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Cria uma conta em nosso site</li>
                <li>Realiza uma compra</li>
                <li>Se inscreve em nossa newsletter</li>
                <li>Entra em contato conosco</li>
                <li>Navega em nosso site (cookies)</li>
              </ul>
              
              <h3 className="text-white font-bold text-lg mt-6 mb-3">Dados Coletados:</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Dados pessoais:</strong> Nome, email, telefone, CPF</li>
                <li><strong>Dados de entrega:</strong> Endereço completo</li>
                <li><strong>Dados de pagamento:</strong> Informações do cartão (criptografadas)</li>
                <li><strong>Dados de navegação:</strong> IP, browser, páginas visitadas</li>
              </ul>
            </div>
          </div>

          {/* Uso dos Dados */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <UserCheck size={24} className="text-white mr-3" />
              <h2 className="text-white font-bold text-2xl font-espera">USO DOS DADOS</h2>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p>Utilizamos seus dados para:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Processar e entregar seus pedidos</li>
                <li>Enviar confirmações e atualizações de pedidos</li>
                <li>Fornecer suporte ao cliente</li>
                <li>Melhorar nossos produtos e serviços</li>
                <li>Enviar ofertas e novidades (com seu consentimento)</li>
                <li>Cumprir obrigações legais</li>
                <li>Prevenir fraudes e garantir segurança</li>
              </ul>
            </div>
          </div>

          {/* Proteção de Dados */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <Lock size={24} className="text-white mr-3" />
              <h2 className="text-white font-bold text-2xl font-espera">PROTEÇÃO DE DADOS</h2>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p>Implementamos medidas de segurança rigorosas:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Criptografia SSL:</strong> Todos os dados são transmitidos de forma segura</li>
                <li><strong>Servidores seguros:</strong> Hospedagem em data centers certificados</li>
                <li><strong>Acesso restrito:</strong> Apenas funcionários autorizados têm acesso</li>
                <li><strong>Monitoramento:</strong> Sistemas de detecção de atividades suspeitas</li>
                <li><strong>Backups regulares:</strong> Para garantir a integridade dos dados</li>
              </ul>
              
              <div className="bg-gray-800 rounded-lg p-4 mt-6">
                <p className="text-white font-bold text-sm mb-2">🔒 IMPORTANTE:</p>
                <p className="text-gray-300 text-sm">
                  Nunca armazenamos dados completos de cartão de crédito. 
                  Utilizamos processadores de pagamento certificados PCI DSS.
                </p>
              </div>
            </div>
          </div>

          {/* Compartilhamento */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">COMPARTILHAMENTO DE DADOS</h2>
            
            <div className="space-y-4 text-gray-300">
              <p>Compartilhamos dados apenas quando necessário:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Transportadoras:</strong> Para entrega dos produtos</li>
                <li><strong>Processadores de pagamento:</strong> Para processar transações</li>
                <li><strong>Autoridades:</strong> Quando exigido por lei</li>
                <li><strong>Parceiros de marketing:</strong> Apenas dados anonimizados</li>
              </ul>
              
              <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 mt-6">
                <p className="text-red-300 font-bold text-sm mb-2">❌ NUNCA FAZEMOS:</p>
                <ul className="text-red-300 text-sm space-y-1">
                  <li>• Venda de dados pessoais</li>
                  <li>• Compartilhamento sem consentimento</li>
                  <li>• Spam ou comunicações não solicitadas</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Seus Direitos */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">SEUS DIREITOS (LGPD)</h2>
            
            <div className="space-y-4 text-gray-300">
              <p>Você tem direito a:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside space-y-2">
                  <li>Confirmar a existência de tratamento</li>
                  <li>Acessar seus dados</li>
                  <li>Corrigir dados incompletos/incorretos</li>
                  <li>Solicitar anonimização ou bloqueio</li>
                </ul>
                <ul className="list-disc list-inside space-y-2">
                  <li>Solicitar exclusão de dados</li>
                  <li>Revogar consentimento</li>
                  <li>Portabilidade dos dados</li>
                  <li>Informações sobre compartilhamento</li>
                </ul>
              </div>
              
              <div className="bg-green-900/20 border border-green-800 rounded-lg p-4 mt-6">
                <p className="text-green-300 font-bold text-sm mb-2">✅ COMO EXERCER SEUS DIREITOS:</p>
                <p className="text-green-300 text-sm">
                  Entre em contato conosco pelo email: privacidade@twentytwo.com 
                  ou WhatsApp. Responderemos em até 15 dias.
                </p>
              </div>
            </div>
          </div>

          {/* Cookies */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">COOKIES</h2>
            
            <div className="space-y-4 text-gray-300">
              <p>Utilizamos cookies para:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Manter você logado</li>
                <li>Lembrar itens no carrinho</li>
                <li>Personalizar sua experiência</li>
                <li>Analisar o tráfego do site</li>
                <li>Exibir anúncios relevantes</li>
              </ul>
              
              <p className="mt-4">
                Você pode gerenciar cookies nas configurações do seu navegador.
              </p>
            </div>
          </div>

          {/* Contato */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">CONTATO</h2>
            
            <div className="space-y-4 text-gray-300">
              <p>Para questões sobre privacidade, entre em contato:</p>
              <ul className="space-y-2">
                <li><strong>Email:</strong> privacidade@twentytwo.com</li>
                <li><strong>WhatsApp:</strong> (11) 99999-9999</li>
                <li><strong>Endereço:</strong> São Paulo, SP - Brasil</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 bg-gray-900 rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-4">Dúvidas sobre Privacidade?</h3>
          <p className="text-gray-300 mb-6">
            Nossa equipe está pronta para esclarecer qualquer questão sobre seus dados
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