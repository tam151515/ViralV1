import React from 'react';
import { Search, Instagram, Facebook, TrendingUp } from 'lucide-react';

interface LoadingStateProps {
  currentStep?: string;
  progress?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  currentStep = 'Iniciando busca...', 
  progress = 0 
}) => {
  const steps = [
    { icon: Search, text: 'Buscando imagens virais...', color: 'text-purple-400' },
    { icon: Instagram, text: 'Analisando posts do Instagram...', color: 'text-purple-400' },
    { icon: Facebook, text: 'Analisando posts do Facebook...', color: 'text-blue-400' },
    { icon: TrendingUp, text: 'Calculando engajamento...', color: 'text-green-400' }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-8">
      {/* Main Loading Animation */}
      <div className="relative">
        <div className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <TrendingUp className="h-8 w-8 text-purple-400 animate-pulse" />
        </div>
      </div>

      {/* Current Step */}
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold text-white">{currentStep}</h3>
        <p className="text-gray-400 text-sm">Isso pode levar alguns minutos...</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md">
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="text-center text-gray-400 text-sm mt-2">
          {Math.round(progress)}% concluído
        </div>
      </div>

      {/* Steps Animation */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center space-x-3 opacity-60">
            <step.icon className={`h-5 w-5 ${step.color} animate-pulse`} />
            <span className="text-gray-300 text-sm">{step.text}</span>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-white/5 rounded-xl p-4 max-w-md text-center">
        <p className="text-gray-300 text-sm">
          💡 <strong>Dica:</strong> Quanto mais específica for sua busca, melhores serão os resultados!
        </p>
      </div>
    </div>
  );
};