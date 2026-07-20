'use client'

import { memo } from 'react'
import { BookedSegment } from '@/types/game'
import { Trophy, TrendingUp, TrendingDown, Skull } from 'lucide-react'

interface MondayNightWarModalProps {
  playerCard: BookedSegment[]
  playerRating: number
  rivalName: string
  rivalThreat: number
  onClose: () => void
}

export const MondayNightWarModal = memo(function MondayNightWarModal({
  playerCard,
  playerRating,
  rivalName,
  rivalThreat,
  onClose
}: MondayNightWarModalProps) {
  // Deterministically generate a rival card based on their threat level
  const baseRivalQuality = rivalThreat / 20 // 0 to 5
  
  const generateRivalMatch = (tier: string, index: number) => {
    const variance = (Math.random() * 1.5) - 0.75
    let rating = Math.min(5.0, Math.max(0.5, baseRivalQuality + (index * 0.5) + variance))
    
    // Main events get a slight bump
    if (tier === 'Main Event') rating += 0.5
    
    return {
      id: `rival-${index}`,
      type: 'Match',
      style: index === 0 ? 'Tag Team' : index === 1 ? '1v1' : 'Steel Cage',
      talentNames: ['Mystery Rival A', 'Mystery Rival B'],
      rating: Math.min(5.0, rating)
    }
  }

  const rivalCard = [
    generateRivalMatch('Opener', 0),
    generateRivalMatch('Midcard', 1),
    generateRivalMatch('Main Event', 2)
  ]

  const rivalRating = rivalCard.reduce((sum, m) => sum + m.rating, 0) / rivalCard.length
  
  const playerWon = playerRating > rivalRating

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-[#110f0c] border-2 border-gold/50 rounded-xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-900/40 via-black to-blue-900/40 p-6 text-center border-b border-border relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
          <h2 className="text-4xl font-bebas tracking-widest text-white relative z-10">THE MONDAY NIGHT WAR</h2>
          <p className="text-secondary-text font-serif italic relative z-10">Head-to-head weekly ratings breakdown</p>
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row p-6 gap-8">
          {/* Player Side */}
          <div className="flex-1 space-y-4 relative">
            {playerWon && <div className="absolute -top-4 -right-4 bg-gold text-black font-bebas px-3 py-1 text-xl rounded transform rotate-12 z-20">WINNER</div>}
            <div className="flex justify-between items-end border-b border-gold/30 pb-2">
              <h3 className="text-3xl font-bebas text-gold">YOUR SHOW</h3>
              <div className="text-right">
                <span className="text-sm text-secondary-text block">OVERALL RATING</span>
                <span className="text-4xl font-bebas text-white">{playerRating.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {playerCard.map((seg, i) => (
                <div key={seg.id} className="bg-surface p-3 border border-border/50 rounded flex justify-between items-center">
                  <div>
                    <span className="text-xs text-secondary-text block">SEGMENT {i + 1} • {seg.style}</span>
                    <span className="font-mono text-sm text-gray-300">
                      {seg.talentIds.length > 0 ? `${seg.talentIds.length} Talent Booked` : 'Empty Segment'}
                    </span>
                  </div>
                  <div className="text-xl font-bebas text-gold">
                    {seg.rating ? seg.rating.toFixed(2) : '???'}★
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* VS Divider */}
          <div className="hidden md:flex flex-col items-center justify-center relative w-12">
            <div className="absolute inset-y-0 w-px bg-border" />
            <div className="bg-background border border-border rounded-full p-2 z-10 text-secondary-text font-bebas text-xl">VS</div>
          </div>

          {/* Rival Side */}
          <div className="flex-1 space-y-4 relative">
             {!playerWon && <div className="absolute -top-4 -right-4 bg-red-500 text-white font-bebas px-3 py-1 text-xl rounded transform rotate-12 z-20">WINNER</div>}
            <div className="flex justify-between items-end border-b border-red-500/30 pb-2">
              <h3 className="text-3xl font-bebas text-red-500">{rivalName}</h3>
              <div className="text-right">
                <span className="text-sm text-secondary-text block">OVERALL RATING</span>
                <span className="text-4xl font-bebas text-white">{rivalRating.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-3 opacity-80 hover:opacity-100 transition-opacity">
              {rivalCard.map((seg, i) => (
                <div key={seg.id} className="bg-surface/50 p-3 border border-red-900/30 rounded flex justify-between items-center">
                  <div>
                    <span className="text-xs text-red-400/70 block">SEGMENT {i + 1} • {seg.style}</span>
                    <span className="font-mono text-sm text-gray-400">Classified</span>
                  </div>
                  <div className="text-xl font-bebas text-red-400">
                    {seg.rating.toFixed(2)}★
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-surface p-4 border-t border-border flex justify-between items-center">
           <div className="flex items-center gap-2 text-sm text-gray-400">
              {playerWon ? <TrendingUp className="text-green-500" /> : <TrendingDown className="text-red-500" />}
              {playerWon ? 'You gained ground in the Monday Night War.' : 'You lost ground in the Monday Night War.'}
           </div>
           <button 
             onClick={onClose}
             className="px-6 py-2 bg-gold text-black font-bebas text-xl hover:bg-yellow-500 transition-colors rounded"
           >
             CONTINUE
           </button>
        </div>
      </div>
    </div>
  )
})
