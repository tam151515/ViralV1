import { useState, useCallback } from 'react';
import { ViralImage, SearchConfig, SearchStats } from '../types/viral-image';
import { generateMockViralImages } from '../utils/mock-data';

export const useViralSearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ViralImage[]>([]);
  const [stats, setStats] = useState<SearchStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const searchViralImages = useCallback(async (query: string, config: SearchConfig) => {
    if (!query.trim()) {
      setError('Please enter a search query');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults([]);
    setStats(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));

      // Generate mock data based on query and config
      const mockResults = generateMockViralImages(query, config);
      
      // Calculate stats
      const instagramCount = mockResults.filter(img => img.platform === 'instagram').length;
      const facebookCount = mockResults.filter(img => img.platform === 'facebook').length;
      const averageEngagement = mockResults.reduce((sum, img) => sum + img.engagementScore, 0) / mockResults.length;
      
      // Get top hashtags
      const allHashtags = mockResults.flatMap(img => img.hashtags);
      const hashtagCounts = allHashtags.reduce((acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const topHashtags = Object.entries(hashtagCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([tag]) => tag);

      const searchStats: SearchStats = {
        totalFound: mockResults.length,
        instagramCount,
        facebookCount,
        averageEngagement: Math.round(averageEngagement * 100) / 100,
        topHashtags
      };

      setResults(mockResults);
      setStats(searchStats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during search');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setStats(null);
    setError(null);
  }, []);

  return {
    isLoading,
    results,
    stats,
    error,
    searchViralImages,
    clearResults
  };
};