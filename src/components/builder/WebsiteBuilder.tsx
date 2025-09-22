'use client'

import { useState, useEffect } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Eye, 
  Code, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Plus, 
  Settings, 
  Save,
  Download,
  Sparkles,
  Palette,
  Type,
  Layout,
  Image as ImageIcon
} from 'lucide-react'
import { WebsiteData, WebsiteBlock } from '@/types/website'
import BlockPalette from './BlockPalette'
import Canvas from './Canvas'
import PropertyPanel from './PropertyPanel'
import PreviewMode from './PreviewMode'

type PreviewMode = 'desktop' | 'tablet' | 'mobile'
type ViewMode = 'design' | 'preview' | 'code'

export default function WebsiteBuilder() {
  const [websiteData, setWebsiteData] = useState<WebsiteData | null>(null)
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null)
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop')
  const [viewMode, setViewMode] = useState<ViewMode>('design')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const storedWebsite = localStorage.getItem('generatedWebsite')
    if (storedWebsite) {
      setWebsiteData(JSON.parse(storedWebsite))
    }
    setIsLoading(false)
  }, [])

  const handleBlockAdd = (blockType: string) => {
    if (!websiteData) return

    const newBlock: WebsiteBlock = {
      id: `block-${Date.now()}`,
      type: blockType as any,
      content: getDefaultBlockContent(blockType),
      styling: {
        backgroundColor: '#ffffff',
        textColor: '#000000',
        padding: '40px 20px'
      },
      responsive: {
        desktop: {},
        tablet: {},
        mobile: {}
      },
      position: { x: 0, y: websiteData.blocks.length * 100 },
      size: { width: 100, height: 40 }
    }

    setWebsiteData({
      ...websiteData,
      blocks: [...websiteData.blocks, newBlock]
    })
  }

  const handleBlockUpdate = (blockId: string, updates: Partial<WebsiteBlock>) => {
    if (!websiteData) return

    setWebsiteData({
      ...websiteData,
      blocks: websiteData.blocks.map(block =>
        block.id === blockId ? { ...block, ...updates } : block
      )
    })
  }

  const handleBlockDelete = (blockId: string) => {
    if (!websiteData) return

    setWebsiteData({
      ...websiteData,
      blocks: websiteData.blocks.filter(block => block.id !== blockId)
    })
    setSelectedBlock(null)
  }

  const handleBlockReorder = (dragIndex: number, hoverIndex: number) => {
    if (!websiteData) return

    const draggedBlock = websiteData.blocks[dragIndex]
    const newBlocks = [...websiteData.blocks]
    newBlocks.splice(dragIndex, 1)
    newBlocks.splice(hoverIndex, 0, draggedBlock)

    setWebsiteData({
      ...websiteData,
      blocks: newBlocks
    })
  }

  const handleSave = async () => {
    if (!websiteData) return

    setIsSaving(true)
    try {
      localStorage.setItem('generatedWebsite', JSON.stringify(websiteData))
      // Here you would typically save to a database
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    } catch (error) {
      console.error('Error saving website:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const getDefaultBlockContent = (blockType: string) => {
    switch (blockType) {
      case 'hero':
        return {
          headline: 'Your Amazing Headline',
          subheadline: 'Compelling subheadline that explains your value',
          cta: 'Get Started',
          heroImage: 'Hero image description'
        }
      case 'features':
        return {
          features: [
            { title: 'Feature 1', description: 'Description of feature 1', icon: 'star' },
            { title: 'Feature 2', description: 'Description of feature 2', icon: 'heart' },
            { title: 'Feature 3', description: 'Description of feature 3', icon: 'zap' }
          ]
        }
      case 'testimonials':
        return {
          testimonials: [
            { quote: 'Amazing product!', author: 'John Doe', company: 'Company Inc.' },
            { quote: 'Highly recommended!', author: 'Jane Smith', company: 'Startup Co.' }
          ]
        }
      case 'pricing':
        return {
          plans: [
            { name: 'Basic', price: '$29', features: ['Feature 1', 'Feature 2'] },
            { name: 'Pro', price: '$99', features: ['All Basic', 'Feature 3', 'Feature 4'] }
          ]
        }
      case 'contact':
        return {
          title: 'Get In Touch',
          description: 'We\'d love to hear from you',
          email: 'hello@example.com',
          phone: '+1 (555) 123-4567'
        }
      default:
        return {}
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading website builder...</p>
        </div>
      </div>
    )
  }

  if (!websiteData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Website Found</h2>
          <p className="text-gray-600 mb-6">It looks like you haven't generated a website yet.</p>
          <a href="/quiz" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg">
            Start Building Your Website
          </a>
        </div>
      </div>
    )
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-50">
        {/* Top Toolbar */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-50">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-bold text-gray-900">Website Builder</span>
              </div>
              <div className="h-6 w-px bg-gray-300" />
              <span className="text-sm text-gray-600">{websiteData.title}</span>
            </div>

            <div className="flex items-center space-x-2">
              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('design')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'design' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Layout className="w-4 h-4 inline mr-1" />
                  Design
                </button>
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'preview' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Eye className="w-4 h-4 inline mr-1" />
                  Preview
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'code' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Code className="w-4 h-4 inline mr-1" />
                  Code
                </button>
              </div>

              {/* Preview Mode Toggle */}
              {viewMode === 'design' && (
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
              )}

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg disabled:opacity-50"
                >
                  <Save className="w-4 h-4 mr-1" />
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
                <button className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex h-[calc(100vh-64px)]">
          {/* Left Sidebar - Block Palette */}
          {viewMode === 'design' && (
            <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
              <BlockPalette onBlockAdd={handleBlockAdd} />
            </div>
          )}

          {/* Center - Canvas */}
          <div className="flex-1 flex flex-col">
            {viewMode === 'design' && (
              <Canvas
                websiteData={websiteData}
                selectedBlock={selectedBlock}
                onBlockSelect={setSelectedBlock}
                onBlockUpdate={handleBlockUpdate}
                onBlockDelete={handleBlockDelete}
                onBlockReorder={handleBlockReorder}
                previewMode={previewMode}
              />
            )}
            {viewMode === 'preview' && (
              <PreviewMode websiteData={websiteData} />
            )}
            {viewMode === 'code' && (
              <div className="flex-1 p-6">
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-auto h-full">
                  <pre>{JSON.stringify(websiteData, null, 2)}</pre>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Property Panel */}
          {viewMode === 'design' && selectedBlock && (
            <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
              <PropertyPanel
                block={websiteData.blocks.find(b => b.id === selectedBlock)!}
                onBlockUpdate={(updates) => handleBlockUpdate(selectedBlock, updates)}
                onClose={() => setSelectedBlock(null)}
              />
            </div>
          )}
        </div>
      </div>
    </DndProvider>
  )
}
