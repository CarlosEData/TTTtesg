# Twenty Two Imports - E-commerce Platform

Sistema completo de e-commerce com painel administrativo para a Twenty Two Imports.

## 🚀 Funcionalidades

### Frontend (Cliente)
- ✅ Catálogo de produtos com filtros e busca
- ✅ Carrinho de compras persistente
- ✅ Integração com WhatsApp para finalização de pedidos
- ✅ Design responsivo e moderno
- ✅ Páginas institucionais (Sobre, Política, etc.)

### Backend & Admin
- ✅ Sistema completo de gerenciamento de produtos
- ✅ Gerenciamento de categorias
- ✅ Upload e gerenciamento de imagens
- ✅ Controle de produtos em destaque
- ✅ Gerenciamento do banner principal (Hero)
- ✅ Dashboard com estatísticas
- ✅ Sistema de autenticação para administradores

## 🛠️ Tecnologias

- **Frontend**: React + TypeScript + Vite
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Styling**: Tailwind CSS + Custom CSS
- **Forms**: React Hook Form + Yup
- **Drag & Drop**: React Beautiful DND
- **Notifications**: React Hot Toast

## 📦 Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd twenty-two-imports
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o Supabase**
   - Crie um projeto no [Supabase](https://supabase.com)
   - Execute o script SQL em `supabase/migrations/create_ecommerce_schema.sql`
   - Configure os buckets de storage:
     - `products` (para imagens de produtos)
     - `hero` (para imagens do banner)

4. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```
Edite o arquivo `.env` com suas credenciais do Supabase.

5. **Execute o projeto**
```bash
npm run dev
```

## 🔧 Configuração do Supabase

### 1. Executar Migrations
Execute o arquivo `supabase/migrations/create_ecommerce_schema.sql` no SQL Editor do Supabase.

### 2. Configurar Storage
Crie os seguintes buckets no Supabase Storage:
- `products` (público)
- `hero` (público)

### 3. Criar Usuário Admin
```sql
-- Primeiro, crie um usuário via Supabase Auth
-- Depois execute este SQL substituindo o email:
INSERT INTO admin_users (id, email, full_name, role)
SELECT id, email, 'Administrador', 'super_admin'
FROM auth.users 
WHERE email = 'seu-email@exemplo.com';
```

## 📱 Uso do Sistema

### Acesso ao Painel Admin
1. Acesse `/admin/login`
2. Faça login com suas credenciais
3. Gerencie produtos, categorias, banner e destaques

### Integração WhatsApp
- Número configurado: +55 11 93335-8701
- Mensagem automática gerada com produtos do carrinho
- Redirecionamento automático para WhatsApp Web/App

## 🎨 Hierarquia Tipográfica

- **Lean Forward**: Títulos principais
- **Aquino**: Subtítulos e elementos de destaque
- **Inter (Espera-Bold)**: Textos gerais e informações

## 📊 Estrutura do Banco de Dados

### Tabelas Principais
- `categories`: Categorias de produtos
- `products`: Produtos do catálogo
- `hero_images`: Imagens do banner principal
- `admin_users`: Usuários administrativos

### Relacionamentos
- Produtos pertencem a uma categoria
- Produtos podem ter múltiplas imagens
- Hero images têm ordem configurável

## 🔒 Segurança

- Row Level Security (RLS) habilitado em todas as tabelas
- Autenticação via Supabase Auth
- Políticas de acesso baseadas em roles
- Upload seguro de arquivos

## 🚀 Deploy

1. **Build do projeto**
```bash
npm run build
```

2. **Deploy do frontend**
   - Netlify, Vercel ou similar
   - Configure as variáveis de ambiente

3. **Supabase**
   - Já está em produção automaticamente
   - Configure domínio personalizado se necessário

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através do WhatsApp: +55 11 93335-8701

---

© 2025 Twenty Two Imports - Sistema desenvolvido com ❤️ para a cultura streetwear brasileira.