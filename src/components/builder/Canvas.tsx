'use client'

import { useState } from 'react'
import { useDrop } from 'react-dnd'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Trash2, 
  Copy, 
  Move, 
  Eye, 
  EyeOff, 
  MoreVertical,
  Plus,
  GripVertical
} from 'lucide-react'
import { WebsiteData, WebsiteBlock } from '@/types/website'
import BlockRenderer from './BlockRenderer'

interface CanvasProps {
  websiteData: WebsiteData
  selectedBlock: string | null
  onBlockSelect: (blockId: string | null) => void
  onBlockUpdate: (blockId: string, updates: Partial<WebsiteBlock>) => void
  onBlockDelete: (blockId: string) => void
  onBlockReorder: (dragIndex: number, hoverIndex: number) => void
  previewMode: 'desktop' | 'tablet' | 'mobile'
}

export default function Canvas({
  websiteData,
  selectedBlock,
  onBlockSelect,
  onBlockUpdate,
  onBlockDelete,
  onBlockReorder,
  previewMode
}: CanvasProps) {
  const [hoveredBlock, setHoveredBlock] = useState<string | null>(null)
  const [showBlockLabels, setShowBlockLabels] = useState(true)

  const [{ isOver }, drop] = useDrop({
    accept: 'block',
    drop: (item: { type: string }) => {
      // Handle dropping new blocks
      console.log('Dropped block:', item.type)
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  })

  const getCanvasWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px'
      case 'tablet': return '768px'
      default: return '100%'
    }
  }

  const getCanvasMaxWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px'
      case 'tablet': return '768px'
      default: return '1200px'
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-100">
      {/* Canvas Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-sm font-medium text-gray-900">Canvas</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowBlockLabels(!showBlockLabels)}
                className={`p-1 rounded ${showBlockLabels ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
              >
                {showBlockLabels ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <span className="text-xs text-gray-500">
                {showBlockLabels ? 'Labels On' : 'Labels Off'}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">
              {websiteData.blocks.length} blocks
            </span>
          </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto p-6">
        <div className="flex justify-center">
          <div
            ref={drop}
            className={`relative bg-white shadow-lg transition-all duration-200 ${
              isOver ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
            }`}
            style={{
              width: getCanvasWidth(),
              maxWidth: getCanvasMaxWidth(),
              minHeight: '600px'
            }}
          >
            {/* Drop Zone Indicator */}
            {isOver && (
              <div className="absolute inset-0 bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center z-10">
                <div className="text-center">
                  <Plus className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-blue-600 font-medium">Drop block here</p>
                </div>
              </div>
            )}

            {/* Blocks */}
            <AnimatePresence>
              {websiteData.blocks.map((block, index) => (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative group ${
                    selectedBlock === block.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onMouseEnter={() => setHoveredBlock(block.id)}
                  onMouseLeave={() => setHoveredBlock(null)}
                  onClick={() => onBlockSelect(block.id)}
                >
                  {/* Block Label */}
                  {showBlockLabels && (
                    <div className="absolute -top-8 left-0 z-20">
                      <div className="flex items-center space-x-1 bg-gray-800 text-white text-xs px-2 py-1 rounded">
                        <GripVertical className="w-3 h-3" />
                        <span className="capitalize">{block.type}</span>
                      </div>
                    </div>
                  )}

                  {/* Block Actions */}
                  <AnimatePresence>
                    {(hoveredBlock === block.id || selectedBlock === block.id) && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute -top-10 right-0 z-30 flex items-center space-x-1 bg-white border border-gray-200 rounded-lg shadow-lg p-1"
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onBlockUpdate(block.id, { ...block })
                          }}
                          className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                          title="Duplicate"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onBlockDelete(block.id)
                          }}
                          className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle move/duplicate
                          }}
                          className="p-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded"
                          title="More options"
                        >
                          <MoreVertical className="w-3 h-3" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Block Content */}
                  <div className="relative">
                    <BlockRenderer
                      block={block}
                      previewMode={previewMode}
                      isSelected={selectedBlock === block.id}
                      isHovered={hoveredBlock === block.id}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Empty State */}
            {websiteData.blocks.length === 0 && (
              <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium mb-2">Start Building</h3>
                <p className="text-sm text-center max-w-sm">
                  Drag blocks from the left panel to start building your website
                </p>
              </div>
            )}

            {/* Add Block Button */}
            {websiteData.blocks.length > 0 && (
              <div className="flex justify-center py-8">
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Add Block</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
