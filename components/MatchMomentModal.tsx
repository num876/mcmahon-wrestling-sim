'use client'

import { MatchMoment } from '@/types/career'
import { Zap, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'

interface MatchMomentModalProps {
  moment: MatchMoment
  onChoice: (optionId: string) => void
}

export function MatchMomentModal({ moment, onChoice }: MatchMomentModalProps) {
  const riskStyles = {
    'safe': 'border-gold/50 hover:border-gold hover:bg-gold/10',
    'bold': 'border-orange-500/50 hover:border-orange-500 hover:bg-orange-500/10',
    'scorched-earth': 'border-accent/50 hover:border-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(201,39,45,0.5)]'
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
      {/* Pulsing Red Vignette Background */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(201,39,45,0.25)_100%)] pointer-events-none"
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-glass border border-accent/50 rounded-lg max-w-lg w-full shadow-[0_0_50px_rgba(201,39,45,0.3)] animate-pulse-slow relative z-10"
      >
        {/* Header */}
        <div className="bg-accent/20 border-b border-accent/50 p-4 flex items-center gap-3">
          <Zap size={24} className="text-accent animate-bounce" />
          <div>
            <h3 className="font-bebas text-2xl text-accent tracking-wider">PIVOTAL MOMENT</h3>
            <p className="text-[10px] uppercase tracking-widest text-secondary-text">The crowd holds its breath...</p>
          </div>
        </div>

        {/* Description */}
        <div className="p-6">
          <p className="text-primary-text text-sm leading-relaxed mb-6 font-serif italic">
            &quot;{moment.description}&quot;
          </p>

          {/* Options */}
          <div className="space-y-3">
            {moment.options.map(option => (
              <button
                key={option.id}
                onClick={() => onChoice(option.id)}
                className={`
                  w-full p-4 rounded border text-left transition-all duration-300
                  ${riskStyles[option.risk]}
                  text-primary-text cursor-pointer group
                `}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle size={16} className={`mt-0.5 flex-shrink-0 ${
                    option.risk === 'safe' ? 'text-gold' : 
                    option.risk === 'bold' ? 'text-orange-500' : 'text-accent'
                  }`} />
                  <div>
                    <p className="font-bold text-sm">{option.label}</p>
                    {option.hint && (
                      <p className="text-[10px] text-secondary-text mt-1">{option.hint}</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
