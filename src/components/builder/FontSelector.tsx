'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Type, Check } from 'lucide-react'

interface FontSelectorProps {
  value: string
  onChange: (font: string) => void
}

const fonts = [
  { name: 'Inter', value: 'Inter, sans-serif', category: 'Sans Serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif', category: 'Sans Serif' },
  { name: 'Open Sans', value: 'Open Sans, sans-serif', category: 'Sans Serif' },
  { name: 'Lato', value: 'Lato, sans-serif', category: 'Sans Serif' },
  { name: 'Poppins', value: 'Poppins, sans-serif', category: 'Sans Serif' },
  { name: 'Montserrat', value: 'Montserrat, sans-serif', category: 'Sans Serif' },
  { name: 'Playfair Display', value: 'Playfair Display, serif', category: 'Serif' },
  { name: 'Merriweather', value: 'Merriweather, serif', category: 'Serif' },
  { name: 'Lora', value: 'Lora, serif', category: 'Serif' },
  { name: 'Source Code Pro', value: 'Source Code Pro, monospace', category: 'Monospace' },
  { name: 'Fira Code', value: 'Fira Code, monospace', category: 'Monospace' },
  { name: 'JetBrains Mono', value: 'JetBrains Mono, monospace', category: 'Monospace' }
]

export default function FontSelector({ value, onChange }: FontSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedFont = fonts.find(font => font.value === value) || fonts[0]

  const handleFontSelect = (font: string) => {
    onChange(font)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 w-full p-3 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
      >
        <Type className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-700">{selectedFont.name}</span>
        <span className="text-xs text-gray-500 ml-auto">{selectedFont.category}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto"
          >
            {fonts.map((font) => (
              <button
                key={font.value}
                onClick={() => handleFontSelect(font.value)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="text-sm"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </div>
                  <span className="text-xs text-gray-500">{font.category}</span>
                </div>
                {value === font.value && (
                  <Check className="w-4 h-4 text-blue-600" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
