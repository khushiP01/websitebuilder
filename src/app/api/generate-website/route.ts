import { NextRequest, NextResponse } from 'next/server';
import { generateWebsiteContent } from '@/lib/ai/generator';
import { QuizData } from '@/types/quiz';

export async function POST(request: NextRequest) {
  try {
    const quizData: QuizData = await request.json();
    
    // Validate required fields
    if (!quizData.businessType || !quizData.industry || !quizData.targetAudience) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is available
    if (!process.env.OPENAI_API_KEY) {
      console.error('OpenAI API key is missing from environment variables');
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    // Generate website content
    const websiteData = await generateWebsiteContent(quizData);
    
    return NextResponse.json(websiteData);
  } catch (error) {
    console.error('Error in generate-website API:', error);
    return NextResponse.json(
      { error: 'Failed to generate website content' },
      { status: 500 }
    );
  }
}

