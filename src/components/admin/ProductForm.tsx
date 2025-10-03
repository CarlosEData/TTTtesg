import React, { useState, useEffect } from 'react';
import { ArrowLeft, Upload, X, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { api, Product, Category } from '../../lib/supabase';
import toast from 'react-hot-toast';

interface ProductFormProps {
  product?: Product | null;
  categories: Category[];
  onSuccess: () => void;
  onCancel: () => void;
}

interface FormData {
  name: string;
  description: string;
  price: number;
  original_price?: number;
  category_id: string;
  sizes: string[];
  stock_quantity: number;
  is_active: boolean;
  is_featured: boolean;
  status: 'in-stock' | 'pre-order' | 'out-of-stock';
}

export function ProductForm({ product, categories, onSuccess, onCancel }: ProductFormProps) {
  const [images, setImages] = useState<string[]>(product?.images || []);
  const [uploading, setUploading] = useState(false);
  const [newSize, setNewSize] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>({
    defaultValues: {
      name: product?.name || '',
      description: product?.description || '',
      price: product?.price || 0,
      original_price: product?.original_price || undefined,
      category_id: product?.category_id || '',
      sizes: product?.sizes || [],
      stock_quantity: product?.stock_quantity || 0,
      is_active: product?.is_active ?? true,
      is_featured: product?.is_featured || false,
      status: product?.status || 'in-stock'
    }
  });

  const watchedSizes = watch('sizes');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const fileName = `products/${Date.now()}-${file.name}`;
        return await api.uploadFile(file, 'products', fileName);
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      setImages([...images, ...uploadedUrls]);
      toast.success('Imagens enviadas com sucesso!');
    } catch (error: any) {
      toast.error('Erro ao enviar imagens');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const addSize = () => {
    if (newSize.trim() && !watchedSizes.includes(newSize.trim())) {
      setValue('sizes', [...watchedSizes, newSize.trim()]);
      setNewSize('');
    }
  };

  const removeSize = (size: string) => {
    setValue('sizes', watchedSizes.filter(s => s !== size));
  };

  const onSubmit = async (data: FormData) => {
    if (images.length === 0) {
      toast.error('Adicione pelo menos uma imagem do produto');
      return;
    }

    setIsSubmitting(true);
    try {
      const productData = {
        ...data,
        images,
        price: Number(data.price),
        original_price: data.original_price ? Number(data.original_price) : undefined,
        stock_quantity: Number(data.stock_quantity)
      };

      if (product) {
        await api.products.update(product.id, productData);
        toast.success('Produto atualizado com sucesso!');
      } else {
        await api.products.create(productData);
        toast.success('Produto criado com sucesso!');
      }

      onSuccess();
    } catch (error: any) {
      toast.error('Erro ao salvar produto');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onCancel}
          className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <h1 className="text-white font-black text-2xl font-lean-forward">
          {product ? 'EDITAR PRODUTO' : 'NOVO PRODUTO'}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            INFORMAÇÕES BÁSICAS
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                NOME DO PRODUTO *
              </label>
              <input
                {...register('name', { required: 'Nome é obrigatório' })}
                className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
                placeholder="Ex: Tênis Nike Air Max"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1 font-espera">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                CATEGORIA *
              </label>
              <select
                {...register('category_id', { required: 'Categoria é obrigatória' })}
                className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
              >
                <option value="">Selecione uma categoria</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category_id && (
                <p className="text-red-400 text-sm mt-1 font-espera">{errors.category_id.message}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-white font-bold mb-2 font-aquino">
              DESCRIÇÃO *
            </label>
            <textarea
              {...register('description', { required: 'Descrição é obrigatória' })}
              rows={4}
              className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
              placeholder="Descreva o produto detalhadamente..."
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1 font-espera">{errors.description.message}</p>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            PREÇOS E ESTOQUE
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 admin-form-grid">
            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                PREÇO ATUAL (R$) *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('price', { required: 'Preço é obrigatório', min: 0.01 })}
                className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
                placeholder="0.00"
              />
              {errors.price && (
                <p className="text-red-400 text-sm mt-1 font-espera">{errors.price.message}</p>
              )}
            </div>

            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                PREÇO ORIGINAL (R$)
              </label>
              <input
                type="number"
                step="0.01"
                {...register('original_price', { min: 0.01 })}
                className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                QUANTIDADE EM ESTOQUE *
              </label>
              <input
                type="number"
                {...register('stock_quantity', { required: 'Quantidade é obrigatória', min: 0 })}
                className="w-full py-2 lg:py-3 px-3 lg:px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera text-sm lg:text-base"
                placeholder="0"
              />
              {errors.stock_quantity && (
                <p className="text-red-400 text-sm mt-1 font-espera">{errors.stock_quantity.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Sizes */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            TAMANHOS DISPONÍVEIS
          </h2>
          
          <div className="flex items-center space-x-4 mb-4">
            <input
              type="text"
              value={newSize}
              onChange={(e) => setNewSize(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSize())}
              className="flex-1 py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
              placeholder="Ex: P, M, G, 38, 39..."
            />
            <button
              type="button"
              onClick={addSize}
              className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all flex items-center space-x-2 font-aquino"
            >
              <Plus size={16} />
              <span>ADICIONAR</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {watchedSizes.map((size) => (
              <span
                key={size}
                className="bg-gray-800 text-white px-3 py-1 rounded-lg flex items-center space-x-2 font-espera"
              >
                <span>{size}</span>
                <button
                  type="button"
                  onClick={() => removeSize(size)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            IMAGENS DO PRODUTO
          </h2>
          
          <div className="mb-6">
            <label className="block w-full">
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-gray-600 transition-colors cursor-pointer">
                <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-white font-bold mb-2 font-aquino">
                  CLIQUE PARA ENVIAR IMAGENS
                </p>
                <p className="text-gray-400 text-sm font-espera">
                  Formatos aceitos: JPG, PNG, WEBP (máx. 5MB cada)
                </p>
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>

          {uploading && (
            <div className="text-center py-4">
              <div className="text-white font-aquino">ENVIANDO IMAGENS...</div>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image}
                  alt={`Produto ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            STATUS E CONFIGURAÇÕES
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                STATUS DO PRODUTO
              </label>
              <select
                {...register('status')}
                className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
              >
                <option value="in-stock">Em Estoque</option>
                <option value="pre-order">Pré-venda</option>
                <option value="out-of-stock">Esgotado</option>
              </select>
            </div>

            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  {...register('is_active')}
                  className="w-5 h-5 text-white bg-gray-800 border-gray-700 rounded focus:ring-white focus:ring-2"
                />
                <span className="text-white font-aquino">PRODUTO ATIVO</span>
              </label>
            </div>

            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  {...register('is_featured')}
                  className="w-5 h-5 text-white bg-gray-800 border-gray-700 rounded focus:ring-white focus:ring-2"
                />
                <span className="text-white font-aquino">PRODUTO EM DESTAQUE</span>
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino"
          >
            CANCELAR
          </button>
          <button
            type="submit"
            disabled={isSubmitting || uploading}
            className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-aquino"
          >
            {isSubmitting ? 'SALVANDO...' : product ? 'ATUALIZAR PRODUTO' : 'CRIAR PRODUTO'}
          </button>
        </div>
      </form>
    </div>
  );
}