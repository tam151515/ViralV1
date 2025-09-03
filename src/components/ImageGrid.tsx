import React from 'react';
import { ViralImage } from '../types/viral-image';
import { ImageCard } from './ImageCard';
import { ImageModal } from './ImageModal';
import { useState } from 'react';

interface ImageGridProps {
  images: ViralImage[];
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<ViralImage | null>(null);

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg">Nenhuma imagem viral encontrada</div>
        <div className="text-gray-500 text-sm mt-2">
          Tente ajustar os filtros ou usar termos de busca diferentes
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            image={image}
            onImageClick={setSelectedImage}
          />
        ))}
      </div>

      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
};