import React from 'react';
import { TrendingUp, Users, Target, Award, Instagram, Facebook } from 'lucide-react';
import { SearchStats } from '../types/viral-image';

interface StatsPanelProps {
  stats: SearchStats;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const statCards = [
    {
      icon: Target,
      label: 'Total Encontradas',
      value: stats.totalFound,
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-400'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: stats.instagramCount,
      color: 'from-purple-500 to-pink-500',
      textColor: 'text-purple-400'
    },
    {
      icon: Facebook,
      label: 'Facebook',
      value: stats.facebookCount,
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-400'
    },
    {
      icon: TrendingUp,
      label: 'Engajamento Médio',
      value: `${stats.averageEngagement.toFixed(1)}%`,
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-400'
    }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
        <Award className="h-5 w-5 text-purple-400" />
        <span>Estatísticas da Busca</span>
      </h3>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg">
                  {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
                </div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top Hashtags */}
      {stats.topHashtags.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-3">Top Hashtags</h4>
          <div className="flex flex-wrap gap-2">
            {stats.topHashtags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-200 text-sm rounded-full border border-purple-400/30"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Platform Distribution Chart */}
      <div className="mt-6">
        <h4 className="text-white font-semibold mb-3">Distribuição por Plataforma</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Instagram className="h-4 w-4 text-purple-400" />
              <span className="text-gray-300">Instagram</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(stats.instagramCount / stats.totalFound) * 100}%` }}
                />
              </div>
              <span className="text-white text-sm w-8">{stats.instagramCount}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Facebook className="h-4 w-4 text-blue-400" />
              <span className="text-gray-300">Facebook</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(stats.facebookCount / stats.totalFound) * 100}%` }}
                />
              </div>
              <span className="text-white text-sm w-8">{stats.facebookCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};