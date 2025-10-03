import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Tênis ASICS Gel-Kayano Cream',
    price: 899.99,
    originalPrice: 1199.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.28.jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.28.jpeg'
    ],
    description: 'Tênis ASICS Gel-Kayano em tom cream premium. Design clássico com tecnologia de amortecimento avançada. Perfeito para quem busca conforto e estilo urbano autêntico.',
    category: 'Tênis',
    status: 'pronta entrega',
    sizes: ['38', '39', '40', '41', '42', '43'],
    inStock: true
  },
  {
    id: '2',
    name: 'Polo Ralph Lauren Tokyo Edition',
    price: 449.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.28 (1).jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.28 (1).jpeg'
    ],
    description: 'Polo Ralph Lauren edição especial Tokyo. Peça exclusiva com bordados únicos e detalhes em vermelho. Qualidade premium para quem não abre mão do estilo.',
    category: 'Polos',
    status: 'pronta entrega',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: true
  },
  {
    id: '3',
    name: 'Polo Ralph Lauren Miami White',
    price: 429.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.29.jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.29.jpeg'
    ],
    description: 'Polo Ralph Lauren Miami em branco clássico. Design clean com bordados dourados e detalhes em preto. Elegância e sofisticação para o dia a dia.',
    category: 'Polos',
    status: 'pronta entrega',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: true
  },
  {
    id: '4',
    name: 'Conjunto Nike Tech Fleece Cream',
    price: 699.99,
    originalPrice: 899.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.29 (1).jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.29 (1).jpeg'
    ],
    description: 'Conjunto Nike Tech Fleece completo em tom cream. Moletom com capuz e calça jogger. Tecnologia Dri-FIT para máximo conforto e performance urbana.',
    category: 'Conjuntos',
    status: 'pronta entrega',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: true
  },
  {
    id: '5',
    name: 'Camisa Juventus Zidane #21 Rosa',
    price: 349.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.29 (2).jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.29 (2).jpeg'
    ],
    description: 'Camisa retrô Juventus rosa com nome Zidane #21. Peça colecionável em cor única e diferenciada. Para os verdadeiros amantes do futebol e streetwear.',
    category: 'Camisas',
    status: 'sob encomenda',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: false
  },
  {
    id: '6',
    name: 'Tênis ASICS Gel-Kayano Silver',
    price: 859.99,
    image: '/WhatsApp Image 2025-09-19 at 21.17.28.jpeg',
    images: [
      '/WhatsApp Image 2025-09-19 at 21.17.28.jpeg'
    ],
    description: 'Tênis ASICS Gel-Kayano em prata metálico. Tecnologia de ponta com design futurista. Ideal para quem busca performance e visual impactante.',
    category: 'Tênis',
    status: 'pronta entrega',
    sizes: ['38', '39', '40', '41', '42', '43'],
    inStock: true
  }
];

export const categories = [
  {
    name: 'Tênis',
    description: 'Os sneakers mais cobiçados',
    slug: 'tenis'
  },
  {
    name: 'Polos',
    description: 'Elegância e sofisticação',
    slug: 'polos'
  },
  {
    name: 'Conjuntos',
    description: 'Combos com estilo e economia',
    slug: 'conjuntos'
  },
  {
    name: 'Camisas',
    description: 'Versatilidade no seu guarda-roupa',
    slug: 'camisas'
  }
];