'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ATTITUDE_INITIAL_STATE, ROCK_N_WRESTLING_INITIAL_STATE, NEW_GENERATION_INITIAL_STATE, RUTHLESS_AGGRESSION_INITIAL_STATE, TKO_ERA_INITIAL_STATE } from '@/lib/game-state'
import { GameState, BookedSegment, PastShow } from '@/types/game'
import { LockerRoom } from '@/components/LockerRoom'
import { RatingsTracker } from '@/components/RatingsTracker'
import { RivalryBoard } from '@/components/RivalryBoard'
import { CardBuilder } from '@/components/CardBuilder'
import { DecisionPanel } from '@/components/DecisionPanel'
import { NarrativeDisplay } from '@/components/NarrativeDisplay'
import { HistoryModal } from '@/components/HistoryModal'
import { Toaster, toast } from 'react-hot-toast'
import { Gavel } from 'lucide-react'

export default function TitanTowers() {
  const params = useParams()
  const router = useRouter()
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    const sessionId = params?.sessionId as string | undefined
    if (!sessionId) return
    
    // Check localStorage first
    const savedState = localStorage.getItem(`wwe-game-state-${sessionId}`)
    if (savedState) {
      try {
        setGameState(JSON.parse(savedState))
        return
      } catch (e) {
        console.error("Failed to parse saved state", e)
      }
    }
    
    if (sessionId.includes('rock-n-wrestling')) setGameState({ ...ROCK_N_WRESTLING_INITIAL_STATE, sessionId })
    else if (sessionId.includes('new-generation')) setGameState({ ...NEW_GENERATION_INITIAL_STATE, sessionId })
    else if (sessionId.includes('ruthless-aggression')) setGameState({ ...RUTHLESS_AGGRESSION_INITIAL_STATE, sessionId })
    else if (sessionId.includes('tko-era')) setGameState({ ...TKO_ERA_INITIAL_STATE, sessionId })
    else setGameState({ ...ATTITUDE_INITIAL_STATE, sessionId })
  }, [params?.sessionId])

  // Save to localStorage whenever gameState changes
  useEffect(() => {
    if (gameState) {
      localStorage.setItem(`wwe-game-state-${gameState.sessionId}`, JSON.stringify(gameState))
    }
  }, [gameState])

  const handleReset = () => {
    if (confirm("Are you sure you want to completely reset this run?")) {
      const sessionId = params?.sessionId as string
      localStorage.removeItem(`wwe-game-state-${sessionId}`)
      window.location.reload()
    }
  }
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([])
  const [bookedCard, setBookedCard] = useState<BookedSegment[]>([])

  const handleDecision = async (choiceId: string) => {
    if (!gameState) return
    setLoading(true)
    
    try {
      const choice = gameState.choices.find(c => c.id === choiceId)
      const userMessage = `I choose: ${choice?.label} (${choice?.risk})`
      
      const newMessages = [...messages, { role: 'user' as const, content: userMessage }]
      
      const response = await fetch('/api/vince', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: gameState,
          playerChoice: choice?.label || choiceId,
          bookedCard: bookedCard,
          messageHistory: messages
        })
      })
      
      if (!response.ok) throw new Error('API failed')
      
      // Since the API returns a streaming JSON, we'll accumulate it
      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')
        
      const decoder = new TextDecoder()
      let fullJson = ''
      
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullJson += decoder.decode(value, { stream: true })
      }
      
      try {
        // Strip out markdown formatting from gemini if present
        const jsonMatch = fullJson.match(/\{[\s\S]*\}/)
        const cleanJson = jsonMatch ? jsonMatch[0] : fullJson
        const parsed = JSON.parse(cleanJson)
        
        // Update game state
        if (parsed.stateUpdates) {
           const updates = parsed.stateUpdates
           
           setGameState(prev => {
             if (!prev) return prev;
             
             // Find the choice the user made to apply its cost
             const selectedChoice = prev.choices?.find((c: any) => c.id === choiceId)
             let choiceCost = 0
             if (selectedChoice && selectedChoice.expectedCost) {
               const match = selectedChoice.expectedCost.match(/([+-]?)\$([\d.]+)([MkK]?)/)
               if (match) {
                 choiceCost = parseFloat(match[2])
                 if (match[3] === 'k' || match[3] === 'K') choiceCost /= 1000
                 if (match[1] === '-') choiceCost *= -1
               }
             }

             // Deterministic Math: Deduct Salaries + Choice Cost
             const totalWeeklySalaries = prev.talent.reduce((sum: any, t: any) => sum + (t.salary || 0), 0)
             const newCash = Math.max(0, (prev.cashReserves || 0) - totalWeeklySalaries + choiceCost)
             
             // Toast notifications for stat changes
             if (choiceCost !== 0) {
               toast(choiceCost < 0 ? `Cost applied: -$${Math.abs(choiceCost).toFixed(2)}M` : `Revenue applied: +$${choiceCost.toFixed(2)}M`, { icon: '💰' })
             }
             if (updates.weeklyRating && updates.weeklyRating !== prev.weeklyRating) {
               toast.success(`Ratings change: ${updates.weeklyRating.toFixed(2)}`, { icon: '📺' })
             }
             if (updates.lockerRoomMorale && updates.lockerRoomMorale !== prev.lockerRoomMorale) {
               const diff = updates.lockerRoomMorale - prev.lockerRoomMorale
               if (diff > 0) toast.success(`Morale +${diff}`, { icon: '😊' })
               else toast.error(`Morale ${diff}`, { icon: '😡' })
             }
             toast(`Weekly payroll deducted: $${totalWeeklySalaries.toFixed(2)}M`, { icon: '💸' })

             // Check Game Over Conditions
             let gameOver = prev.gameOver
             let outcome = prev.outcome
             let forcedNarrative = parsed.narrative
             if (newCash <= 0) {
                gameOver = true
                outcome = 'bankrupt'
                forcedNarrative = "BANKRUPT. The board has removed you from power immediately. The company's assets are being liquidated. It's over."
             } else if (updates.lockerRoomMorale !== undefined && updates.lockerRoomMorale <= 0) {
                gameOver = true
                outcome = 'bankrupt'
                forcedNarrative = "MUTINY. The locker room has walked out. Without a roster, the network cancelled the television deal. It's over."
             }

             // Merge talent updates
             const newTalent = [...prev.talent]
             if (updates.talentUpdates) {
               updates.talentUpdates.forEach((tu: any) => {
                 const idx = newTalent.findIndex(t => t.id === tu.id)
                 if (idx !== -1) {
                   newTalent[idx] = { ...newTalent[idx], ...tu }
                 }
               })
             }
             
             // Build History
             const newShow: PastShow = {
               turn: prev.turn,
               date: prev.date,
               card: bookedCard,
               rating: updates.weeklyRating || prev.weeklyRating
             }
             const pastShows = [...(prev.pastShows || []), newShow]

             return {
               ...prev,
               ...updates,
               cashReserves: newCash,
               turn: prev.turn + 1,
               talent: newTalent,
               pastShows: pastShows,
               historicalRatings: [...(prev.historicalRatings || []), updates.weeklyRating || prev.weeklyRating].slice(-8),
               historicalNitroRatings: [...(prev.historicalNitroRatings || []), (updates.wcwThreatLevel || prev.wcwThreatLevel) / 20].slice(-8),
               narrative: forcedNarrative || prev.narrative,
               speakerLines: parsed.speakerLines || prev.speakerLines,
               choices: parsed.choices || prev.choices,
               currentSceneTitle: parsed.sceneTitle || updates.currentSceneTitle || prev.currentSceneTitle,
               gameOver,
               outcome
             }
           })
        }
        
        setMessages([
          ...newMessages, 
          { role: 'assistant', content: fullJson } // Store raw response in history
        ])
      } catch (e) {
        console.error('Failed to parse Gemini JSON:', e)
        console.log('Raw output:', fullJson)
        alert('The model returned invalid JSON. Check console.')
      }
      
    } catch (error) {
      console.error(error)
      alert('Error making decision')
    } finally {
      setLoading(false)
    }
  }

  if (!gameState) {
    return <div className="min-h-screen bg-background flex items-center justify-center font-bebas text-4xl text-primary-text">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background flex flex-col h-screen overflow-hidden text-primary-text">
      {/* HEADER */}
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 shrink-0 z-20 shadow-md">
        <div className="flex items-center gap-6">
          <h1 className="font-bebas text-3xl tracking-widest text-gold">{gameState.companyName}</h1>
          <div className="h-6 w-px bg-border"></div>
          <div className="font-mono text-sm">
            <span className="text-secondary-text mr-2">DATE:</span>
            {gameState.date}
          </div>
          <div className="font-mono text-sm">
            <span className="text-secondary-text mr-2">TURN:</span>
            {gameState.turn}
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          {gameState.senateHeat > 60 && (
            <div className="flex items-center gap-2 text-accent animate-pulse" title="Senate Heat High">
              <Gavel className="w-5 h-5" />
              <span className="font-bebas tracking-wide">LEGAL THREAT</span>
            </div>
          )}
          
          <div className="flex items-center gap-6">
          <button 
            onClick={() => setShowHistory(true)}
            className="text-xs font-sans tracking-widest uppercase border border-gold/50 text-gold px-3 py-1 rounded hover:bg-gold/20 transition-colors"
          >
            Past Shows
          </button>
          <button 
            onClick={handleReset}
            className="text-xs font-sans tracking-widest uppercase border border-red-500/50 text-red-500 px-3 py-1 rounded hover:bg-red-500/20 transition-colors"
          >
            Reset Run
          </button>
          <div className="flex flex-col items-end">
            <span className="text-xs text-secondary-text tracking-wider">CASH RESERVES</span>
            <span className={`font-bebas text-xl tracking-wide ${gameState.cashReserves < 10 ? 'text-red-400' : 'text-green-400'}`}>
              ${gameState.cashReserves.toFixed(2)}M
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-secondary-text tracking-wider">MORALE</span>
            <span className="font-bebas text-xl tracking-wide text-primary-text">{gameState.lockerRoomMorale}%</span>
          </div>
        </div>
        </div>
      </header>
      
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1a1815',
          color: '#fff',
          border: '1px solid #333',
        }
      }} />

      {showHistory && <HistoryModal shows={gameState.pastShows || []} onClose={() => setShowHistory(false)} />}

      {/* MAIN 3-ZONE LAYOUT */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT COLUMN: Narrative & RAW SHEET */}
        <div className="w-3/5 flex flex-col border-r border-border p-6 gap-6 relative">
          
          {loading && (
            <div className="absolute inset-0 bg-background/80 z-50 flex items-center justify-center backdrop-blur-sm">
              <div className="font-bebas text-4xl animate-pulse tracking-widest text-gold">Thinking...</div>
            </div>
          )}

          {gameState.metaArcs && gameState.metaArcs.length > 0 && (
            <div className="bg-accent/10 border-b border-accent/30 p-2 text-xs flex flex-wrap gap-2 items-center z-20">
              <span className="font-bebas text-accent tracking-widest mr-2">ACTIVE STORYLINES:</span>
              {gameState.metaArcs.map((arc: string, i: number) => (
                <span key={i} className="bg-background border border-accent/50 text-gray-300 px-2 py-0.5 rounded shadow-sm">{arc}</span>
              ))}
            </div>
          )}

          <div className="flex-1 overflow-hidden min-h-[30%]">
            <NarrativeDisplay 
              sceneTitle={gameState.currentSceneTitle}
              narrative={gameState.narrative}
              speakerLines={gameState.speakerLines}
            />
          </div>
          
          <div className="h-2/5 overflow-y-auto scrollbar-thin">
            <CardBuilder 
              roster={gameState.talent}
              feuds={gameState.feuds}
              onCardUpdate={setBookedCard} 
            />
          </div>
          
          <DecisionPanel 
            choices={gameState.choices} 
            onMakeDecision={handleDecision}
            disabled={loading || gameState.gameOver}
          />
          
        </div>

        {/* RIGHT COLUMN: Locker Room, Rivalries, Ratings */}
        <div className="w-2/5 flex flex-col bg-[#110f0c] p-4 gap-4 overflow-y-auto scrollbar-thin">
          <div className="h-1/3 min-h-[250px]">
            <LockerRoom roster={gameState.talent} />
          </div>
          
          <div className="flex-1 min-h-[250px]">
            <RivalryBoard feuds={gameState.feuds} />
          </div>
          
          <div className="shrink-0">
            <RatingsTracker state={gameState} />
          </div>
        </div>
        
      </div>
      
      {/* GAME OVER OVERLAY */}
      {gameState.gameOver && (
        <div className="fixed inset-0 z-[100] bg-background/95 flex flex-col items-center justify-center p-8 text-center backdrop-blur-md">
          <h1 className="font-bebas text-8xl text-gold mb-6 drop-shadow-[0_0_20px_rgba(212,160,23,0.5)]">
            {gameState.outcome === 'bankrupt' ? 'BANKRUPT' : 
             gameState.outcome === 'sold' ? 'SOLD TO TURNER' : 
             gameState.outcome === 'legacy-secured' ? 'LEGACY SECURED' : 'DOMINANT'}
          </h1>
          <div className="max-w-2xl text-xl font-serif leading-relaxed mb-12">
            {gameState.narrative}
          </div>
          <button 
            onClick={() => router.push('/')}
            className="bg-surface border border-border hover:border-gold px-8 py-4 font-bebas text-3xl transition-colors"
          >
            RETURN TO ERA SELECT
          </button>
        </div>
      )}
    </div>
  )
}
