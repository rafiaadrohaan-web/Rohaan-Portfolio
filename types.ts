export type VideoCategory = 'all' | 'sales-ads' | 'fb-reels' | 'ugc' | 'personal' | 'gaming';

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  category: VideoCategory;
  thumbnailUrl?: string;
  views?: string;
  clientName?: string;
  clientAvatar?: string;
  editingSoftware: string[];
  features: string[]; // e.g. ["3-Sec Hook", "Call-to-Action", "Motion Graphics", "Audio Polish"]
  duration?: string;
  featured?: boolean;
  retentionBoost?: string; // e.g. "3.8x ROAS"
  createdAt?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
  startingPrice: string;
  turnaround: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  channelName: string;
  subscribers: string;
  avatar: string;
  comment: string;
  rating: number;
  featuredVideoTitle?: string;
  totalViewsGenerated?: string;
}

export interface PricingEstimate {
  videoType: 'vsl' | 'fb-reels' | 'ugc' | 'personal';
  rawFootageLength: 'under30m' | '30to60m' | '1to2h' | '2hPlus';
  turnaroundTime: 'standard' | 'express' | 'urgent';
  addons: string[];
  notes: string;
}

