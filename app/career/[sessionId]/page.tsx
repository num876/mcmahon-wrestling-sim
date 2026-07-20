'use client'

import { useState, useEffect, useRef, use } from 'react'
import { CareerState } from '@/types/career'
import { CharacterSheet } from '@/components/CharacterSheet'
import { LifestyleShop } from '@/components/LifestyleShop'
import { LockerRoomGraph } from '@/components/LockerRoomGraph'
import { CareerDecisionPanel } from '@/components/CareerDecisionPanel'
import { PromoMiniGame } from '@/components/PromoMiniGame'
import { MatchMomentModal } from '@/components/MatchMomentModal'
import { WrestlersCourtModal } from '@/components/WrestlersCourtModal'
import { NarrativeDisplay } from '@/components/NarrativeDisplay'
import { RotateCcw, Loader2 } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

import { CinematicVSScreen } from '@/components/CinematicVSScreen'
import { playClick, playHover } from '@/lib/audio'

export default function CareerPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params)
  const [careerState, setCareerState] = useState<CareerState | null>(null)
  const [loading, setLoading] = useState(false)
  const [streamedNarrative, setStreamedNarrative] = useState('')
  const [pendingMatchMoment, setPendingMatchMoment] = useState<Record<string, unknown> | null>(null)
  const [leftTab, setLeftTab] = useState<'stats' | 'lifestyle' | 'locker-room'>('stats')
  const [showPromoMinigame, setShowPromoMinigame] = useState(false)
  const [showWrestlersCourt, setShowWrestlersCourt] = useState(false)
  const [showCinematic, setShowCinematic] = useState(false)
  const [cinematicData, setCinematicData] = useState<Record<string, unknown> | null>(null)

  // Global Audio Listeners
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        playHover()
      }
    }
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        playClick()
      }
    }
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('click', handleClick)
    }
  }, [])
  
  const handleWrestlersCourtResolve = (penaltyCash: number, penaltyHeat: number, newBackstageHeat: number) => {
    setShowWrestlersCourt(false)
    if (!careerState) return
    setCareerState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        bankBalance: Math.max(0, prev.bankBalance - (penaltyCash / 1000)), // bankBalance is in thousands
        backstageHeat: newBackstageHeat,
        player: {
          ...prev.player,
          heat: Math.max(0, prev.player.heat - penaltyHeat)
        }
      }
    })
  }

  const handlePromoComplete = (heatGained: number) => {
    setShowPromoMinigame(false)
    if (!careerState) return
    setCareerState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        player: {
          ...prev.player,
          heat: Math.min(100, prev.player.heat + heatGained)
        }
      }
    })
  }

  // Load state from localStorage
  useEffect(() => {
    if (!sessionId) return
    const saved = localStorage.getItem(`wwe-career-state-${sessionId}`)
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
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

      const newMessages = [...(careerState.messageHistory || [])]
      newMessages.push({ role: 'user', content: playerChoice })
      if (newMessages.length > 6) newMessages.splice(0, newMessages.length - 6)

      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: careerState,
          playerChoice: choice?.label || choiceId,
          messageHistory: newMessages
        })
      })

      if (!response.ok) throw new Error('Career API failed')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      const decoder = new TextDecoder()
      let fullJson = ''

      setStreamedNarrative('')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullJson += decoder.decode(value, { stream: true })

        // Extract narrative on the fly
        const narrativeMatch = fullJson.match(/"narrative"\s*:\s*"((?:[^"\\]|\\.)*)/)
        if (narrativeMatch) {
          const raw = narrativeMatch[1]
          setStreamedNarrative(raw.replace(/\\n/g, '\n').replace(/\\"/g, '"'))
        }
      }

      try {
        const parsed = JSON.parse(fullJson)
        newMessages.push({ role: 'assistant', content: JSON.stringify(parsed) })

        // Check for mid-match moment
        if (parsed.matchMoment) {
          if (careerState.week === 4 && careerState.assignedMatch) {
            setCinematicData({
              playerName: careerState.player.ringName,
              playerAlignment: careerState.player.alignment,
              opponentName: careerState.assignedMatch.opponent,
              opponentAlignment: 'heel' // Since we don't track opponent alignment deeply, default to heel
            })
            setShowCinematic(true)
          }

          setPendingMatchMoment({ ...parsed, newMessages })
          setLoading(false)
          return
        }

        parsed.newMessages = newMessages
        applyCareerUpdate(parsed)
      } catch (e) {
        console.error('Failed to parse career JSON:', e)
        toast.error('Failed to parse AI response')
      }
    } catch (error: unknown) {
      console.error('Career API error:', error)
      toast.error('Failed to contact the AI')
    }
    setLoading(false)
  }

  const handleMatchMomentChoice = async (optionId: string) => {
    if (!careerState || !pendingMatchMoment) return
    setLoading(true)

    const momentOption = pendingMatchMoment.matchMoment.options.find((o: Record<string, unknown>) => o.id === optionId)

    try {
      const stateForAPI = JSON.parse(JSON.stringify(careerState))
      const updates = pendingMatchMoment.stateUpdates || {}
      
      // Merge partial state updates so AI has context of the first half of the match
      if (updates.heat !== undefined) stateForAPI.player.heat = updates.heat
      if (updates.loyalty !== undefined) stateForAPI.player.loyalty = updates.loyalty
      if (updates.stamina !== undefined) stateForAPI.player.stamina = updates.stamina
      if (updates.fanConnection !== undefined) stateForAPI.player.fanConnection = updates.fanConnection
      if (updates.cardPosition) stateForAPI.player.cardPosition = updates.cardPosition
      if (updates.alignment) stateForAPI.player.alignment = updates.alignment
      
      if (pendingMatchMoment.narrative) stateForAPI.narrative = pendingMatchMoment.narrative
      if (pendingMatchMoment.sceneTitle) stateForAPI.sceneTitle = pendingMatchMoment.sceneTitle
      if (updates.metaArcs) stateForAPI.metaArcs = updates.metaArcs
      if (updates.currentFeud) stateForAPI.currentFeud = updates.currentFeud

      const newMessages = [...(pendingMatchMoment.newMessages || [])]
      newMessages.push({ role: 'user', content: `(Match moment choice) ${momentOption?.label || optionId}` })

      // Calculate step by counting match moment choices since the start of this turn (last 'I choose:')
      const lastTurnChoiceIdx = newMessages.map(m => m.content.startsWith('I choose:')).lastIndexOf(true)
      const messagesThisTurn = lastTurnChoiceIdx >= 0 ? newMessages.slice(lastTurnChoiceIdx) : newMessages
      const stepCount = messagesThisTurn.filter(m => m.content.includes('(Match moment choice)')).length

      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: stateForAPI,
          playerChoice: `(Continuing from mid-match moment)`,
          matchMomentChoice: momentOption?.label || optionId,
          matchMomentStep: stepCount,
          messageHistory: newMessages
        })
      })

      if (!response.ok) throw new Error('Career API failed')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      const decoder = new TextDecoder()
      let fullJson = ''
      setStreamedNarrative('')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullJson += decoder.decode(value, { stream: true })

        const narrativeMatch = fullJson.match(/"narrative"\s*:\s*"((?:[^"\\]|\\.)*)/)
        if (narrativeMatch) {
          const raw = narrativeMatch[1]
          setStreamedNarrative(raw.replace(/\\n/g, '\n').replace(/\\"/g, '"'))
        }
      }

      try {
        const parsed = JSON.parse(fullJson)
        newMessages.push({ role: 'assistant', content: JSON.stringify(parsed) })
        
        // Merge the previous state updates into this final one so we don't lose them!
        const finalUpdates = parsed.stateUpdates || {}
        parsed.stateUpdates = { ...updates, ...finalUpdates }
        parsed.newMessages = newMessages
        
        // If there's ANOTHER match moment in the response, chain it!
        if (parsed.matchMoment) {
          setPendingMatchMoment({ ...parsed, newMessages })
          setLoading(false)
          return
        }

        applyCareerUpdate(parsed)
      } catch (e) {
        console.error('Failed to parse match moment JSON:', e)
        toast.error('Failed to parse match moment response')
      }
    } catch (error: unknown) {
      console.error('Match moment API error:', error)
      toast.error('Failed to resolve match moment')
    }

    setPendingMatchMoment(null)
    setLoading(false)
  }

  const applyCareerUpdate = (parsed: Record<string, unknown>) => {
    if (!careerState) return

    const updates = parsed.stateUpdates || {}

    // Toast notifications (side effects MUST be outside setCareerState)
    if (updates.heat !== undefined && updates.heat !== careerState.player.heat) {
      const diff = updates.heat - careerState.player.heat
      if (diff > 0) toast.success(`Heat +${diff}`, { icon: '🔥' })
      else toast.error(`Heat ${diff}`, { icon: '❄️' })
    }
    if (updates.loyalty !== undefined && updates.loyalty !== careerState.player.loyalty) {
      const diff = updates.loyalty - careerState.player.loyalty
      if (diff > 0) toast.success(`Loyalty +${diff}`, { icon: '💙' })
      else toast.error(`Loyalty ${diff}`, { icon: '💔' })
    }
    if (updates.cardPosition && updates.cardPosition !== careerState.player.cardPosition) {
      toast.success(`Card position: ${updates.cardPosition}`, { icon: '📊' })
    }
    if (updates.matchResult) {
      const icon = updates.matchResult.result === 'win' ? '🏆' : updates.matchResult.result === 'loss' ? '😤' : '🤝'
      toast(`${updates.matchResult.result.toUpperCase()} vs ${updates.matchResult.opponent} (${updates.matchResult.rating}★)`, { icon })
    }
    if (updates.milestonesUnlocked) {
      updates.milestonesUnlocked.forEach((mId: string) => {
        const milestone = careerState.milestones.find(m => m.id === mId)
        if (milestone && !milestone.achieved) {
          toast.success(`MILESTONE: ${milestone.label}`, { icon: '🏅', duration: 5000 })
        }
      })
    }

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
      
      let newBackstageHeat = prev.backstageHeat
      if (updates.backstageHeat !== undefined) {
         newBackstageHeat = Math.max(0, Math.min(100, updates.backstageHeat))
      }
      
      if (newBackstageHeat > 80) {
         setShowWrestlersCourt(true)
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
      }

      // Milestones
      const milestones = [...prev.milestones]
      if (updates.milestonesUnlocked) {
        updates.milestonesUnlocked.forEach((mId: string) => {
          const idx = milestones.findIndex(m => m.id === mId)
          if (idx !== -1 && !milestones[idx].achieved) {
            milestones[idx] = { ...milestones[idx], achieved: true, turnAchieved: prev.turn + 1 }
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
      } else if (parsed.gameOver || updates.gameOver) {
        gameOver = true
        gameOverReason = 'walked-out'
      }

      const newContractWeeks = prev.turn > 0 ? Math.max(0, prev.contractWeeksRemaining - 1) : prev.contractWeeksRemaining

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
        metaArcs: updates.metaArcs ? [...new Set([...prev.metaArcs || [], ...updates.metaArcs])] : prev.metaArcs,
        arcStep: updates.arcStep !== undefined ? updates.arcStep : prev.arcStep,
        currentArc: updates.currentArc !== undefined ? updates.currentArc : prev.currentArc,
        crossroadsPending: updates.crossroadsPending !== undefined ? updates.crossroadsPending : prev.crossroadsPending,
        rivalryPath: updates.rivalryPath !== undefined ? updates.rivalryPath : prev.rivalryPath,
        messageHistory: parsed.newMessages || prev.messageHistory,
        milestones,
        pastMatches,
        contractWeeksRemaining: newContractWeeks,
        weeklySalary: updates.weeklySalary !== undefined ? updates.weeklySalary : prev.weeklySalary,
        bankBalance: (prev.bankBalance || 0) + ((updates.weeklySalary !== undefined ? updates.weeklySalary : prev.weeklySalary) * 1000),
        trainingPoints: (prev.trainingPoints || 0) + 1,
        relationships: updates.relationships !== undefined ? updates.relationships : (prev.relationships || []),
        lifestylePerks: prev.lifestylePerks || [],
        backstageHeat: newBackstageHeat,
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
    <main className="h-screen bg-background text-primary-text flex flex-col mesh-bg overflow-hidden relative">
      <Toaster position="top-right" toastOptions={{ 
        style: { background: '#1a1815', color: '#e8e0d0', border: '1px solid #3a3530' } 
      }} />

      {/* Cinematic VS Screen */}
      {showCinematic && cinematicData && (
        <CinematicVSScreen
          playerName={cinematicData.playerName}
          playerAlignment={cinematicData.playerAlignment}
          opponentName={cinematicData.opponentName}
          opponentAlignment={cinematicData.opponentAlignment}
          onComplete={() => setShowCinematic(false)}
        />
      )}

      {/* Match Moment Modal */}
      {!showCinematic && pendingMatchMoment?.matchMoment && (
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
            Wk {careerState.week} {careerState.currentMonth} • {careerState.player.brand.toUpperCase()} • PPV: {careerState.upcomingPPV}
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
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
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
        {/* Left: Sidebar */}
        <div className="w-72 min-w-[280px] flex-shrink-0 flex flex-col bg-surface border-r border-border">
          {/* Tab Navigation */}
          <div className="flex border-b border-border text-xs font-bebas tracking-widest uppercase">
            <button 
              onClick={() => setLeftTab('stats')}
              className={`flex-1 py-3 transition-colors ${leftTab === 'stats' ? 'bg-accent/20 text-accent border-b-2 border-accent' : 'text-secondary-text hover:text-primary-text'}`}
            >
              Stats
            </button>
            <button 
              onClick={() => setLeftTab('lifestyle')}
              className={`flex-1 py-3 transition-colors ${leftTab === 'lifestyle' ? 'bg-accent/20 text-accent border-b-2 border-accent' : 'text-secondary-text hover:text-primary-text'}`}
            >
              Lifestyle
            </button>
            <button 
              onClick={() => setLeftTab('locker-room')}
              className={`flex-1 py-3 transition-colors ${leftTab === 'locker-room' ? 'bg-accent/20 text-accent border-b-2 border-accent' : 'text-secondary-text hover:text-primary-text'}`}
            >
              Locker Room
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin">
            {leftTab === 'stats' && (
              <CharacterSheet
                player={careerState.player}
                milestones={careerState.milestones}
                contractWeeksRemaining={careerState.contractWeeksRemaining}
                weeklySalary={careerState.weeklySalary}
                bankBalance={careerState.bankBalance}
                turn={careerState.turn}
                date={careerState.date}
                backstageHeat={careerState.backstageHeat}
                currentArc={careerState.currentArc}
                crossroadsPending={careerState.crossroadsPending}
                onPromoTrigger={() => setShowPromoMinigame(true)}
              />
            )}
            {leftTab === 'lifestyle' && (
              <LifestyleShop 
                trainingPoints={careerState.trainingPoints || 0} 
                perks={careerState.lifestylePerks || []} 
                onPurchase={(perkId, cost, statType, statBoost) => {
                  setCareerState(prev => {
                    if (!prev) return prev
                    const newPlayer = { ...prev.player }
                    // Apply stat boost dynamically based on type string
                    if (statType in newPlayer) {
                       (newPlayer as Record<string, number | string>)[statType] = Math.min(100, ((newPlayer as Record<string, number>)[statType] || 0) + statBoost)
                       toast.success(`+${statBoost} ${statType.toUpperCase()}`, { icon: '💪' })
                    }
                    return { 
                      ...prev, 
                      trainingPoints: prev.trainingPoints - cost,
                      lifestylePerks: [...(prev.lifestylePerks || []), perkId],
                      player: newPlayer
                    }
                  })
                }}
              />
            )}
            {leftTab === 'locker-room' && (
              <LockerRoomGraph relationships={careerState.relationships} />
            )}
          </div>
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
              narrative={loading && streamedNarrative ? streamedNarrative : careerState.narrative} 
              speakerLines={loading ? undefined : careerState.speakerLines}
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

          {/* First Turn Start Button */}
          {!loading && !careerState.gameOver && careerState.choices.length === 0 && careerState.turn === 0 && (
            <div className="bg-surface border-t border-border p-6 mt-auto text-center">
              <button
                onClick={() => handleDecision('begin')}
                className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-bebas text-2xl rounded transition-colors shadow-[0_0_20px_rgba(201,39,45,0.3)]"
              >
                BEGIN FIRST WEEK
              </button>
            </div>
          )}
        </div>
      </div>

      {showPromoMinigame && careerState && (
        <PromoMiniGame
          playerCharisma={careerState.player.charisma}
          onComplete={handlePromoComplete}
          onClose={() => setShowPromoMinigame(false)}
        />
      )}

      {showWrestlersCourt && careerState && (
        <WrestlersCourtModal
          eraId={careerState.eraId}
          playerName={careerState.player.ringName}
          backstageHeat={careerState.backstageHeat}
          onResolve={handleWrestlersCourtResolve}
        />
      )}
    </main>
  )
}
