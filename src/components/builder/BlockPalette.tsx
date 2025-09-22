'use client'

import { motion } from 'framer-motion'
import { 
  Type, 
  Grid, 
  MessageSquare, 
  DollarSign, 
  Mail, 
  Users, 
  Image as ImageIcon,
  BarChart3,
  Star,
  Heart,
  Zap,
  Globe,
  Calendar,
  Phone,
  MapPin,
  FileText,
  Video,
  Music,
  Camera
} from 'lucide-react'

interface BlockPaletteProps {
  onBlockAdd: (blockType: string) => void
}

const blockCategories = [
  {
    name: 'Essential',
    blocks: [
      { type: 'hero', label: 'Hero Section', icon: Type, description: 'Main headline and CTA' },
      { type: 'features', label: 'Features', icon: Grid, description: 'Product features grid' },
      { type: 'testimonials', label: 'Testimonials', icon: MessageSquare, description: 'Customer reviews' },
      { type: 'pricing', label: 'Pricing', icon: DollarSign, description: 'Pricing plans' },
      { type: 'contact', label: 'Contact', icon: Mail, description: 'Contact information' }
    ]
  },
  {
    name: 'Content',
    blocks: [
      { type: 'about', label: 'About Us', icon: Users, description: 'Company information' },
      { type: 'team', label: 'Team', icon: Users, description: 'Team members' },
      { type: 'faq', label: 'FAQ', icon: MessageSquare, description: 'Frequently asked questions' },
      { type: 'blog', label: 'Blog', icon: FileText, description: 'Latest articles' },
      { type: 'portfolio', label: 'Portfolio', icon: ImageIcon, description: 'Work showcase' }
    ]
  },
  {
    name: 'Media',
    blocks: [
      { type: 'gallery', label: 'Gallery', icon: ImageIcon, description: 'Image gallery' },
      { type: 'video', label: 'Video', icon: Video, description: 'Video player' },
      { type: 'audio', label: 'Audio', icon: Music, description: 'Audio player' },
      { type: 'slideshow', label: 'Slideshow', icon: Camera, description: 'Image carousel' }
    ]
  },
  {
    name: 'Interactive',
    blocks: [
      { type: 'form', label: 'Contact Form', icon: Mail, description: 'Lead generation form' },
      { type: 'newsletter', label: 'Newsletter', icon: Mail, description: 'Email signup' },
      { type: 'chat', label: 'Live Chat', icon: MessageSquare, description: 'Customer support' },
      { type: 'booking', label: 'Booking', icon: Calendar, description: 'Appointment booking' }
    ]
  },
  {
    name: 'Analytics',
    blocks: [
      { type: 'stats', label: 'Statistics', icon: BarChart3, description: 'Key metrics' },
      { type: 'countdown', label: 'Countdown', icon: Calendar, description: 'Time-sensitive offer' },
      { type: 'progress', label: 'Progress', icon: BarChart3, description: 'Progress bars' }
    ]
  }
]

export default function BlockPalette({ onBlockAdd }: BlockPaletteProps) {
  return (
    <div className="p-4">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Blocks</h2>
        <p className="text-sm text-gray-600">Drag blocks to your canvas to build your website</p>
      </div>

      <div className="space-y-6">
        {blockCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 }}
          >
            <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">
              {category.name}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {category.blocks.map((block, blockIndex) => (
                <motion.button
                  key={block.type}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (categoryIndex * 0.1) + (blockIndex * 0.05) }}
                  onClick={() => onBlockAdd(block.type)}
                  className="flex items-center p-3 text-left rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <block.icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                  </div>
                  <div className="ml-3 flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-blue-900">
                      {block.label}
                    </p>
                    <p className="text-xs text-gray-500 group-hover:text-blue-600">
                      {block.description}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
      >
        <div className="flex items-center mb-2">
          <Zap className="w-4 h-4 text-blue-600 mr-2" />
          <h3 className="text-sm font-medium text-blue-900">AI Suggestions</h3>
        </div>
        <p className="text-xs text-blue-700 mb-3">
          Let AI suggest the perfect blocks for your website
        </p>
        <button className="w-full text-xs bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 transition-colors">
          Get AI Suggestions
        </button>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 space-y-2"
      >
        <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">
          Quick Actions
        </h3>
        <button className="w-full flex items-center justify-center p-3 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <Globe className="w-4 h-4 mr-2" />
          Import from URL
        </button>
        <button className="w-full flex items-center justify-center p-3 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <FileText className="w-4 h-4 mr-2" />
          Import from File
        </button>
      </motion.div>
    </div>
  )
}
