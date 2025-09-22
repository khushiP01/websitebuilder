export interface QuizData {
  // Business Discovery
  businessType: 'saas' | 'ecommerce' | 'service' | 'nonprofit' | 'blog' | 'portfolio';
  industry: string;
  targetAudience: string;
  valueProposition: string;
  
  // Brand & Style
  brandPersonality: 'professional' | 'creative' | 'friendly' | 'luxury' | 'tech';
  colorPreferences: string[];
  designStyle: 'minimalist' | 'bold' | 'classic' | 'modern' | 'playful';
  copywritingStyle: 'direct' | 'storytelling' | 'technical' | 'conversational' | 'urgent';
  
  // Content & Features
  mustHaveFeatures: string[];
  contentSections: string[];
  callToAction: string;
  socialProof: boolean;
  
  // Technical Requirements
  integrations: string[];
  seoRequirements: string[];
  performanceNeeds: 'basic' | 'advanced' | 'enterprise';
}

export interface QuizQuestion {
  id: keyof QuizData;
  question: string;
  type: 'select' | 'input' | 'textarea' | 'multi-select' | 'color-picker';
  options?: Array<{ value: string; label: string; description?: string }>;
  placeholder?: string;
  required?: boolean;
  conditional?: {
    dependsOn: keyof QuizData;
    showWhen: unknown;
  };
}

export interface QuizStep {
  id: string;
  title: string;
  questions: QuizQuestion[];
  description?: string;
}

