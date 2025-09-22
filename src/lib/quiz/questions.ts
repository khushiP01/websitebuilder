import { QuizStep } from '@/types/quiz';

export const quizSteps: QuizStep[] = [
  {
    id: 'business-discovery',
    title: 'Tell us about your business',
    description: 'Help us understand what you do and who you serve',
    questions: [
      {
        id: 'businessType',
        question: 'What type of business are you building?',
        type: 'select',
        required: true,
        options: [
          { value: 'saas', label: 'SaaS Product', description: 'Software as a Service' },
          { value: 'ecommerce', label: 'E-commerce Store', description: 'Online retail business' },
          { value: 'service', label: 'Service Business', description: 'Consulting, agency, or freelance' },
          { value: 'nonprofit', label: 'Non-profit', description: 'Charity or social cause' },
          { value: 'blog', label: 'Content/Blog', description: 'Media or educational content' },
          { value: 'portfolio', label: 'Portfolio', description: 'Personal or creative portfolio' }
        ]
      },
      {
        id: 'industry',
        question: 'What industry are you in?',
        type: 'input',
        required: true,
        placeholder: 'e.g., Healthcare, Finance, Education, Technology...'
      },
      {
        id: 'targetAudience',
        question: 'Who is your target audience?',
        type: 'input',
        required: true,
        placeholder: 'e.g., Small business owners, Marketing managers, Developers...'
      },
      {
        id: 'valueProposition',
        question: 'What is your main value proposition?',
        type: 'textarea',
        required: true,
        placeholder: 'e.g., Save 10 hours per week with our automation tool...'
      }
    ]
  },
  {
    id: 'brand-style',
    title: 'Define your brand style',
    description: 'Help us create a website that matches your brand personality',
    questions: [
      {
        id: 'brandPersonality',
        question: 'What best describes your brand personality?',
        type: 'select',
        required: true,
        options: [
          { value: 'professional', label: 'Professional', description: 'Formal and business-like' },
          { value: 'creative', label: 'Creative', description: 'Artistic and innovative' },
          { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
          { value: 'luxury', label: 'Luxury', description: 'Premium and exclusive' },
          { value: 'tech', label: 'Tech', description: 'Modern and cutting-edge' }
        ]
      },
      {
        id: 'designStyle',
        question: 'What design style appeals to you?',
        type: 'select',
        required: true,
        options: [
          { value: 'minimalist', label: 'Minimalist', description: 'Clean and simple' },
          { value: 'bold', label: 'Bold', description: 'Eye-catching and vibrant' },
          { value: 'classic', label: 'Classic', description: 'Traditional and timeless' },
          { value: 'modern', label: 'Modern', description: 'Contemporary and sleek' },
          { value: 'playful', label: 'Playful', description: 'Fun and energetic' }
        ]
      },
      {
        id: 'copywritingStyle',
        question: 'What copywriting style resonates with your brand?',
        type: 'select',
        required: true,
        options: [
          { value: 'direct', label: 'Direct Response', description: 'High-converting, benefit-focused copy' },
          { value: 'storytelling', label: 'Storytelling', description: 'Narrative-driven, emotional connection' },
          { value: 'technical', label: 'Technical/Professional', description: 'Feature-focused, detailed' },
          { value: 'conversational', label: 'Conversational', description: 'Friendly, approachable tone' },
          { value: 'urgent', label: 'Urgency-Driven', description: 'Creates FOMO and immediate action' }
        ]
      }
    ]
  },
  {
    id: 'content-features',
    title: 'Content and features',
    description: 'Tell us what content and features you need',
    questions: [
      {
        id: 'mustHaveFeatures',
        question: 'What features are essential for your website?',
        type: 'multi-select',
        required: true,
        options: [
          { value: 'contact-form', label: 'Contact Form' },
          { value: 'newsletter', label: 'Newsletter Signup' },
          { value: 'blog', label: 'Blog/News Section' },
          { value: 'testimonials', label: 'Customer Testimonials' },
          { value: 'pricing', label: 'Pricing Plans' },
          { value: 'portfolio', label: 'Portfolio/Gallery' },
          { value: 'faq', label: 'FAQ Section' },
          { value: 'chat', label: 'Live Chat' },
          { value: 'booking', label: 'Appointment Booking' },
          { value: 'ecommerce', label: 'E-commerce/Shop' }
        ]
      },
      {
        id: 'contentSections',
        question: 'What content sections do you need?',
        type: 'multi-select',
        required: true,
        options: [
          { value: 'about', label: 'About Us' },
          { value: 'services', label: 'Services/Products' },
          { value: 'team', label: 'Team' },
          { value: 'case-studies', label: 'Case Studies' },
          { value: 'resources', label: 'Resources/Downloads' },
          { value: 'careers', label: 'Careers' },
          { value: 'contact', label: 'Contact Information' },
          { value: 'location', label: 'Location/Map' }
        ]
      },
      {
        id: 'callToAction',
        question: 'What is your primary call-to-action?',
        type: 'input',
        required: true,
        placeholder: 'e.g., Get Started, Contact Us, Download Now, Book a Call...'
      },
      {
        id: 'socialProof',
        question: 'Do you want to include social proof elements?',
        type: 'select',
        required: true,
        options: [
          { value: 'true', label: 'Yes, include testimonials and reviews' },
          { value: 'false', label: 'No, keep it simple' }
        ]
      }
    ]
  }
];

