'use client'

import { memo } from 'react'
import { FileText, X } from 'lucide-react'

interface DirtSheetProps {
  news: string[]
  threatLevel: number
  onClose: () => void
}

export const DirtSheet = memo(function DirtSheet({ news, threatLevel, onClose }: DirtSheetProps) {
  if (!news || news.length === 0) return null

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-surface border border-border w-full max-w-lg rounded-lg flex flex-col overflow-hidden shadow-2xl relative">
        
        {/* Newspaper Styling Header */}
        <div className="border-b-4 border-border bg-[#ece5ce] p-6 text-black text-center relative">
          <button 
            onClick={onClose} 
            className="absolute top-2 right-2 p-2 hover:bg-black/10 rounded transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="font-serif uppercase tracking-widest text-xs font-bold border-b border-black/20 pb-2 mb-2">
            The Industry&apos;s Most Trusted Source • $4.99
          </div>
          <h1 className="font-bebas text-6xl tracking-tight leading-none">THE DIRT SHEET</h1>
          <div className="font-serif italic text-sm mt-2 border-t border-black/20 pt-2">
            &quot;We have the scoops before the boys in the back do.&quot;
          </div>
        </div>

        {/* Content */}
        <div className="p-6 bg-[#f4f0e6] text-black h-64 overflow-y-auto font-serif">
          <h2 className="font-bebas text-3xl mb-4 uppercase text-red-700">LATEST HEADLINES</h2>
          
          <ul className="space-y-4">
            {news.map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <FileText className="shrink-0 mt-1 text-black/50" size={16} />
                <p className="leading-relaxed text-lg">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="bg-[#111] p-4 text-center border-t border-border">
          <div className="font-mono text-sm text-secondary-text mb-2">
            COMPETITOR THREAT LEVEL
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="flex-1 bg-background h-2 max-w-xs rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${threatLevel > 75 ? 'bg-red-500' : threatLevel > 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
                style={{ width: `${threatLevel}%` }}
              />
            </div>
            <span className="font-bebas text-xl">{threatLevel}%</span>
          </div>
          
          <button 
            onClick={onClose}
            className="mt-6 font-bebas text-xl bg-gold text-black px-8 py-2 rounded hover:bg-gold/80 transition-colors"
          >
            CONTINUE TO BOOKING
          </button>
        </div>
      </div>
    </div>
  )
})
