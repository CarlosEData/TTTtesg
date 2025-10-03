import React, { useState, useEffect } from 'react';
import { Upload, Trash2, GripVertical } from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { api, HeroImage } from '../../lib/supabase';
import toast from 'react-hot-toast';

export function HeroManagement() {
  const [heroImages, setHeroImages] = useState<HeroImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadHeroImages();
  }, []);

  const loadHeroImages = async () => {
    try {
      const data = await api.heroImages.getAll();
      setHeroImages(data);
    } catch (error: any) {
      toast.error('Erro ao carregar imagens do banner');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      const uploadPromises = Array.from(files).map(async (file, index) => {
        const fileName = `hero/${Date.now()}-${file.name}`;
        const url = await api.uploadFile(file, 'hero', fileName);

        return await api.heroImages.create({
          url,
          alt_text: `Banner ${heroImages.length + index + 1}`,
          order_index: heroImages.length + index,
          is_active: true,
        });
      });

      await Promise.all(uploadPromises);
      toast.success('Imagens enviadas com sucesso!');
      loadHeroImages();
    } catch (error: any) {
      toast.error('Erro ao enviar imagens');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta imagem?')) return;

    try {
      await api.heroImages.delete(id);
      toast.success('Imagem excluída com sucesso!');
      loadHeroImages();
    } catch (error: any) {
      toast.error('Erro ao excluir imagem');
    }
  };

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(heroImages);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order_index for all items
    const updatedItems = items.map((item, index) => ({
      ...item,
      order_index: index,
    }));

    setHeroImages(updatedItems);

    try {
      await api.heroImages.updateOrder(
        updatedItems.map((item) => ({
          id: item.id,
          order_index: item.order_index,
        }))
      );
      toast.success('Ordem das imagens atualizada!');
    } catch (error: any) {
      toast.error('Erro ao atualizar ordem');
      loadHeroImages(); // Reload on error
    }
  };

  const toggleActive = async (image: HeroImage) => {
    try {
      await api.heroImages.update(image.id, { is_active: !image.is_active });
      toast.success(
        `Imagem ${image.is_active ? 'desativada' : 'ativada'} com sucesso!`
      );
      loadHeroImages();
    } catch (error: any) {
      toast.error('Erro ao atualizar imagem');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-white font-black text-2xl font-lean-forward">
          GERENCIAR BANNER PRINCIPAL
        </h1>
        <p className="text-gray-400 font-espera">
          Gerencie as imagens do carrossel da página inicial
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-white font-bold text-lg mb-6 font-aquino">
          ADICIONAR NOVAS IMAGENS
        </h2>

        <label className="block w-full">
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-gray-600 transition-colors cursor-pointer">
            <Upload size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-white font-bold mb-2 font-aquino">
              CLIQUE PARA ENVIAR IMAGENS
            </p>
            <p className="text-gray-400 text-sm font-espera">
              Formatos aceitos: JPG, PNG, WEBP (máx. 5MB cada)
              <br />
              Recomendado: 1920x1080px para melhor qualidade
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

        {uploading && (
          <div className="text-center py-4">
            <div className="text-white font-aquino">ENVIANDO IMAGENS...</div>
          </div>
        )}
      </div>

      {/* Images List */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-white font-bold text-lg mb-6 font-aquino">
          IMAGENS DO BANNER ({heroImages.length})
        </h2>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="text-white font-aquino">CARREGANDO IMAGENS...</div>
          </div>
        ) : heroImages.length === 0 ? (
          <div className="text-center py-8">
            <Upload size={48} className="mx-auto text-gray-400 mb-4" />
            <div className="text-gray-400 font-espera">
              Nenhuma imagem encontrada
            </div>
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="hero-images">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-4"
                >
                  {heroImages.map((image, index) => (
                    <Draggable
                      key={image.id}
                      draggableId={image.id}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`bg-gray-800 rounded-lg p-4 border border-gray-700 ${
                            snapshot.isDragging ? 'shadow-lg' : ''
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            {/* Drag Handle */}
                            <div
                              {...provided.dragHandleProps}
                              className="cursor-move"
                            >
                              <GripVertical
                                size={20}
                                className="text-gray-400"
                              />
                            </div>

                            {/* Image Preview */}
                            <img
                              src={image.url}
                              alt={image.alt_text || `Banner ${index + 1}`}
                              className="w-24 h-16 object-cover rounded-lg"
                            />

                            {/* Image Info */}
                            <div className="flex-1">
                              <div className="text-white font-bold font-aquino">
                                Banner {index + 1}
                              </div>
                              <div className="text-gray-400 text-sm font-espera">
                                {image.alt_text || 'Sem descrição'}
                              </div>
                            </div>

                            {/* Status */}
                            <div className="flex items-center space-x-2">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  image.is_active
                                    ? 'bg-green-400'
                                    : 'bg-red-400'
                                }`}
                              />
                              <span
                                className={`text-sm font-espera ${
                                  image.is_active
                                    ? 'text-green-400'
                                    : 'text-red-400'
                                }`}
                              >
                                {image.is_active ? 'Ativa' : 'Inativa'}
                              </span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => toggleActive(image)}
                                className={`px-3 py-1 rounded text-sm font-bold transition-colors font-aquino ${
                                  image.is_active
                                    ? 'bg-red-600 hover:bg-red-700 text-white'
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                                }`}
                              >
                                {image.is_active ? 'DESATIVAR' : 'ATIVAR'}
                              </button>
                              <button
                                onClick={() => handleDelete(image.id)}
                                className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                                title="Excluir"
                              >
                                <Trash2 size={16} className="text-white" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-blue-900/20 border border-blue-800 rounded-2xl p-6">
        <h3 className="text-blue-300 font-bold mb-3 font-aquino">
          INSTRUÇÕES DE USO
        </h3>
        <ul className="text-blue-200 space-y-2 font-espera">
          <li>• Arraste e solte as imagens para reordenar o carrossel</li>
          <li>
            • Use imagens com resolução mínima de 1920x1080px para melhor
            qualidade
          </li>
          <li>• Mantenha apenas imagens ativas visíveis no site</li>
          <li>• Recomendamos no máximo 5-7 imagens para melhor performance</li>
        </ul>
      </div>
    </div>
  );
}
