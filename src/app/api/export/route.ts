import { NextRequest, NextResponse } from 'next/server';
import { WebsiteData } from '@/types/website';

export async function POST(request: NextRequest) {
  try {
    const { websiteData, format } = await request.json();
    
    if (!websiteData) {
      return NextResponse.json(
        { error: 'Website data is required' },
        { status: 400 }
      );
    }

    switch (format) {
      case 'html':
        return exportAsHTML(websiteData);
      case 'react':
        return exportAsReact(websiteData);
      case 'json':
        return exportAsJSON(websiteData);
      default:
        return NextResponse.json(
          { error: 'Invalid export format' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Error exporting website:', error);
    return NextResponse.json(
      { error: 'Failed to export website' },
      { status: 500 }
    );
  }
}

function exportAsHTML(websiteData: WebsiteData) {
  const html = generateHTML(websiteData);
  
  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
      'Content-Disposition': `attachment; filename="${websiteData.title.toLowerCase().replace(/\s+/g, '-')}.html"`
    }
  });
}

function exportAsReact(websiteData: WebsiteData) {
  const reactCode = generateReactCode(websiteData);
  
  return new NextResponse(reactCode, {
    headers: {
      'Content-Type': 'text/plain',
      'Content-Disposition': `attachment; filename="${websiteData.title.toLowerCase().replace(/\s+/g, '-')}.tsx"`
    }
  });
}

function exportAsJSON(websiteData: WebsiteData) {
  return NextResponse.json(websiteData, {
    headers: {
      'Content-Disposition': `attachment; filename="${websiteData.title.toLowerCase().replace(/\s+/g, '-')}.json"`
    }
  });
}

function generateHTML(websiteData: WebsiteData): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${websiteData.seo.title}</title>
    <meta name="description" content="${websiteData.seo.description}">
    <meta name="keywords" content="${websiteData.seo.keywords.join(', ')}">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { font-family: ${websiteData.theme.fontFamily}; }
        .primary-color { color: ${websiteData.theme.primaryColor}; }
        .secondary-color { color: ${websiteData.theme.secondaryColor}; }
    </style>
</head>
<body>
    ${websiteData.blocks.map(block => generateBlockHTML(block)).join('\n')}
    
    <footer class="bg-gray-900 text-white py-12 mt-24">
        <div class="container mx-auto px-4 text-center">
            <p>&copy; 2024 ${websiteData.title}. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>`;
}

function generateBlockHTML(block: any): string {
  switch (block.type) {
    case 'hero':
      return `
    <section class="text-center py-16 px-8" style="background-color: ${block.styling.backgroundColor}; color: ${block.styling.textColor}; padding: ${block.styling.padding};">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">${block.content.headline}</h1>
        <p class="text-xl mb-8 opacity-90 max-w-3xl mx-auto">${block.content.subheadline}</p>
        <button class="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors">
            ${block.content.cta}
        </button>
    </section>`;

    case 'features':
      return `
    <section class="py-16 px-8" style="background-color: ${block.styling.backgroundColor}; color: ${block.styling.textColor}; padding: ${block.styling.padding};">
        <h2 class="text-3xl font-bold text-center mb-12">Features</h2>
        <div class="grid md:grid-cols-3 gap-8">
            ${block.content.features.map((feature: any) => `
                <div class="text-center">
                    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span class="text-2xl">✨</span>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">${feature.title}</h3>
                    <p class="text-gray-600">${feature.description}</p>
                </div>
            `).join('')}
        </div>
    </section>`;

    case 'testimonials':
      return `
    <section class="py-16 px-8" style="background-color: ${block.styling.backgroundColor}; color: ${block.styling.textColor}; padding: ${block.styling.padding};">
        <h2 class="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div class="grid md:grid-cols-2 gap-8">
            ${block.content.testimonials.map((testimonial: any) => `
                <div class="bg-white p-6 rounded-lg shadow-sm border">
                    <p class="text-gray-600 mb-4 italic">"${testimonial.quote}"</p>
                    <div class="flex items-center">
                        <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <span class="text-blue-600 font-semibold">${testimonial.author.charAt(0)}</span>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">${testimonial.author}</p>
                            <p class="text-sm text-gray-600">${testimonial.company}</p>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    </section>`;

    case 'contact':
      return `
    <section class="py-16 px-8" style="background-color: ${block.styling.backgroundColor}; color: ${block.styling.textColor}; padding: ${block.styling.padding};">
        <div class="text-center">
            <h2 class="text-3xl font-bold mb-6">${block.content.title}</h2>
            <p class="text-lg mb-8 opacity-90">${block.content.description}</p>
            <div class="space-y-4">
                <p class="text-lg">📧 ${block.content.email}</p>
                ${block.content.phone ? `<p class="text-lg">📞 ${block.content.phone}</p>` : ''}
                ${block.content.address ? `<p class="text-lg">📍 ${block.content.address}</p>` : ''}
            </div>
        </div>
    </section>`;

    default:
      return `<section class="py-16 px-8"><p>Custom block: ${block.type}</p></section>`;
  }
}

function generateReactCode(websiteData: WebsiteData): string {
  return `import React from 'react';

const ${websiteData.title.replace(/\s+/g, '')} = () => {
  return (
    <div className="min-h-screen">
      ${websiteData.blocks.map(block => generateReactBlock(block)).join('\n')}
    </div>
  );
};

export default ${websiteData.title.replace(/\s+/g, '')};`;
}

function generateReactBlock(block: any): string {
  switch (block.type) {
    case 'hero':
      return `
      <section className="text-center py-16 px-8" style={{ backgroundColor: '${block.styling.backgroundColor}', color: '${block.styling.textColor}', padding: '${block.styling.padding}' }}>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{block.content.headline}</h1>
        <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">{block.content.subheadline}</p>
        <button className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors">
          {block.content.cta}
        </button>
      </section>`;

    default:
      return `<section className="py-16 px-8"><p>Custom block: ${block.type}</p></section>`;
  }
}
