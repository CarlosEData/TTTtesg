import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, FolderOpen, Upload, X } from 'lucide-react';
import { api, Category } from '../../lib/supabase';
import toast from 'react-hot-toast';

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    slug: '',
    image_url: ''
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.categories.getAll();
      setCategories(data);
    } catch (error: any) {
      toast.error('Erro ao carregar categorias');
    } finally {
      setIsLoading(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const categoryData = {
        ...formData,
        slug: formData.slug || generateSlug(formData.name),
        is_active: true
      };

      if (editingCategory) {
        await api.categories.update(editingCategory.id, categoryData);
        toast.success('Categoria atualizada com sucesso!');
      } else {
        await api.categories.create(categoryData);
        toast.success('Categoria criada com sucesso!');
      }

      setShowForm(false);
      setEditingCategory(null);
      setFormData({ name: '', description: '', slug: '' });
      loadCategories();
    } catch (error: any) {
      toast.error('Erro ao salvar categoria');
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      slug: category.slug,
      image_url: category.image_url || ''
    });
    setImagePreview(category.image_url || '');
    setShowForm(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileName = `categories/${Date.now()}-${file.name}`;
      const imageUrl = await api.uploadFile(file, 'products', fileName);
      
      setFormData({ ...formData, image_url: imageUrl });
      setImagePreview(imageUrl);
      toast.success('Imagem enviada com sucesso!');
    } catch (error: any) {
      toast.error('Erro ao enviar imagem');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, image_url: '' });
    setImagePreview('');
  };
  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta categoria?')) return;

    try {
      await api.categories.delete(id);
      toast.success('Categoria excluída com sucesso!');
      loadCategories();
    } catch (error: any) {
      toast.error('Erro ao excluir categoria');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '', slug: '', image_url: '' });
    setImagePreview('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-white font-black text-2xl font-lean-forward">
            GERENCIAR CATEGORIAS
          </h1>
          <p className="text-gray-400 font-espera">
            {categories.length} categorias cadastradas
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all flex items-center space-x-2 font-aquino"
        >
          <Plus size={20} />
          <span>NOVA CATEGORIA</span>
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-white font-bold text-lg mb-6 font-aquino">
            {editingCategory ? 'EDITAR CATEGORIA' : 'NOVA CATEGORIA'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-bold mb-2 font-aquino">
                  NOME DA CATEGORIA *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      name: e.target.value,
                      slug: generateSlug(e.target.value)
                    });
                  }}
                  className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
                  placeholder="Ex: Tênis"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-bold mb-2 font-aquino">
                  SLUG (URL)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
                  placeholder="tenis"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                DESCRIÇÃO
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full py-3 px-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 font-espera"
                placeholder="Descrição da categoria..."
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-white font-bold mb-2 font-aquino">
                IMAGEM DA CATEGORIA
              </label>
              
              {!imagePreview ? (
                <label className="block w-full">
                  <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-colors cursor-pointer">
                    <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-white font-bold mb-1 font-aquino">
                      CLIQUE PARA ENVIAR IMAGEM
                    </p>
                    <p className="text-gray-400 text-sm font-espera">
                      JPG, PNG, WEBP (máx. 5MB)
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              ) : (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              
              {uploading && (
                <div className="text-center py-2">
                  <div className="text-white font-aquino">ENVIANDO...</div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 font-aquino"
              >
                CANCELAR
              </button>
              <button
                type="submit"
                className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all font-aquino"
              >
                {editingCategory ? 'ATUALIZAR' : 'CRIAR CATEGORIA'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="text-white font-aquino">CARREGANDO CATEGORIAS...</div>
          </div>
        ) : categories.length === 0 ? (
          <div className="p-8 text-center">
            <FolderOpen size={48} className="mx-auto text-gray-400 mb-4" />
            <div className="text-gray-400 font-espera">Nenhuma categoria encontrada</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800 border-b border-gray-700">
                <tr>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">CATEGORIA</th>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">SLUG</th>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">DESCRIÇÃO</th>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">IMAGEM</th>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">STATUS</th>
                  <th className="text-left py-4 px-6 text-white font-bold font-aquino">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                    <td className="py-4 px-6">
                      <div className="text-white font-bold font-aquino">{category.name}</div>
                    </td>
                    <td className="py-4 px-6">
                      <code className="text-gray-300 bg-gray-800 px-2 py-1 rounded font-espera">
                        {category.slug}
                      </code>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-gray-300 font-espera">
                        {category.description || '-'}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {category.image_url ? (
                        <img
                          src={category.image_url}
                          alt={category.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                          <span className="text-gray-400 text-xs font-espera">Sem imagem</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${category.is_active ? 'bg-green-400' : 'bg-red-400'}`} />
                        <span className={`text-sm font-espera ${category.is_active ? 'text-green-400' : 'text-red-400'}`}>
                          {category.is_active ? 'Ativa' : 'Inativa'}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit size={16} className="text-white" />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={16} className="text-white" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}