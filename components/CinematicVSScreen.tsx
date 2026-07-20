'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { playCrowdPop, playGong } from '@/lib/audio'

interface CinematicVSScreenProps {
  playerName: string
  playerAlignment: 'face' | 'heel' | 'tweener'
  opponentName: string
  opponentAlignment: 'face' | 'heel' | 'tweener'
  onComplete: () => void
}

export function CinematicVSScreen({
  playerName,
  playerAlignment,
  opponentName,
  opponentAlignment,
  onComplete
}: CinematicVSScreenProps) {

  useEffect(() => {
    // Play big sounds on mount
    playCrowdPop()
    setTimeout(playGong, 500)

    // Auto dismiss after 3.5 seconds
    const timer = setTimeout(() => {
      onComplete()
    }, 3500)

    return () => clearTimeout(timer)
  }, [onComplete])

  const getAlignmentColor = (align: string) => {
    if (align === 'face') return 'text-blue-500'
    if (align === 'heel') return 'text-red-500'
    return 'text-gray-400'
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background flashing effects */}
      <motion.div 
        animate={{ 
          opacity: [0, 0.2, 0, 0.3, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
        className="absolute inset-0 bg-red-900 mix-blend-overlay"
      />

      {/* Grid lines moving */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        animation: 'pan-grid 10s linear infinite'
      }} />

      <div className="relative z-10 w-full flex items-center justify-between px-12 md:px-24">
        
        {/* Player Side */}
        <motion.div 
          initial={{ x: -300, opacity: 0, skewX: 10 }}
          animate={{ x: 0, opacity: 1, skewX: -10 }}
          transition={{ type: "spring", damping: 12, delay: 0.2 }}
          className="flex-1 flex justify-end pr-8 border-r-4 border-gold/50"
        >
          <h1 className={`font-bebas text-6xl md:text-8xl text-right uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] ${getAlignmentColor(playerAlignment)}`}>
            {playerName}
          </h1>
        </motion.div>

        {/* VS Badge */}
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: [0, 1.5, 1], rotate: 0 }}
          transition={{ type: "spring", damping: 10, delay: 0.5 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="bg-black border-4 border-gold text-gold font-bebas text-7xl p-6 rounded-full shadow-[0_0_30px_rgba(200,160,50,0.8)]">
            VS
          </div>
        </motion.div>

        {/* Opponent Side */}
        <motion.div 
          initial={{ x: 300, opacity: 0, skewX: -10 }}
          animate={{ x: 0, opacity: 1, skewX: 10 }}
          transition={{ type: "spring", damping: 12, delay: 0.3 }}
          className="flex-1 pl-8"
        >
          <h1 className={`font-bebas text-6xl md:text-8xl uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] ${getAlignmentColor(opponentAlignment)}`}>
            {opponentName}
          </h1>
        </motion.div>
      </div>
      
      {/* Footer Text */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 text-center text-gold font-bebas text-3xl tracking-widest"
      >
        THE MAIN EVENT
      </motion.div>
    </motion.div>
  )
}
