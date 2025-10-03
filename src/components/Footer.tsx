import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export function Footer() {
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as (XX) XXXXX-XXXX
    if (digits.length <= 2) {
      return `(${digits}`;
    } else if (digits.length <= 7) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
  };

  const validatePhoneNumber = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 11 && digits.startsWith('11');
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePhoneNumber(phone)) {
      toast.error('Por favor, insira um número de telefone válido de São Paulo (11)');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store phone number in localStorage for now
      const phoneData = {
        phone: phone.replace(/\D/g, ''),
        registeredAt: new Date().toISOString()
      };
      localStorage.setItem('registeredPhone', JSON.stringify(phoneData));
      
      toast.success('Obrigado por se cadastrar! Você receberá 10% de desconto na primeira compra.');
      setPhone('');
    } catch (error) {
      toast.error('Erro ao cadastrar telefone. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="section-footer section-divider">
      <div className="container">
        {/* Newsletter Section */}
        <div className="text-center mb-16 pb-16 border-b border-gray-dark">
          <h3 className="font-lean-forward text-white font-bold text-3xl mb-4">
            FIQUE POR DENTRO
          </h3>
          <p className="text-white mb-8 max-w-md mx-auto font-espera">
            Cadastre seu número de telefone para termos um contato mais direto sobre lançamentos, promoções exclusivas e novidades da marca.
          </p>
          <form onSubmit={handlePhoneSubmit} className="flex max-w-md mx-auto">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
              placeholder="Seu número de telefone"
              className="flex-1 px-4 py-3 bg-gray-dark border border-gray-medium text-gray-light placeholder-gray-medium focus:outline-none focus:border-gray-light font-espera"
              maxLength={15}
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-6 rounded-none font-aquino"
            >
              {isSubmitting ? 'CADASTRANDO...' : 'CADASTRAR'}
            </button>
          </form>
          <p className="font-espera text-sm mt-4 text-gray-medium">
            *<span className="text-white font-bold font-espera">Ganhe 10% OFF na sua primeira compra</span>
          </p>
        </div>

        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-2">
            <img 
              src="/logo.png" 
              alt="Twenty Two Imports" 
              className="h-12 w-auto mb-6"
            />
            <p className="font-espera text-gray-light mb-6 max-w-md">
              Moda periférica que representa afirmação de autoestima e quebra de estigmas. 
              Peças exclusivas para quem vive intensamente nas ruas.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-dark hover:bg-gray-medium transition-colors rounded"
              >
                <Instagram size={20} className="text-gray-light" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-dark hover:bg-gray-medium transition-colors rounded"
              >
                <Youtube size={20} className="text-gray-light" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-aquino text-white text-lg mb-6">COMPRAR</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/catalogo?categoria=camisas" className="font-espera text-gray-light hover:text-white transition-colors">
                  Camisetas
                </Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=moletons" className="font-espera text-gray-light hover:text-white transition-colors">
                  Moletons
                </Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=calcas" className="font-espera text-gray-light hover:text-white transition-colors">
                  Calças
                </Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=tenis" className="font-espera text-gray-light hover:text-white transition-colors">
                  Tênis
                </Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=kits" className="font-espera text-gray-light hover:text-white transition-colors">
                  Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-aquino text-white text-lg mb-6">AJUDA</h4>
            <ul className="space-y-3">
              <li>
                <a href="/tabela-medidas" className="font-espera text-gray-light hover:text-white transition-colors">
                  Tabela de Medidas
                </a>
              </li>
              <li>
                <a href="/frete-trocas" className="font-espera text-gray-light hover:text-white transition-colors">
                  Frete e Trocas
                </a>
              </li>
              <li>
                <a href="/duvidas-frequentes" className="font-espera text-gray-light hover:text-white transition-colors">
                  Dúvidas Frequentes
                </a>
              </li>
              <li>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="font-espera text-gray-light hover:text-white transition-colors">
                  Fale Conosco (WhatsApp)
                </a>
              </li>
              <li>
                <a href="/politica-privacidade" className="font-espera text-gray-light hover:text-white transition-colors">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-3 gap-8 mb-12 pb-12 border-b border-gray-dark">
          <div className="flex items-center space-x-3">
            <MapPin size={20} className="text-gray-medium" />
            <div>
              <p className="font-espera text-gray-light">São Paulo, SP</p>
              <p className="font-espera text-gray-medium text-sm">Brasil</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Phone size={20} className="text-gray-medium" />
            <div>
              <p className="font-espera text-gray-light">+55 (11) 99999-9999</p>
              <p className="font-espera text-gray-medium text-sm">Seg-Sex 9h-18h</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Mail size={20} className="text-gray-medium" />
            <div>
              <p className="font-espera text-gray-light">contato@twentytwo.com</p>
              <p className="font-espera text-gray-medium text-sm">Resposta em 24h</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="font-espera text-sm text-gray-medium">
            © 2025 Twenty Two Imports. Todos os direitos reservados.<br/>
            Feito com ❤️ para a cultura streetwear brasileira.
          </p>
        </div>
      </div>
    </footer>
  );
}