export interface WebsiteBlock {
  id: string;
  type: 'hero' | 'features' | 'testimonials' | 'pricing' | 'contact' | 'about' | 'custom';
  content: Record<string, unknown>;
  styling: {
    backgroundColor?: string;
    textColor?: string;
    padding?: string;
    margin?: string;
    borderRadius?: string;
  };
  responsive: {
    desktop: Record<string, unknown>;
    tablet: Record<string, unknown>;
    mobile: Record<string, unknown>;
  };
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
}

export interface WebsiteData {
  id: string;
  title: string;
  description: string;
  blocks: WebsiteBlock[];
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    fontSize: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage?: string;
  };
  analytics: {
    googleAnalytics?: string;
    facebookPixel?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface AISuggestion {
  id: string;
  type: 'content' | 'design' | 'seo' | 'performance';
  title: string;
  description: string;
  action: string;
  priority: 'low' | 'medium' | 'high';
  blockId?: string;
}

