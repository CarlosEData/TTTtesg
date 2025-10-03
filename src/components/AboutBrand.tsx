import React from 'react';

export function AboutBrand() {
  return (
    <section className="section-about section-divider">
      <div className="container">
        <div className="grid grid-cols-2 items-center gap-16">
          <div>
            <h2 className="font-lean-forward text-white font-bold text-4xl mb-8">
              HISTORIA TWENTY TWO
            </h2>
            <div className="space-y-6">
              <p className="text-white font-espera">
                A Twenty Two Imports nasceu nas ruas, para as ruas. Somos mais que uma marca de roupas - 
                somos um movimento que representa a força e a identidade da periferia brasileira.
              </p>
              <p className="text-white font-espera">
                Cada peça é pensada para quem vive intensamente, para quem não se esconde, 
                para quem faz das ruas seu palco. Nossa moda é periférica, autêntica e sem compromissos 
                com padrões impostos.
              </p>
              <p className="text-white font-espera">
                Vestir Twenty Two é mais que escolher uma roupa - é escolher representar, 
                é escolher quebrar barreiras, é escolher ser você mesmo sem pedir licença.
              </p>
            </div>
            <div className="mt-8">
              <button className="btn-secondary font-aquino">
                Nossa História
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-gray-dark rounded-lg overflow-hidden">
              <img 
                src="/WhatsApp Image 2025-08-14 at 23.58.01.jpeg"
                alt="Street Culture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-pure/60 to-transparent" />
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="font-aquino text-white font-bold text-xl mb-2">
                AUTHENTIC STREETWEAR
              </h3>
              <p className="font-espera text-white text-sm">
                Representando a cultura urbana brasileira
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}