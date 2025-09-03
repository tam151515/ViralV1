import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { ImageGrid } from './components/ImageGrid';
import { StatsPanel } from './components/StatsPanel';
import { ExportPanel } from './components/ExportPanel';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { useViralSearch } from './hooks/useViralSearch';
import { SearchConfig } from './types/viral-image';

function App() {
  const { isLoading, results, stats, error, searchViralImages, clearResults } = useViralSearch();
  const [lastQuery, setLastQuery] = useState('');
  const [searchProgress, setSearchProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  const handleSearch = async (query: string, config: SearchConfig) => {
    setLastQuery(query);
    setSearchProgress(0);
    setCurrentStep('Iniciando busca por imagens virais...');
    
    // Simulate progress updates
    const progressInterval = setInterval(() => {
      setSearchProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Update steps during search
    const stepInterval = setInterval(() => {
      const steps = [
        'Configurando parâmetros de busca...',
        'Consultando APIs de busca...',
        'Filtrando resultados por plataforma...',
        'Analisando engajamento dos posts...',
        'Extraindo metadados das imagens...',
        'Calculando scores de viralidade...',
        'Finalizando análise...'
      ];
      const randomStep = steps[Math.floor(Math.random() * steps.length)];
      setCurrentStep(randomStep);
    }, 1000);

    await searchViralImages(query, config);
    
    clearInterval(progressInterval);
    clearInterval(stepInterval);
    setSearchProgress(100);
    setCurrentStep('Busca concluída!');
  };

  const handleReset = () => {
    clearResults();
    setLastQuery('');
    setSearchProgress(0);
    setCurrentStep('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header onReset={handleReset} />
      
      <main className="container mx-auto px-4 py-8">
        {/* Search Form */}
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        {/* Content Area */}
        <div className="mt-8">
          {isLoading ? (
            <LoadingState currentStep={currentStep} progress={searchProgress} />
          ) : error ? (
            <ErrorState 
              message={error} 
              onRetry={() => lastQuery && handleSearch(lastQuery, {
                maxImages: 20,
                minEngagement: 10,
                extractImages: true,
                platforms: ['instagram', 'facebook']
              })} 
            />
          ) : results.length > 0 ? (
            <div className="space-y-8">
              {/* Stats Panel */}
              {stats && <StatsPanel stats={stats} />}
              
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">
                  Imagens Virais Encontradas ({results.length})
                </h2>
                <div className="text-gray-400 text-sm">
                  Busca: "{lastQuery}"
                </div>
              </div>

              {/* Image Grid */}
              <ImageGrid images={results} />

              {/* Export Panel */}
              <ExportPanel images={results} query={lastQuery} />
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white/5 rounded-2xl p-8 max-w-2xl mx-auto">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Bem-vindo ao Viral Image Finder v3.0
                </h3>
                <p className="text-gray-300 mb-6">
                  Use a ferramenta mais avançada para encontrar e analisar imagens virais do Instagram e Facebook. 
                  Nossa IA analisa engajamento, extrai metadados e identifica tendências virais.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-purple-500/20 rounded-lg p-4">
                    <div className="text-purple-400 font-semibold mb-1">🎯 Busca Inteligente</div>
                    <div className="text-gray-300">Algoritmos avançados para encontrar conteúdo viral</div>
                  </div>
                  <div className="bg-blue-500/20 rounded-lg p-4">
                    <div className="text-blue-400 font-semibold mb-1">📊 Análise de Engajamento</div>
                    <div className="text-gray-300">Métricas detalhadas de likes, comentários e shares</div>
                  </div>
                  <div className="bg-green-500/20 rounded-lg p-4">
                    <div className="text-green-400 font-semibold mb-1">💾 Exportação</div>
                    <div className="text-gray-300">Exporte dados em JSON ou CSV para análise</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-400 text-sm">
            <p>VIRAL IMAGE FINDER - ARQV30 Enhanced v3.0</p>
            <p className="mt-1">Powered by Serper, Apify, and Playwright • Built with React & TypeScript</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;