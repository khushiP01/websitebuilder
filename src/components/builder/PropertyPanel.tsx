'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  X, 
  Palette, 
  Type, 
  Layout, 
  Image as ImageIcon,
  Settings,
  Eye,
  Code,
  Smartphone,
  Tablet,
  Monitor
} from 'lucide-react'
import { WebsiteBlock } from '@/types/website'
import ColorPicker from './ColorPicker'
import FontSelector from './FontSelector'
import SpacingControls from './SpacingControls'

interface PropertyPanelProps {
  block: WebsiteBlock
  onBlockUpdate: (updates: Partial<WebsiteBlock>) => void
  onClose: () => void
}

export default function PropertyPanel({ block, onBlockUpdate, onClose }: PropertyPanelProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'layout' | 'responsive'>('content')

  const tabs = [
    { id: 'content', label: 'Content', icon: Type },
    { id: 'style', label: 'Style', icon: Palette },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'responsive', label: 'Responsive', icon: Smartphone }
  ]

  const handleContentUpdate = (field: string, value: any) => {
    onBlockUpdate({
      content: {
        ...block.content,
        [field]: value
      }
    })
  }

  const handleStyleUpdate = (field: string, value: any) => {
    onBlockUpdate({
      styling: {
        ...block.styling,
        [field]: value
      }
    })
  }

  const renderContentTab = () => {
    switch (block.type) {
      case 'hero':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Headline</label>
              <input
                type="text"
                value={block.content.headline || ''}
                onChange={(e) => handleContentUpdate('headline', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your headline"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subheadline</label>
              <textarea
                value={block.content.subheadline || ''}
                onChange={(e) => handleContentUpdate('subheadline', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Enter your subheadline"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
              <input
                type="text"
                value={block.content.cta || ''}
                onChange={(e) => handleContentUpdate('cta', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Get Started, Learn More"
              />
            </div>
          </div>
        )

      case 'features':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700">Features</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm">Add Feature</button>
            </div>
            {(block.content.features || []).map((feature: any, index: number) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="space-y-3">
                  <input
                    type="text"
                    value={feature.title || ''}
                    onChange={(e) => {
                      const newFeatures = [...(block.content.features || [])]
                      newFeatures[index] = { ...feature, title: e.target.value }
                      handleContentUpdate('features', newFeatures)
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Feature title"
                  />
                  <textarea
                    value={feature.description || ''}
                    onChange={(e) => {
                      const newFeatures = [...(block.content.features || [])]
                      newFeatures[index] = { ...feature, description: e.target.value }
                      handleContentUpdate('features', newFeatures)
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={2}
                    placeholder="Feature description"
                  />
                </div>
              </div>
            ))}
          </div>
        )

      case 'testimonials':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700">Testimonials</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm">Add Testimonial</button>
            </div>
            {(block.content.testimonials || []).map((testimonial: any, index: number) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="space-y-3">
                  <textarea
                    value={testimonial.quote || ''}
                    onChange={(e) => {
                      const newTestimonials = [...(block.content.testimonials || [])]
                      newTestimonials[index] = { ...testimonial, quote: e.target.value }
                      handleContentUpdate('testimonials', newTestimonials)
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={3}
                    placeholder="Customer testimonial"
                  />
                  <input
                    type="text"
                    value={testimonial.author || ''}
                    onChange={(e) => {
                      const newTestimonials = [...(block.content.testimonials || [])]
                      newTestimonials[index] = { ...testimonial, author: e.target.value }
                      handleContentUpdate('testimonials', newTestimonials)
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Customer name"
                  />
                  <input
                    type="text"
                    value={testimonial.company || ''}
                    onChange={(e) => {
                      const newTestimonials = [...(block.content.testimonials || [])]
                      newTestimonials[index] = { ...testimonial, company: e.target.value }
                      handleContentUpdate('testimonials', newTestimonials)
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Company name"
                  />
                </div>
              </div>
            ))}
          </div>
        )

      default:
        return (
          <div className="text-center py-8 text-gray-500">
            <p>Content editing not available for this block type.</p>
          </div>
        )
    }
  }

  const renderStyleTab = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
        <ColorPicker
          value={block.styling.backgroundColor || '#ffffff'}
          onChange={(color) => handleStyleUpdate('backgroundColor', color)}
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
        <ColorPicker
          value={block.styling.textColor || '#000000'}
          onChange={(color) => handleStyleUpdate('textColor', color)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
        <FontSelector
          value="Inter"
          onChange={(font) => handleStyleUpdate('fontFamily', font)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Padding</label>
        <SpacingControls
          value={block.styling.padding || '40px 20px'}
          onChange={(padding) => handleStyleUpdate('padding', padding)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Border Radius</label>
        <input
          type="text"
          value={block.styling.borderRadius || '0px'}
          onChange={(e) => handleStyleUpdate('borderRadius', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., 8px, 12px, 50%"
        />
      </div>
    </div>
  )

  const renderLayoutTab = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
        <input
          type="text"
          value={`${block.size.width}%`}
          onChange={(e) => {
            const width = parseInt(e.target.value.replace('%', ''))
            onBlockUpdate({ size: { ...block.size, width } })
          }}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
        <input
          type="text"
          value={`${block.size.height}%`}
          onChange={(e) => {
            const height = parseInt(e.target.value.replace('%', ''))
            onBlockUpdate({ size: { ...block.size, height } })
          }}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={block.position.x}
            onChange={(e) => onBlockUpdate({ position: { ...block.position, x: parseInt(e.target.value) } })}
            className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="X"
          />
          <input
            type="number"
            value={block.position.y}
            onChange={(e) => onBlockUpdate({ position: { ...block.position, y: parseInt(e.target.value) } })}
            className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Y"
          />
        </div>
      </div>
    </div>
  )

  const renderResponsiveTab = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Smartphone className="w-4 h-4" />
        <span className="text-sm font-medium">Mobile</span>
      </div>
      <div className="pl-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Padding</label>
          <input
            type="text"
            value={block.responsive.mobile?.padding || '20px 10px'}
            onChange={(e) => onBlockUpdate({
              responsive: {
                ...block.responsive,
                mobile: { ...block.responsive.mobile, padding: e.target.value }
              }
            })}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2 mb-4">
        <Tablet className="w-4 h-4" />
        <span className="text-sm font-medium">Tablet</span>
      </div>
      <div className="pl-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Padding</label>
          <input
            type="text"
            value={block.responsive.tablet?.padding || '30px 15px'}
            onChange={(e) => onBlockUpdate({
              responsive: {
                ...block.responsive,
                tablet: { ...block.responsive.tablet, padding: e.target.value }
              }
            })}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2 mb-4">
        <Monitor className="w-4 h-4" />
        <span className="text-sm font-medium">Desktop</span>
      </div>
      <div className="pl-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Padding</label>
          <input
            type="text"
            value={block.responsive.desktop?.padding || '40px 20px'}
            onChange={(e) => onBlockUpdate({
              responsive: {
                ...block.responsive,
                desktop: { ...block.responsive.desktop, padding: e.target.value }
              }
            })}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 capitalize">{block.type} Block</h3>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'content' && renderContentTab()}
          {activeTab === 'style' && renderStyleTab()}
          {activeTab === 'layout' && renderLayoutTab()}
          {activeTab === 'responsive' && renderResponsiveTab()}
        </motion.div>
      </div>
    </div>
  )
}
