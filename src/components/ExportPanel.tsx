import React from 'react';
import { Download, FileText, Database } from 'lucide-react';
import { ViralImage } from '../types/viral-image';

interface ExportPanelProps {
  images: ViralImage[];
  query: string;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ images, query }) => {
  const exportToJSON = () => {
    const data = {
      query,
      extractedAt: new Date().toISOString(),
      totalImages: images.length,
      images: images.map(img => ({
        ...img,
        imagePath: undefined, // Remove local paths for web export
        screenshotPath: undefined
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `viral_images_${query.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    const headers = [
      'Platform', 'Author', 'Title', 'Description', 'Engagement Score',
      'Views', 'Likes', 'Comments', 'Shares', 'Followers', 'Post Date', 'Post URL', 'Image URL', 'Hashtags'
    ];

    const csvData = images.map(img => [
      img.platform,
      img.author,
      `"${img.title.replace(/"/g, '""')}"`,
      `"${img.description.replace(/"/g, '""')}"`,
      img.engagementScore,
      img.viewsEstimate,
      img.likesEstimate,
      img.commentsEstimate,
      img.sharesEstimate,
      img.authorFollowers,
      img.postDate,
      img.postUrl,
      img.imageUrl,
      `"${img.hashtags.join(', ')}"`
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `viral_images_${query.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
        <Download className="h-5 w-5 text-purple-400" />
        <span>Exportar Resultados</span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={exportToJSON}
          className="flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105"
        >
          <Database className="h-5 w-5" />
          <div className="text-left">
            <div className="font-semibold">Exportar JSON</div>
            <div className="text-xs opacity-80">Dados estruturados completos</div>
          </div>
        </button>

        <button
          onClick={exportToCSV}
          className="flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105"
        >
          <FileText className="h-5 w-5" />
          <div className="text-left">
            <div className="font-semibold">Exportar CSV</div>
            <div className="text-xs opacity-80">Planilha para análise</div>
          </div>
        </button>
      </div>

      <div className="mt-4 text-center text-gray-400 text-sm">
        {images.length} imagens prontas para exportação
      </div>
    </div>
  );
};