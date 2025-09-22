import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@ai-sdk/openai';
import { generateObject, streamText } from 'ai';
import { z } from 'zod';

const SuggestionSchema = z.object({
  suggestions: z.array(z.object({
    type: z.enum(['content', 'design', 'seo', 'performance']),
    title: z.string(),
    description: z.string(),
    action: z.string(),
    priority: z.enum(['low', 'medium', 'high']),
    blockType: z.string().optional()
  }))
});

export async function POST(request: NextRequest) {
  try {
    const { websiteData, blockType, context } = await request.json();
    
    const prompt = `
Analyze this website and provide AI-powered suggestions for improvement:

Website Data: ${JSON.stringify(websiteData, null, 2)}
Block Type: ${blockType || 'general'}
Context: ${context || 'general optimization'}

Please provide 5-8 specific, actionable suggestions for:
1. Content improvements (headlines, copy, CTAs)
2. Design enhancements (colors, spacing, layout)
3. SEO optimizations (meta tags, keywords, structure)
4. Performance improvements (loading speed, user experience)

Focus on conversion optimization and user experience. Make suggestions specific and actionable.
`;

    const result = await generateObject({
      model: openai('gpt-4o', {
        apiKey: process.env.OPENAI_API_KEY,
      }),
      schema: SuggestionSchema,
      prompt,
    });

    return NextResponse.json(result.object);
  } catch (error) {
    console.error('Error generating AI suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to generate AI suggestions' },
      { status: 500 }
    );
  }
}
