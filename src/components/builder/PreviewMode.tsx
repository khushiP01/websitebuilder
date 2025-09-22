'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Smartphone, Tablet, Monitor, ExternalLink, Share2 } from 'lucide-react'
import { WebsiteData } from '@/types/website'
import BlockRenderer from './BlockRenderer'

interface PreviewModeProps {
  websiteData: WebsiteData
}

export default function PreviewMode({ websiteData }: PreviewModeProps) {
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [isFullscreen, setIsFullscreen] = useState(false)

  const getPreviewWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px'
      case 'tablet': return '768px'
      default: return '100%'
    }
  }

  const getPreviewMaxWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px'
      case 'tablet': return '768px'
      default: return '1200px'
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: websiteData.title,
          text: websiteData.description,
          url: window.location.href
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Preview Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-sm font-medium text-gray-900">Preview</h3>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  previewMode === 'mobile' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  previewMode === 'tablet' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  previewMode === 'desktop' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg"
            >
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="flex justify-center">
          <motion.div
            key={previewMode}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white shadow-lg"
            style={{
              width: getPreviewWidth(),
              maxWidth: getPreviewMaxWidth(),
              minHeight: '600px'
            }}
          >
            {/* Website Header */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">{websiteData.title}</h1>
                  <p className="text-sm text-gray-600">{websiteData.description}</p>
                </div>
                <div className="text-xs text-gray-500">
                  {previewMode === 'mobile' && '375px'}
                  {previewMode === 'tablet' && '768px'}
                  {previewMode === 'desktop' && 'Desktop'}
                </div>
              </div>
            </div>

            {/* Website Content */}
            <div className="relative">
              {websiteData.blocks.map((block, index) => (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BlockRenderer
                    block={block}
                    previewMode={previewMode}
                    isSelected={false}
                    isHovered={false}
                  />
                </motion.div>
              ))}
            </div>

            {/* Website Footer */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="text-center text-sm text-gray-600">
                <p>© 2024 {websiteData.title}. All rights reserved.</p>
                <div className="mt-2 flex justify-center space-x-4">
                  <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                  <a href="#" className="hover:text-gray-900">Terms of Service</a>
                  <a href="#" className="hover:text-gray-900">Contact</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Overlay */}
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="bg-white rounded-lg shadow-2xl max-w-6xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Fullscreen Preview</h3>
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              {websiteData.blocks.map((block, index) => (
                <BlockRenderer
                  key={block.id}
                  block={block}
                  previewMode="desktop"
                  isSelected={false}
                  isHovered={false}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
