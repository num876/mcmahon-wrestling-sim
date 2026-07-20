'use client'

import { useState } from 'react'
import { Gavel, Skull, Beer, Flame } from 'lucide-react'

import { motion } from 'framer-motion'

interface WrestlersCourtModalProps {
  eraId: string
  playerName: string
  backstageHeat: number
  onResolve: (penaltyCash: number, penaltyHeat: number, newBackstageHeat: number) => void
}

export function WrestlersCourtModal({ eraId, playerName, backstageHeat, onResolve }: WrestlersCourtModalProps) {
  const [decisionMade, setDecisionMade] = useState(false)
  const [resultText, setResultText] = useState('')

  // Determine the judge based on era
  const getJudge = () => {
    if (eraId === 'attitude-era' || eraId === 'ruthless-aggression') return 'The Undertaker'
    if (eraId === 'tko-era') return 'Roman Reigns'
    if (eraId === 'new-generation') return 'Bret Hart'
    return 'Andre The Giant'
  }

  const judge = getJudge()

  const handleBribe = () => {
    setResultText(`You bought the entire locker room a round of drinks and paid the judge's fine. It cost you dearly, but the heat is off.`)
    setDecisionMade(true)
    setTimeout(() => onResolve(25000, 0, 0), 4000) // 25k penalty, no heat penalty, reset backstage heat
  }

  const handleTakePunishment = () => {
    setResultText(`You accepted your punishment. You were forced to carry the veterans' bags and humiliated in front of the boys. Your crowd heat plummeted, but the locker room forgives you.`)
    setDecisionMade(true)
    setTimeout(() => onResolve(0, 15, 0), 4000) // 0 cash, 15 heat penalty, reset backstage heat
  }

  const handleFight = () => {
    const success = Math.random() > 0.7
    if (success) {
      setResultText(`You stood up to ${judge} and told the locker room to shove it. Surprisingly, they respected your guts.`)
      setDecisionMade(true)
      setTimeout(() => onResolve(0, -5, 0), 4000) // +5 heat (negative penalty), reset backstage heat
    } else {
      setResultText(`You tried to fight ${judge}. You got stretched, beaten, and blacklisted. You will be buried on TV for weeks.`)
      setDecisionMade(true)
      setTimeout(() => onResolve(0, 30, 100), 4000) // massive heat penalty, backstage heat MAXED
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-4 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 15 }}
        className="bg-[#0a0a0a] border-2 border-red-900 rounded-lg max-w-2xl w-full p-8 shadow-[0_0_100px_rgba(153,27,27,0.3)] text-center relative overflow-hidden"
      >
        
        {/* Background elements */}
        <Gavel className="absolute -right-20 -top-20 w-96 h-96 text-red-900/10 -rotate-12" />
        
        {!decisionMade ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10"
          >
            <div className="flex justify-center mb-6">
              <Skull className="w-24 h-24 text-red-600 animate-pulse" />
            </div>
            
            <h2 className="font-bebas text-6xl text-red-600 mb-2 tracking-widest">WRESTLER&apos;S COURT</h2>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-red-900 to-transparent mb-6"></div>
            
            <p className="font-serif text-xl text-primary-text mb-6">
              <span className="text-red-400 font-bold">{playerName}</span>, your backstage heat has reached a critical level (<span className="text-red-500">{backstageHeat}/100</span>). 
              The boys have summoned you to Wrestler&apos;s Court.
            </p>
            
            <p className="font-bebas text-2xl text-secondary-text mb-8">
              Judge <span className="text-white">{judge}</span> is presiding. How do you plead?
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={handleBribe}
                className="bg-surface border border-yellow-900/50 hover:bg-yellow-900/20 hover:border-yellow-600 p-4 rounded group transition-all"
              >
                <Beer className="w-8 h-8 text-yellow-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="font-bebas text-xl text-yellow-500">BUY THEM OFF</div>
                <div className="text-xs text-secondary-text mt-1">Lose $25,000</div>
              </button>

              <button 
                onClick={handleTakePunishment}
                className="bg-surface border border-blue-900/50 hover:bg-blue-900/20 hover:border-blue-600 p-4 rounded group transition-all"
              >
                <Gavel className="w-8 h-8 text-blue-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="font-bebas text-xl text-blue-500">PLEAD GUILTY</div>
                <div className="text-xs text-secondary-text mt-1">Lose 15 Crowd Heat</div>
              </button>

              <button 
                onClick={handleFight}
                className="bg-surface border border-red-900/50 hover:bg-red-900/20 hover:border-red-600 p-4 rounded group transition-all"
              >
                <Flame className="w-8 h-8 text-red-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="font-bebas text-xl text-red-500">DEFY THE COURT</div>
                <div className="text-xs text-secondary-text mt-1">High Risk, High Reward</div>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 py-12"
          >
            <Gavel className="w-32 h-32 text-red-600 mx-auto mb-8 -rotate-12" />
            <h3 className="font-bebas text-4xl text-white mb-6">THE VERDICT IS IN</h3>
            <p className="font-serif text-2xl text-red-400 italic">&quot;{resultText}&quot;</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}
