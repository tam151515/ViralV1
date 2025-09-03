import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
      <div className="p-4 bg-red-500/20 rounded-full">
        <AlertCircle className="h-12 w-12 text-red-400" />
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold text-white">Erro na Busca</h3>
        <p className="text-gray-400 max-w-md">{message}</p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Tentar Novamente</span>
        </button>
      )}

      <div className="bg-white/5 rounded-xl p-4 max-w-md">
        <h4 className="text-white font-semibold mb-2">Dicas para melhores resultados:</h4>
        <ul className="text-gray-300 text-sm space-y-1">
          <li>• Use termos específicos como "curso gratis"</li>
          <li>• Inclua palavras-chave relevantes</li>
          <li>• Verifique sua conexão com a internet</li>
          <li>• Tente diferentes combinações de termos</li>
        </ul>
      </div>
    </div>
  );
};