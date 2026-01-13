import React from 'react'
import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-2xl font-bold text-gradient">Suhani Desai</p>
            <p className="text-gray-400 text-sm mt-1">UI/UX Designer</p>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>using React & Tailwind CSS</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Suhani Desai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer