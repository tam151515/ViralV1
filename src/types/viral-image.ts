export interface ViralImage {
  id: string;
  imageUrl: string;
  postUrl: string;
  platform: 'instagram' | 'facebook';
  title: string;
  description: string;
  engagementScore: number;
  viewsEstimate: number;
  likesEstimate: number;
  commentsEstimate: number;
  sharesEstimate: number;
  author: string;
  authorFollowers: number;
  postDate: string;
  hashtags: string[];
  imagePath?: string;
  screenshotPath?: string;
  extractedAt: string;
}

export interface SearchConfig {
  maxImages: number;
  minEngagement: number;
  extractImages: boolean;
  platforms: ('instagram' | 'facebook')[];
}

export interface SearchStats {
  totalFound: number;
  instagramCount: number;
  facebookCount: number;
  averageEngagement: number;
  topHashtags: string[];
}