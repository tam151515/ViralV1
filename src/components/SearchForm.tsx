import React, { useState } from 'react';
import { Search, Settings, Sparkles, Instagram, Facebook, Filter } from 'lucide-react';
import { SearchConfig } from '../types/viral-image';

interface SearchFormProps {
  onSearch: (query: string, config: SearchConfig) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<SearchConfig>({
    maxImages: 20,
    minEngagement: 10,
    extractImages: true,
    platforms: ['instagram', 'facebook']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), config);
    }
  };

  const sampleQueries = [
    'curso gratis marketing digital',
    'masterclass empreendedorismo',
    'aula gratuita Instagram',
    'workshop online negócios'
  ];

  const togglePlatform = (platform: 'instagram' | 'facebook') => {
    setConfig(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Encontrar Imagens Virais</h2>
          <p className="text-gray-300">Descubra conteúdo viral no Instagram e Facebook com análise de engajamento</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Digite sua busca (ex: curso gratis marketing digital)"
              className="w-full pl-12 pr-4 py-4 bg-white/20 border border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              disabled={isLoading}
            />
          </div>

          {/* Sample Queries */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-300 mr-2">Exemplos:</span>
            {sampleQueries.map((sample, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setQuery(sample)}
                className="px-3 py-1 text-xs bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-full transition-all duration-200 hover:scale-105"
                disabled={isLoading}
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Platform Selection */}
          <div className="flex items-center justify-center space-x-4">
            <button
              type="button"
              onClick={() => togglePlatform('instagram')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                config.platforms.includes('instagram')
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
              disabled={isLoading}
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram</span>
            </button>
            <button
              type="button"
              onClick={() => togglePlatform('facebook')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                config.platforms.includes('facebook')
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
              disabled={isLoading}
            >
              <Facebook className="h-4 w-4" />
              <span>Facebook</span>
            </button>
          </div>

          {/* Advanced Settings Toggle */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
              disabled={isLoading}
            >
              <Settings className="h-4 w-4" />
              <span>Configurações Avançadas</span>
            </button>
          </div>

          {/* Advanced Settings */}
          {showAdvanced && (
            <div className="bg-white/5 rounded-2xl p-6 space-y-4 border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Máximo de Imagens
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={config.maxImages}
                    onChange={(e) => setConfig(prev => ({ ...prev, maxImages: parseInt(e.target.value) || 20 }))}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Engajamento Mínimo (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={config.minEngagement}
                    onChange={(e) => setConfig(prev => ({ ...prev, minEngagement: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="extractImages"
                  checked={config.extractImages}
                  onChange={(e) => setConfig(prev => ({ ...prev, extractImages: e.target.checked }))}
                  className="rounded text-purple-500 focus:ring-purple-400"
                  disabled={isLoading}
                />
                <label htmlFor="extractImages" className="text-sm text-gray-300">
                  Extrair e salvar imagens localmente
                </label>
              </div>
            </div>
          )}

          {/* Search Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isLoading || !query.trim() || config.platforms.length === 0}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>Buscar Imagens Virais</span>
                  </>
                )}
              </div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};