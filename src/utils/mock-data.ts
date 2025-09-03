import { ViralImage, SearchConfig } from '../types/viral-image';

const mockAuthors = [
  'viral_creator', 'trend_master', 'social_guru', 'content_king', 'digital_nomad',
  'influence_hub', 'creative_mind', 'brand_builder', 'growth_hacker', 'viral_storm'
];

const mockHashtags = [
  'viral', 'trending', 'masterclass', 'curso', 'gratis', 'online', 'marketing',
  'digital', 'success', 'motivation', 'entrepreneur', 'business', 'growth',
  'instagram', 'facebook', 'social', 'media', 'content', 'creator'
];

const sampleImages = [
  'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
  'https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg',
  'https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg',
  'https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg',
  'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg',
  'https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg',
  'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg',
  'https://images.pexels.com/photos/3184299/pexels-photo-3184299.jpeg'
];

export const generateMockViralImages = (query: string, config: SearchConfig): ViralImage[] => {
  const results: ViralImage[] = [];
  const count = Math.min(config.maxImages, 20);

  for (let i = 0; i < count; i++) {
    const platform = config.platforms[Math.floor(Math.random() * config.platforms.length)];
    const author = mockAuthors[Math.floor(Math.random() * mockAuthors.length)];
    const engagementScore = Math.random() * 100 + config.minEngagement;
    const likes = Math.floor(Math.random() * 50000) + 1000;
    const comments = Math.floor(Math.random() * 5000) + 100;
    const shares = Math.floor(Math.random() * 2000) + 50;
    const views = Math.floor(Math.random() * 100000) + 5000;
    const followers = Math.floor(Math.random() * 500000) + 10000;
    
    const postHashtags = mockHashtags
      .sort(() => 0.5 - Math.random())
      .slice(0, 3 + Math.floor(Math.random() * 5));

    const imageIndex = i % sampleImages.length;
    
    const viralImage: ViralImage = {
      id: `viral-${i}-${Date.now()}`,
      imageUrl: sampleImages[imageIndex],
      postUrl: platform === 'instagram' 
        ? `https://instagram.com/p/${generateRandomId()}/`
        : `https://facebook.com/photo.php?fbid=${generateRandomId()}`,
      platform,
      title: `${query} - ${platform} viral post #${i + 1}`,
      description: `Amazing ${query} content that went viral on ${platform}. ${engagementScore.toFixed(1)}% engagement rate!`,
      engagementScore: Math.round(engagementScore * 100) / 100,
      viewsEstimate: views,
      likesEstimate: likes,
      commentsEstimate: comments,
      sharesEstimate: shares,
      author,
      authorFollowers: followers,
      postDate: generateRandomDate(),
      hashtags: postHashtags,
      extractedAt: new Date().toISOString()
    };

    results.push(viralImage);
  }

  return results.sort((a, b) => b.engagementScore - a.engagementScore);
};

const generateRandomId = (): string => {
  return Math.random().toString(36).substr(2, 10);
};

const generateRandomDate = (): string => {
  const now = new Date();
  const randomDays = Math.floor(Math.random() * 30); // Last 30 days
  const date = new Date(now.getTime() - randomDays * 24 * 60 * 60 * 1000);
  return date.toISOString();
};