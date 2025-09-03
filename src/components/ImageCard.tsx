import React from 'react';
import { ExternalLink, Heart, MessageCircle, Share2, Eye, Calendar, Hash, User } from 'lucide-react';
import { ViralImage } from '../types/viral-image';

interface ImageCardProps {
  image: ViralImage;
  onImageClick?: (image: ViralImage) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image, onImageClick }) => {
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
      return date.toLocaleDateString('pt-BR');
    } catch {
      return dateStr;
    }
  };

  const platformColors = {
    instagram: 'from-purple-500 to-pink-500',
    facebook: 'from-blue-500 to-blue-600'
  };

  return (
    <div className="group bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image.imageUrl}
          alt={image.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
          onClick={() => onImageClick?.(image)}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Platform Badge */}
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r ${platformColors[image.platform]} text-white text-xs font-semibold shadow-lg`}>
          {image.platform.toUpperCase()}
        </div>

        {/* Engagement Score */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-bold">
          {image.engagementScore.toFixed(1)}% eng.
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-sm line-clamp-2">
            {image.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Author */}
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-gray-400" />
          <span className="text-white font-medium">@{image.author || 'Unknown'}</span>
          <span className="text-gray-400 text-sm">
            {formatNumber(image.authorFollowers)} seguidores
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center space-x-2 text-sm">
            <Eye className="h-4 w-4 text-blue-400" />
            <span className="text-gray-300">{formatNumber(image.viewsEstimate)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Heart className="h-4 w-4 text-red-400" />
            <span className="text-gray-300">{formatNumber(image.likesEstimate)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <MessageCircle className="h-4 w-4 text-green-400" />
            <span className="text-gray-300">{formatNumber(image.commentsEstimate)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Share2 className="h-4 w-4 text-yellow-400" />
            <span className="text-gray-300">{formatNumber(image.sharesEstimate)}</span>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(image.postDate)}</span>
        </div>

        {/* Hashtags */}
        {image.hashtags.length > 0 && (
          <div className="flex items-start space-x-2">
            <Hash className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
            <div className="flex flex-wrap gap-1">
              {image.hashtags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs px-2 py-1 bg-purple-500/30 text-purple-200 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {image.hashtags.length > 3 && (
                <span className="text-xs text-gray-400">
                  +{image.hashtags.length - 3} mais
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <a
            href={image.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium rounded-xl transition-all duration-200 hover:scale-105"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Ver Post</span>
          </a>
        </div>
      </div>
    </div>
  );
};