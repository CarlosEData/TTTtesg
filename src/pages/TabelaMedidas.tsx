import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Ruler, Info } from 'lucide-react';

export function TabelaMedidas() {
  const sizeTables = {
    camisetas: [
      { size: 'P', chest: '88-92', length: '68', shoulder: '42' },
      { size: 'M', chest: '96-100', length: '70', shoulder: '44' },
      { size: 'G', chest: '104-108', length: '72', shoulder: '46' },
      { size: 'GG', chest: '112-116', length: '74', shoulder: '48' },
      { size: 'XG', chest: '120-124', length: '76', shoulder: '50' }
    ],
    calcas: [
      { size: '38', waist: '76-80', hip: '88-92', length: '102' },
      { size: '40', waist: '80-84', hip: '92-96', length: '104' },
      { size: '42', waist: '84-88', hip: '96-100', length: '106' },
      { size: '44', waist: '88-92', hip: '100-104', length: '108' },
      { size: '46', waist: '92-96', hip: '104-108', length: '110' }
    ],
    tenis: [
      { size: '35', length: '22.5' },
      { size: '36', length: '23.0' },
      { size: '37', length: '23.5' },
      { size: '38', length: '24.0' },
      { size: '39', length: '24.5' },
      { size: '40', length: '25.0' },
      { size: '41', length: '25.5' },
      { size: '42', length: '26.0' },
      { size: '43', length: '26.5' },
      { size: '44', length: '27.0' }
    ]
  };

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
            <Ruler size={32} className="text-white mr-3" />
            <h1 className="text-white font-black text-4xl md:text-5xl font-espera">
              TABELA DE MEDIDAS
            </h1>
          </div>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Encontre o tamanho perfeito para você. Todas as medidas estão em centímetros.
          </p>
        </div>

        {/* How to Measure */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-12">
          <div className="flex items-center mb-6">
            <Info size={24} className="text-white mr-3" />
            <h2 className="text-white font-bold text-2xl font-espera">COMO MEDIR</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Para Roupas:</h3>
              <ul className="text-gray-300 space-y-2">
                <li><strong>Peito:</strong> Meça na parte mais larga do peito</li>
                <li><strong>Comprimento:</strong> Do ombro até a barra</li>
                <li><strong>Ombro:</strong> De uma extremidade do ombro à outra</li>
                <li><strong>Cintura:</strong> Na parte mais estreita do corpo</li>
                <li><strong>Quadril:</strong> Na parte mais larga do quadril</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Para Calçados:</h3>
              <ul className="text-gray-300 space-y-2">
                <li><strong>Comprimento:</strong> Do calcanhar até o dedão</li>
                <li>Meça sempre no final do dia</li>
                <li>Use uma meia similar à que usará com o tênis</li>
                <li>Em caso de dúvida, escolha o tamanho maior</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Size Tables */}
        <div className="space-y-12">
          {/* Camisetas */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">CAMISETAS</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4">Tamanho</th>
                    <th className="text-left py-3 px-4">Peito (cm)</th>
                    <th className="text-left py-3 px-4">Comprimento (cm)</th>
                    <th className="text-left py-3 px-4">Ombro (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeTables.camisetas.map((row, index) => (
                    <tr key={index} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                      <td className="py-3 px-4 font-bold">{row.size}</td>
                      <td className="py-3 px-4">{row.chest}</td>
                      <td className="py-3 px-4">{row.length}</td>
                      <td className="py-3 px-4">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calças */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">CALÇAS</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4">Tamanho</th>
                    <th className="text-left py-3 px-4">Cintura (cm)</th>
                    <th className="text-left py-3 px-4">Quadril (cm)</th>
                    <th className="text-left py-3 px-4">Comprimento (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeTables.calcas.map((row, index) => (
                    <tr key={index} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                      <td className="py-3 px-4 font-bold">{row.size}</td>
                      <td className="py-3 px-4">{row.waist}</td>
                      <td className="py-3 px-4">{row.hip}</td>
                      <td className="py-3 px-4">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tênis */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h2 className="text-white font-bold text-2xl font-espera mb-6">TÊNIS</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4">Tamanho</th>
                    <th className="text-left py-3 px-4">Comprimento do Pé (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeTables.tenis.map((row, index) => (
                    <tr key={index} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                      <td className="py-3 px-4 font-bold">{row.size}</td>
                      <td className="py-3 px-4">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 bg-gray-900 rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-4">Ainda com dúvidas?</h3>
          <p className="text-gray-300 mb-6">
            Nossa equipe está pronta para te ajudar a encontrar o tamanho ideal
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