import { openai } from '@ai-sdk/openai';
import { generateObject, streamText } from 'ai';
import { z } from 'zod';
import { QuizData } from '@/types/quiz';
import { WebsiteData, WebsiteBlock } from '@/types/website';

// Schema for website content generation
const WebsiteContentSchema = z.object({
  hero: z.object({
    headline: z.string().describe('Compelling headline that captures attention'),
    subheadline: z.string().describe('Supporting subheadline that explains the value'),
    cta: z.string().describe('Clear call-to-action button text'),
    heroImage: z.string().describe('Description of hero image for design reference')
  }),
  features: z.array(z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().describe('Icon name for the feature')
  })).min(2).max(5),
  testimonials: z.array(z.object({
    quote: z.string(),
    author: z.string(),
    company: z.string()
  })).min(1).max(3),
  about: z.object({
    title: z.string(),
    description: z.string(),
    values: z.array(z.string()).min(2).max(4)
  }),
  contact: z.object({
    title: z.string(),
    description: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    address: z.string().optional()
  })
});

// Copywriting style prompts
const copywritingStylePrompts = {
  direct: 'Use direct response copywriting with clear benefits, urgency, and strong calls-to-action. Focus on conversion optimization.',
  storytelling: 'Use storytelling approach with customer success stories and emotional connections. Create a narrative that resonates.',
  technical: 'Use technical, professional language with detailed features and specifications. Focus on expertise and authority.',
  conversational: 'Use friendly, conversational tone that feels like talking to a friend. Keep it simple and approachable.',
  urgent: 'Create urgency with limited-time offers, scarcity, and immediate action triggers. Use FOMO tactics effectively.'
};

// Brand personality prompts
const brandPersonalityPrompts = {
  professional: 'Maintain a formal, business-like tone with clean, corporate design elements.',
  creative: 'Use artistic, innovative language with bold, creative design elements.',
  friendly: 'Keep a warm, approachable tone with welcoming, inclusive design.',
  luxury: 'Use premium, exclusive language with sophisticated, high-end design elements.',
  tech: 'Use modern, cutting-edge language with sleek, technological design elements.'
};

export async function generateWebsiteContent(quizData: QuizData): Promise<WebsiteData> {
  const copywritingStyle = copywritingStylePrompts[quizData.copywritingStyle];
  const brandPersonality = brandPersonalityPrompts[quizData.brandPersonality];
  
  const prompt = `
Create a high-converting website for a ${quizData.businessType} business in the ${quizData.industry} industry.

Business Details:
- Target Audience: ${quizData.targetAudience}
- Value Proposition: ${quizData.valueProposition}
- Copywriting Style: ${copywritingStyle}
- Brand Personality: ${brandPersonality}
- Design Style: ${quizData.designStyle}
- Must-Have Features: ${quizData.mustHaveFeatures.join(', ')}
- Content Sections: ${quizData.contentSections.join(', ')}
- Primary CTA: ${quizData.callToAction}
- Include Social Proof: ${quizData.socialProof ? 'Yes' : 'No'}

Requirements:
- Make it conversion-focused and persuasive
- Use the specified copywriting style consistently
- Include relevant features and benefits
- Create compelling testimonials if social proof is enabled
- Focus on the target audience's pain points
- Make the content specific, actionable, and tailored
- Include SEO-optimized content
- Ensure the tone matches the brand personality

Generate content that will help this business convert visitors into customers.
`;

  try {
    const result = await generateObject({
      model: openai('gpt-4o', {
        apiKey: process.env.OPENAI_API_KEY,
      }),
      schema: WebsiteContentSchema,
      prompt,
    });

    // Convert the generated content into WebsiteData format
    const websiteData: WebsiteData = {
      id: `website-${Date.now()}`,
      title: `${quizData.industry} ${quizData.businessType} Website`,
      description: result.object.hero.subheadline,
      blocks: [
        {
          id: 'hero-1',
          type: 'hero',
          content: result.object.hero,
          styling: {
            backgroundColor: '#ffffff',
            textColor: '#000000',
            padding: '80px 20px'
          },
          responsive: {
            desktop: {},
            tablet: {},
            mobile: {}
          },
          position: { x: 0, y: 0 },
          size: { width: 100, height: 60 }
        },
        {
          id: 'features-1',
          type: 'features',
          content: { features: result.object.features },
          styling: {
            backgroundColor: '#f8f9fa',
            textColor: '#000000',
            padding: '60px 20px'
          },
          responsive: {
            desktop: {},
            tablet: {},
            mobile: {}
          },
          position: { x: 0, y: 60 },
          size: { width: 100, height: 40 }
        },
        {
          id: 'about-1',
          type: 'about',
          content: result.object.about,
          styling: {
            backgroundColor: '#ffffff',
            textColor: '#000000',
            padding: '60px 20px'
          },
          responsive: {
            desktop: {},
            tablet: {},
            mobile: {}
          },
          position: { x: 0, y: 100 },
          size: { width: 100, height: 30 }
        },
        {
          id: 'testimonials-1',
          type: 'testimonials',
          content: { testimonials: result.object.testimonials },
          styling: {
            backgroundColor: '#f8f9fa',
            textColor: '#000000',
            padding: '60px 20px'
          },
          responsive: {
            desktop: {},
            tablet: {},
            mobile: {}
          },
          position: { x: 0, y: 130 },
          size: { width: 100, height: 30 }
        },
        {
          id: 'contact-1',
          type: 'contact',
          content: result.object.contact,
          styling: {
            backgroundColor: '#ffffff',
            textColor: '#000000',
            padding: '60px 20px'
          },
          responsive: {
            desktop: {},
            tablet: {},
            mobile: {}
          },
          position: { x: 0, y: 160 },
          size: { width: 100, height: 40 }
        }
      ],
      theme: {
        primaryColor: '#3b82f6',
        secondaryColor: '#1e40af',
        fontFamily: 'Inter, sans-serif',
        fontSize: '16px'
      },
      seo: {
        title: result.object.hero.headline,
        description: result.object.hero.subheadline,
        keywords: [quizData.industry, quizData.businessType, quizData.targetAudience]
      },
      analytics: {},
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return websiteData;
  } catch (error) {
    console.error('Error generating website content:', error);
    throw new Error('Failed to generate website content. Please try again.');
  }
}

export async function generateContentSuggestions(context: string, blockType: string): Promise<string> {
  const result = await streamText({
    model: openai('gpt-4o', {
      apiKey: process.env.OPENAI_API_KEY,
    }),
    prompt: `Suggest content improvements for a ${blockType} section with the following context: ${context}. Provide 3 specific, actionable suggestions.`,
    maxTokens: 200
  });

  let suggestions = '';
  for await (const delta of result.textStream) {
    suggestions += delta;
  }

  return suggestions;
}

