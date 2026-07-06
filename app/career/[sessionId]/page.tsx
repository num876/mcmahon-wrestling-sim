'use client'

import { useState, useEffect, useRef, use } from 'react'
import { CareerState } from '@/types/career'
import { CharacterSheet } from '@/components/CharacterSheet'
import { CareerDecisionPanel } from '@/components/CareerDecisionPanel'
import { MatchMomentModal } from '@/components/MatchMomentModal'
import { NarrativeDisplay } from '@/components/NarrativeDisplay'
import { RotateCcw, Loader2 } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

export default function CareerPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params)
  const [careerState, setCareerState] = useState<CareerState | null>(null)
  const [loading, setLoading] = useState(false)
  const [pendingMatchMoment, setPendingMatchMoment] = useState<any>(null)

  // Load state from localStorage
  useEffect(() => {
    if (!sessionId) return
    const saved = localStorage.getItem(`wwe-career-state-${sessionId}`)
    if (saved) {
      try {
        setCareerState(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse career state', e)
      }
    }
  }, [sessionId])

  // Save state whenever it changes
  useEffect(() => {
    if (careerState) {
      localStorage.setItem(`wwe-career-state-${careerState.sessionId}`, JSON.stringify(careerState))
    }
  }, [careerState])

  const handleReset = () => {
    if (confirm('Are you sure you want to reset your career? This cannot be undone.')) {
      localStorage.removeItem(`wwe-career-state-${sessionId}`)
      window.location.href = '/career/create'
    }
  }

  const handleDecision = async (choiceId: string) => {
    if (!careerState) return
    setLoading(true)

    try {
      const choice = careerState.choices.find(c => c.id === choiceId)
      const playerChoice = `I choose: ${choice?.label} (${choice?.risk})`

      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: careerState,
          playerChoice: choice?.label || choiceId
        })
      })

      if (!response.ok) throw new Error('Career API failed')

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
        const jsonMatch = fullJson.match(/\{[\s\S]*\}/)
        const cleanJson = jsonMatch ? jsonMatch[0] : fullJson
        const parsed = JSON.parse(cleanJson)

        // Check for mid-match moment
        if (parsed.matchMoment) {
          setPendingMatchMoment(parsed)
          setLoading(false)
          return
        }

        applyCareerUpdate(parsed)
      } catch (e) {
        console.error('Failed to parse career JSON:', e)
        toast.error('Failed to parse AI response')
      }
    } catch (error: any) {
      console.error('Career API error:', error)
      toast.error('Failed to contact the AI')
    }
    setLoading(false)
  }

  const handleMatchMomentChoice = async (optionId: string) => {
    if (!careerState || !pendingMatchMoment) return
    setLoading(true)

    const momentOption = pendingMatchMoment.matchMoment.options.find((o: any) => o.id === optionId)

    try {
      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: careerState,
          playerChoice: `(Continuing from mid-match moment)`,
          matchMomentChoice: momentOption?.label || optionId
        })
      })

      if (!response.ok) throw new Error('Career API failed')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      const decoder = new TextDecoder()
      let fullJson = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullJson += decoder.decode(value, { stream: true })
      }

      const jsonMatch = fullJson.match(/\{[\s\S]*\}/)
      const cleanJson = jsonMatch ? jsonMatch[0] : fullJson
      const parsed = JSON.parse(cleanJson)
      applyCareerUpdate(parsed)
    } catch (error: any) {
      console.error('Match moment API error:', error)
      toast.error('Failed to resolve match moment')
    }

    setPendingMatchMoment(null)
    setLoading(false)
  }

  const applyCareerUpdate = (parsed: any) => {
    if (!careerState) return

    const updates = parsed.stateUpdates || {}

    setCareerState(prev => {
      if (!prev) return prev

      // Update player stats
      const updatedPlayer = { ...prev.player }
      if (updates.heat !== undefined) updatedPlayer.heat = Math.max(0, Math.min(100, updates.heat))
      if (updates.workrate !== undefined) updatedPlayer.workrate = Math.max(0, Math.min(100, updates.workrate))
      if (updates.charisma !== undefined) updatedPlayer.charisma = Math.max(0, Math.min(100, updates.charisma))
      if (updates.backstagePolitics !== undefined) updatedPlayer.backstagePolitics = Math.max(0, Math.min(100, updates.backstagePolitics))
      if (updates.stamina !== undefined) updatedPlayer.stamina = Math.max(0, Math.min(100, updates.stamina))
      if (updates.loyalty !== undefined) updatedPlayer.loyalty = Math.max(0, Math.min(100, updates.loyalty))
      if (updates.fanConnection !== undefined) updatedPlayer.fanConnection = Math.max(0, Math.min(100, updates.fanConnection))
      if (updates.cardPosition) updatedPlayer.cardPosition = updates.cardPosition
      if (updates.alignment) updatedPlayer.alignment = updates.alignment
      if (updates.currentTitle !== undefined) updatedPlayer.currentTitle = updates.currentTitle || undefined
      if (updates.faction !== undefined) updatedPlayer.faction = updates.faction || undefined
      if (updates.socialMediaFollowers !== undefined) updatedPlayer.socialMediaFollowers = updates.socialMediaFollowers

      // Toast notifications
      if (updates.heat !== undefined && updates.heat !== prev.player.heat) {
        const diff = updates.heat - prev.player.heat
        if (diff > 0) toast.success(`Heat +${diff}`, { icon: '🔥' })
        else toast.error(`Heat ${diff}`, { icon: '❄️' })
      }
      if (updates.loyalty !== undefined && updates.loyalty !== prev.player.loyalty) {
        const diff = updates.loyalty - prev.player.loyalty
        if (diff > 0) toast.success(`Loyalty +${diff}`, { icon: '💙' })
        else toast.error(`Loyalty ${diff}`, { icon: '💔' })
      }
      if (updates.cardPosition && updates.cardPosition !== prev.player.cardPosition) {
        toast.success(`Card position: ${updates.cardPosition}`, { icon: '📊' })
      }

      // Match history
      const pastMatches = [...(prev.pastMatches || [])]
      if (updates.matchResult) {
        pastMatches.push({
          turn: prev.turn,
          opponent: updates.matchResult.opponent,
          result: updates.matchResult.result,
          rating: updates.matchResult.rating
        })
        const icon = updates.matchResult.result === 'win' ? '🏆' : updates.matchResult.result === 'loss' ? '😤' : '🤝'
        toast(`${updates.matchResult.result.toUpperCase()} vs ${updates.matchResult.opponent} (${updates.matchResult.rating}★)`, { icon })
      }

      // Milestones
      const milestones = [...prev.milestones]
      if (updates.milestonesUnlocked) {
        updates.milestonesUnlocked.forEach((mId: string) => {
          const idx = milestones.findIndex(m => m.id === mId)
          if (idx !== -1 && !milestones[idx].achieved) {
            milestones[idx] = { ...milestones[idx], achieved: true, turnAchieved: prev.turn + 1 }
            toast.success(`MILESTONE: ${milestones[idx].label}`, { icon: '🏅', duration: 5000 })
          }
        })
      }

      // Game over checks
      let gameOver = prev.gameOver
      let gameOverReason = prev.gameOverReason
      let forcedNarrative = parsed.narrative

      if (updatedPlayer.loyalty <= 0) {
        gameOver = true
        gameOverReason = 'released'
        forcedNarrative = "RELEASED. Triple H called you into his office. 'We wish you the best in your future endeavours.' Security escorts you out of the building. Your WWE career is over."
      } else if (updatedPlayer.stamina <= 0) {
        gameOver = true
        gameOverReason = 'injury'
        forcedNarrative = "CAREER-ENDING INJURY. The doctors deliver the news. Your body simply cannot take any more. The dream is over."
      }

      const newContractWeeks = Math.max(0, prev.contractWeeksRemaining - 1)

      return {
        ...prev,
        turn: prev.turn + 1,
        player: updatedPlayer,
        narrative: forcedNarrative,
        speakerLines: parsed.speakerLines || prev.speakerLines,
        sceneTitle: parsed.sceneTitle || prev.sceneTitle,
        choices: parsed.choices || prev.choices,
        currentFeud: updates.currentFeud !== undefined ? updates.currentFeud : prev.currentFeud,
        assignedMatch: updates.assignedMatch !== undefined ? updates.assignedMatch : prev.assignedMatch,
        metaArcs: updates.metaArcs || prev.metaArcs,
        milestones,
        pastMatches,
        contractWeeksRemaining: newContractWeeks,
        gameOver,
        gameOverReason
      }
    })
  }

  if (!careerState) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="animate-spin text-gold" size={48} />
      </main>
    )
  }

  return (
    <main className="h-screen bg-background flex flex-col overflow-hidden">
      <Toaster position="top-right" toastOptions={{ 
        style: { background: '#1a1815', color: '#e8e0d0', border: '1px solid #3a3530' } 
      }} />

      {/* Match Moment Modal */}
      {pendingMatchMoment?.matchMoment && (
        <MatchMomentModal
          moment={pendingMatchMoment.matchMoment}
          onChoice={handleMatchMomentChoice}
        />
      )}

      {/* Top Bar */}
      <header className="bg-surface border-b border-border px-6 py-3 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <h1 className="font-bebas text-3xl text-primary-text tracking-wider">CAREER MODE</h1>
          <span className="text-[10px] uppercase tracking-widest text-secondary-text border border-border px-2 py-1 rounded">
            TKO Era • 2026
          </span>
        </div>
        <div className="flex items-center gap-3">
          {careerState.currentFeud && (
            <span className="text-xs bg-accent/20 border border-accent/50 text-accent px-3 py-1 rounded">
              Feuding: {careerState.currentFeud.opponent} ({careerState.currentFeud.heat})
            </span>
          )}
          {careerState.assignedMatch && (
            <span className="text-xs bg-blue-500/20 border border-blue-500/50 text-blue-400 px-3 py-1 rounded">
              Next: vs {careerState.assignedMatch.opponent} ({careerState.assignedMatch.matchType})
            </span>
          )}
          <button 
            onClick={handleReset}
            className="p-2 text-secondary-text hover:text-accent transition-colors"
            title="Reset Career"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </header>

      {/* Game Over Overlay */}
      {careerState.gameOver && (
        <div className="absolute inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="text-center max-w-lg">
            <h2 className="font-bebas text-6xl text-accent mb-4">CAREER OVER</h2>
            <p className="text-secondary-text text-sm mb-4 uppercase tracking-wider">
              {careerState.gameOverReason === 'released' && 'Future Endeavoured'}
              {careerState.gameOverReason === 'injury' && 'Career-Ending Injury'}
              {careerState.gameOverReason === 'demoted' && 'Sent Back to NXT'}
              {careerState.gameOverReason === 'walked-out' && 'You Walked Out'}
            </p>
            <p className="text-primary-text font-serif italic mb-8">{careerState.narrative}</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => window.location.href = '/career/create'}
                className="px-6 py-3 bg-accent hover:bg-accent/90 text-white font-bebas text-xl rounded"
              >
                NEW CAREER
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-6 py-3 border border-border text-secondary-text rounded hover:border-gold/50"
              >
                MAIN MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Character Sheet */}
        <div className="w-72 min-w-[280px] flex-shrink-0">
          <CharacterSheet
            player={careerState.player}
            milestones={careerState.milestones}
            contractWeeksRemaining={careerState.contractWeeksRemaining}
            weeklySalary={careerState.weeklySalary}
            turn={careerState.turn}
            date={careerState.date}
          />
        </div>

        {/* Center: Narrative + Choices */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Active Storylines */}
          {careerState.metaArcs && careerState.metaArcs.length > 0 && (
            <div className="bg-accent/10 border-b border-accent/30 p-2 text-xs flex flex-wrap gap-2 items-center">
              <span className="font-bebas text-accent tracking-widest mr-2">YOUR STORYLINES:</span>
              {careerState.metaArcs.map((arc: string, i: number) => (
                <span key={i} className="bg-background border border-accent/50 text-gray-300 px-2 py-0.5 rounded shadow-sm">{arc}</span>
              ))}
            </div>
          )}

          {/* Narrative */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <NarrativeDisplay
              narrative={careerState.narrative}
              speakerLines={careerState.speakerLines}
              sceneTitle={careerState.sceneTitle || 'Locker Room'}
            />
          </div>

          {/* Loading */}
          {loading && (
            <div className="p-6 flex items-center gap-3 border-t border-border">
              <Loader2 className="animate-spin text-gold" size={20} />
              <span className="text-secondary-text text-sm">The week plays out...</span>
            </div>
          )}

          {/* Decisions */}
          {!loading && !careerState.gameOver && careerState.choices.length > 0 && (
            <CareerDecisionPanel
              choices={careerState.choices}
              onMakeDecision={handleDecision}
              disabled={loading}
            />
          )}
        </div>
      </div>
    </main>
  )
}
