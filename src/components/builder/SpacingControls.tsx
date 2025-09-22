'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

interface SpacingControlsProps {
  value: string
  onChange: (spacing: string) => void
}

export default function SpacingControls({ value, onChange }: SpacingControlsProps) {
  const [isCustom, setIsCustom] = useState(false)
  const [customValue, setCustomValue] = useState(value)

  const predefinedSpacings = [
    { label: 'None', value: '0' },
    { label: 'Small', value: '20px 10px' },
    { label: 'Medium', value: '40px 20px' },
    { label: 'Large', value: '60px 30px' },
    { label: 'XL', value: '80px 40px' }
  ]

  const handlePredefinedSelect = (spacing: string) => {
    onChange(spacing)
    setIsCustom(false)
  }

  const handleCustomChange = (spacing: string) => {
    setCustomValue(spacing)
    onChange(spacing)
  }

  return (
    <div className="space-y-3">
      {/* Predefined Options */}
      <div className="grid grid-cols-2 gap-2">
        {predefinedSpacings.map((spacing) => (
          <button
            key={spacing.value}
            onClick={() => handlePredefinedSelect(spacing.value)}
            className={`p-2 text-sm border rounded-lg transition-colors ${
              value === spacing.value && !isCustom
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {spacing.label}
          </button>
        ))}
      </div>

      {/* Custom Input */}
      <div>
        <button
          onClick={() => setIsCustom(!isCustom)}
          className={`w-full p-2 text-sm border rounded-lg transition-colors ${
            isCustom
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          Custom
        </button>
        
        {isCustom && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2"
          >
            <input
              type="text"
              value={customValue}
              onChange={(e) => handleCustomChange(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-sm"
              placeholder="e.g., 20px 10px, 1rem 2rem"
            />
            <p className="text-xs text-gray-500 mt-1">
              Format: top/bottom left/right (e.g., 20px 10px)
            </p>
          </motion.div>
        )}
      </div>

      {/* Quick Adjustments */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">Quick adjust:</span>
        <button
          onClick={() => {
            const current = parseInt(value.split(' ')[0]) || 0
            const newValue = Math.max(0, current - 10)
            onChange(`${newValue}px ${value.split(' ')[1] || '20px'}`)
          }}
          className="p-1 border border-gray-300 rounded hover:bg-gray-50"
        >
          <Minus className="w-3 h-3" />
        </button>
        <button
          onClick={() => {
            const current = parseInt(value.split(' ')[0]) || 0
            const newValue = current + 10
            onChange(`${newValue}px ${value.split(' ')[1] || '20px'}`)
          }}
          className="p-1 border border-gray-300 rounded hover:bg-gray-50"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}
