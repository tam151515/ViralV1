export const PLATFORM_COLORS = {
  instagram: {
    gradient: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-500',
    text: 'text-purple-400',
    border: 'border-purple-400'
  },
  facebook: {
    gradient: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-500',
    text: 'text-blue-400',
    border: 'border-blue-400'
  }
} as const;

export const ENGAGEMENT_THRESHOLDS = {
  low: 1,
  medium: 5,
  high: 15,
  viral: 30
} as const;

export const SAMPLE_QUERIES = [
  'curso gratis marketing digital',
  'masterclass empreendedorismo',
  'aula gratuita Instagram',
  'workshop online negócios',
  'treinamento vendas online',
  'mentoria gratuita',
  'webinar marketing',
  'curso dropshipping gratis'
] as const;

export const DEFAULT_SEARCH_CONFIG = {
  maxImages: 20,
  minEngagement: 10,
  extractImages: true,
  platforms: ['instagram', 'facebook'] as const
};

export const API_ENDPOINTS = {
  serper: 'https://google.serper.dev/images',
  googleCSE: 'https://www.googleapis.com/customsearch/v1',
  apify: 'https://api.apify.com/v2/acts'
} as const;