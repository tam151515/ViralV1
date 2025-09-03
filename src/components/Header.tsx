import React from 'react';
import { Search, TrendingUp, Instagram, Facebook } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-purple-400" />
              <button 
                onClick={onReset}
                className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hover:from-purple-300 hover:to-pink-300 transition-all duration-300"
              >
                VIRAL IMAGE FINDER
              </button>
            </div>
            <span className="hidden sm:block text-gray-300 text-sm font-medium px-3 py-1 bg-white/10 rounded-full backdrop-blur-sm">
              ARQV30 Enhanced v3.0
            </span>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 text-purple-300">
                <Instagram className="h-5 w-5" />
                <span className="text-sm font-medium">Instagram</span>
              </div>
              <div className="flex items-center space-x-1 text-blue-300">
                <Facebook className="h-5 w-5" />
                <span className="text-sm font-medium">Facebook</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};