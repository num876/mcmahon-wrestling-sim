'use client'

import { useState, useEffect, useCallback } from 'react'
import { Flame, Clock, Mic2, ThumbsUp, ThumbsDown } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'

interface PromoMiniGameProps {
  playerCharisma: number // 0-100
  onComplete: (heatGained: number) => void
  onClose: () => void
}

const PHRASE_POOL = [
  { text: "Let me tell you something...", type: 'buildup' },
  { text: "You think you're the best?", type: 'insult' },
  { text: "I'm the real deal!", type: 'boast' },
  { text: "The people know the truth!", type: 'pandering' },
  { text: "You're nothing but a coward!", type: 'insult' },
  { text: "This Sunday, it's over.", type: 'threat' },
  { text: "(Catchphrase)", type: 'catchphrase' },
  { text: "I've bled for this business!", type: 'shoot' },
  { text: "You're just management's puppet!", type: 'shoot' },
  { text: "I am the future of this industry.", type: 'boast' }
]

export function PromoMiniGame({ playerCharisma, onComplete, onClose }: PromoMiniGameProps) {
  const [timeLeft, setTimeLeft] = useState(15)
  const [score, setScore] = useState(0)
  const [currentOptions, setCurrentOptions] = useState<typeof PHRASE_POOL>([])
  const [selectedPhrases, setSelectedPhrases] = useState<string[]>([])
  const [isActive, setIsActive] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  
  // Higher charisma = slightly more time
  const maxTime = 10 + Math.floor(playerCharisma / 10)

  const generateOptions = useCallback(() => {
    const shuffled = [...PHRASE_POOL].sort(() => 0.5 - Math.random())
    setCurrentOptions(shuffled.slice(0, 3))
  }, [])

  useEffect(() => {
    if (!isActive || gameOver) return
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setGameOver(true)
          setIsActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [isActive, gameOver])

  useEffect(() => {
    if (gameOver) {
      let heatGain = score * 2
      if (heatGain > 0) {
         heatGain += Math.floor(playerCharisma / 20)
      }
      const timeout = setTimeout(() => {
        onComplete(heatGain)
      }, 2000)
      return () => clearTimeout(timeout)
    }
  }, [gameOver, score, playerCharisma, onComplete])

  const startGame = () => {
    setTimeLeft(maxTime)
    setScore(0)
    setSelectedPhrases([])
    setIsActive(true)
    setGameOver(false)
    generateOptions()
  }

  // handleGameOver is now handled by useEffect when gameOver is true
  const triggerGameOver = () => {
    setIsActive(false)
    setGameOver(true)
  }

  const handleSelectPhrase = (phrase: typeof PHRASE_POOL[0]) => {
    let points = 1
    if (phrase.type === 'catchphrase' || phrase.type === 'shoot') points = 3
    if (phrase.type === 'pandering') points = 2

    setScore(prev => prev + points)
    setSelectedPhrases(prev => [...prev, phrase.text])
    
    // Quick flash of points
    toast.success(`+${points} Pop!`, { icon: '🔥', duration: 500 })
    
    if (selectedPhrases.length >= 6) {
       triggerGameOver() // Max length promo
    } else {
       generateOptions()
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-[100] p-4 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 20 }}
        className="bg-[#110f0c] border border-gold/50 rounded max-w-3xl w-full p-8 shadow-[0_0_50px_rgba(212,160,23,0.1)] relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
        
        {!isActive && !gameOver ? (
          <div className="text-center space-y-6">
            <Mic2 className="w-20 h-20 text-gold mx-auto animate-pulse" />
            <h2 className="text-5xl font-bebas text-white">CUT A PROMO</h2>
            <p className="text-secondary-text text-xl italic font-serif">Assemble the perfect promo before the time runs out. Higher risk phrases pop the crowd more.</p>
            <div className="text-gold font-mono mb-8">Charisma Bonus: {Math.floor(playerCharisma / 20)} Pop</div>
            <button 
              onClick={startGame}
              className="bg-gold text-black px-12 py-4 font-bebas text-3xl rounded hover:bg-yellow-500 hover:scale-105 transition-all"
            >
              GO LIVE
            </button>
          </div>
        ) : (
          <div className="flex flex-col h-full space-y-6">
             <div className="flex justify-between items-center border-b border-border pb-4">
                <div className="flex items-center gap-2">
                   <Clock className={`w-8 h-8 ${timeLeft <= 3 ? 'text-red-500 animate-bounce' : 'text-gold'}`} />
                   <span className={`text-4xl font-bebas ${timeLeft <= 3 ? 'text-red-500' : 'text-white'}`}>{timeLeft}s</span>
                </div>
                <div className="flex items-center gap-2">
                   <Flame className="w-8 h-8 text-orange-500" />
                   <span className="text-4xl font-bebas text-orange-500">{score} HEAT</span>
                </div>
             </div>
             
             {/* The Assembled Promo */}
             <div className="flex-1 bg-surface border border-border p-4 rounded min-h-[150px]">
                <p className="text-xl font-serif text-white italic">
                   &quot;{selectedPhrases.join(" ")}&quot;
                </p>
             </div>
             
             {/* The Choices */}
             {!gameOver && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                   {currentOptions.map((phrase, idx) => (
                      <motion.button
                         key={idx}
                         whileHover={{ scale: 1.05 }}
                         whileTap={{ scale: 0.95 }}
                         onClick={() => handleSelectPhrase(phrase)}
                         className="bg-background border border-border/50 hover:border-gold hover:bg-surface p-4 rounded text-left flex flex-col items-center justify-center group transition-colors"
                      >
                         <span className="text-sm font-bebas text-gold/70 group-hover:text-gold mb-2">{phrase.type.toUpperCase()}</span>
                         <span className="text-lg text-gray-300 group-hover:text-white text-center font-serif">&quot;{phrase.text}&quot;</span>
                      </motion.button>
                   ))}
                </motion.div>
             )}
             
             {/* Game Over Screen */}
             {gameOver && (
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="text-center"
                >
                   <h3 className="text-4xl font-bebas text-gold mb-2">PROMO FINISHED</h3>
                   <p className="text-2xl text-white mb-6">Total Heat Gained: <span className="text-orange-500 font-bold">+{score * 2 + Math.floor(playerCharisma / 20)}</span></p>
                </motion.div>
             )}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
