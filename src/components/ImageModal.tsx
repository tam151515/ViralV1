import React from 'react';
import { X, ExternalLink, Heart, MessageCircle, Share2, Eye, Calendar, Hash, User, Download } from 'lucide-react';
import { ViralImage } from '../types/viral-image';

interface ImageModalProps {
  image: ViralImage;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Data não disponível';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const platformColors = {
    instagram: 'from-purple-500 to-pink-500',
    facebook: 'from-blue-500 to-blue-600'
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/20">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${platformColors[image.platform]} text-white text-sm font-semibold`}>
              {image.platform.toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-white">Detalhes da Imagem Viral</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
          >
            <X className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
              <img
                src={image.imageUrl}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm font-bold">
                {image.engagementScore.toFixed(1)}% engagement
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={image.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Ver Post Original</span>
              </a>
              <button
                onClick={() => window.open(image.imageUrl, '_blank')}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105"
              >
                <Download className="h-4 w-4" />
                <span>Baixar Imagem</span>
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Title and Description */}
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{image.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{image.description}</p>
            </div>

            {/* Author Info */}
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center space-x-3 mb-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-white font-semibold">@{image.author || 'Unknown'}</span>
              </div>
              <div className="text-gray-300 text-sm">
                {formatNumber(image.authorFollowers)} seguidores
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="bg-white/5 rounded-xl p-4">
              <h4 className="text-white font-semibold mb-3 flex items-center space-x-2">
                <span>Estatísticas de Engajamento</span>
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4 text-blue-400" />
                  <div>
                    <div className="text-white font-medium">{formatNumber(image.viewsEstimate)}</div>
                    <div className="text-gray-400 text-xs">Visualizações</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-red-400" />
                  <div>
                    <div className="text-white font-medium">{formatNumber(image.likesEstimate)}</div>
                    <div className="text-gray-400 text-xs">Curtidas</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4 text-green-400" />
                  <div>
                    <div className="text-white font-medium">{formatNumber(image.commentsEstimate)}</div>
                    <div className="text-gray-400 text-xs">Comentários</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Share2 className="h-4 w-4 text-yellow-400" />
                  <div>
                    <div className="text-white font-medium">{formatNumber(image.sharesEstimate)}</div>
                    <div className="text-gray-400 text-xs">Compartilhamentos</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center space-x-2 text-gray-300">
              <Calendar className="h-4 w-4" />
              <span>Postado em {formatDate(image.postDate)}</span>
            </div>

            {/* Hashtags */}
            {image.hashtags.length > 0 && (
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-3 flex items-center space-x-2">
                  <Hash className="h-4 w-4" />
                  <span>Hashtags</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {image.hashtags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-500/30 text-purple-200 text-sm rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};