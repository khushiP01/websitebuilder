'use client'

import { motion } from 'framer-motion'
import { WebsiteBlock } from '@/types/website'

interface BlockRendererProps {
  block: WebsiteBlock
  previewMode: 'desktop' | 'tablet' | 'mobile'
  isSelected: boolean
  isHovered: boolean
}

export default function BlockRenderer({ 
  block, 
  previewMode, 
  isSelected, 
  isHovered 
}: BlockRendererProps) {
  const renderBlockContent = () => {
    switch (block.type) {
      case 'hero':
        return (
          <div 
            className="text-center py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {block.content.headline || 'Your Amazing Headline'}
            </h1>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              {block.content.subheadline || 'Compelling subheadline that explains your value'}
            </p>
            <button className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors">
              {block.content.cta || 'Get Started'}
            </button>
          </div>
        )

      case 'features':
        return (
          <div 
            className="py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {(block.content.features || []).map((feature: any, index: number) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✨</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 'testimonials':
        return (
          <div 
            className="py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {(block.content.testimonials || []).map((testimonial: any, index: number) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
                  <p className="text-gray-600 mb-4 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-semibold">
                        {testimonial.author?.charAt(0) || 'A'}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.author}</p>
                      <p className="text-sm text-gray-600">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'pricing':
        return (
          <div 
            className="py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">Pricing Plans</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {(block.content.plans || []).map((plan: any, index: number) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-sm border">
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-6">{plan.price}</div>
                  <ul className="space-y-3 mb-8">
                    {(plan.features || []).map((feature: string, featureIndex: number) => (
                      <li key={featureIndex} className="flex items-center">
                        <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-green-600 text-xs">✓</span>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        )

      case 'contact':
        return (
          <div 
            className="py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">{block.content.title || 'Get In Touch'}</h2>
              <p className="text-lg mb-8 opacity-90">
                {block.content.description || 'We\'d love to hear from you'}
              </p>
              <div className="space-y-4">
                <p className="text-lg">📧 {block.content.email || 'hello@example.com'}</p>
                {block.content.phone && (
                  <p className="text-lg">📞 {block.content.phone}</p>
                )}
                {block.content.address && (
                  <p className="text-lg">📍 {block.content.address}</p>
                )}
              </div>
            </div>
          </div>
        )

      case 'about':
        return (
          <div 
            className="py-16 px-8"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">{block.content.title || 'About Us'}</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
                {block.content.description || 'We are a company dedicated to providing excellent service and innovative solutions.'}
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {(block.content.values || []).map((value: string, index: number) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-900">{value}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div 
            className="py-16 px-8 text-center"
            style={{
              backgroundColor: block.styling.backgroundColor,
              color: block.styling.textColor,
              padding: block.styling.padding
            }}
          >
            <h3 className="text-2xl font-bold mb-4">Custom Block</h3>
            <p className="text-gray-600">This is a custom block type: {block.type}</p>
          </div>
        )
    }
  }

  return (
    <motion.div
      className={`relative transition-all duration-200 ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      } ${isHovered ? 'ring-1 ring-gray-300' : ''}`}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {renderBlockContent()}
      
      {/* Selection Overlay */}
      {isSelected && (
        <div className="absolute inset-0 bg-blue-500 bg-opacity-10 pointer-events-none" />
      )}
    </motion.div>
  )
}
