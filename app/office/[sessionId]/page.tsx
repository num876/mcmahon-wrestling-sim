'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ATTITUDE_INITIAL_STATE, ROCK_N_WRESTLING_INITIAL_STATE, NEW_GENERATION_INITIAL_STATE, RUTHLESS_AGGRESSION_INITIAL_STATE, TKO_ERA_INITIAL_STATE } from '@/lib/game-state'
import { GameState, BookedSegment, PastShow, SegmentStyle, SEGMENT_COSTS, Talent } from '@/types/game'
import { LockerRoom } from '@/components/LockerRoom'
import { RatingsTracker } from '@/components/RatingsTracker'
import { RivalryBoard } from '@/components/RivalryBoard'
import { CardBuilder } from '@/components/CardBuilder'
import { DecisionPanel } from '@/components/DecisionPanel'
import { NarrativeDisplay } from '@/components/NarrativeDisplay'
import { HistoryModal } from '@/components/HistoryModal'
import { DirtSheet } from '@/components/DirtSheet'
import { TransferMarket } from '@/components/TransferMarket'
import { ProductionUpgrades } from '@/components/ProductionUpgrades'
import { StorylineDashboard } from '@/components/StorylineDashboard'
import { MondayNightWarModal } from '@/components/MondayNightWarModal'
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
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setGameState(JSON.parse(savedState))
        return
      } catch (e) {
        console.error("Failed to parse saved state", e)
      }
    }
    
    let baseState = { ...ATTITUDE_INITIAL_STATE, sessionId }
    if (sessionId.includes('rock-n-wrestling')) baseState = { ...ROCK_N_WRESTLING_INITIAL_STATE, sessionId }
    else if (sessionId.includes('new-generation')) baseState = { ...NEW_GENERATION_INITIAL_STATE, sessionId }
    else if (sessionId.includes('ruthless-aggression')) baseState = { ...RUTHLESS_AGGRESSION_INITIAL_STATE, sessionId }
    else if (sessionId.includes('tko-era')) baseState = { ...TKO_ERA_INITIAL_STATE, sessionId }

    // Inject CAWs
    const savedCaws = localStorage.getItem('wwe-caws')
    if (savedCaws) {
      try {
        const caws = JSON.parse(savedCaws)
        if (caws && caws.length > 0) {
          baseState.talent = [...baseState.talent, ...caws]
        }
      } catch (e) {
        console.error("Failed to parse CAWs", e)
      }
    }

    setGameState(baseState)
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
  const [showDirtSheet, setShowDirtSheet] = useState(false)
  const [showWarModal, setShowWarModal] = useState(false)
  const [bookedCard, setBookedCard] = useState<BookedSegment[]>([])
  const [activeTab, setActiveTab] = useState<'rivalries' | 'transfer' | 'upgrades'>('rivalries')

  const handleSignTalent = (talent: Talent, cost: number) => {
    if (!gameState) return
    setGameState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        talent: [...prev.talent, talent],
        cashReserves: prev.cashReserves - cost
      }
    })
    toast.success(`Signed ${talent.name}! Cost: $${cost.toFixed(1)}M`, { icon: '✍️' })
  }

  const handlePurchaseUpgrade = (upgradeId: string, cost: number) => {
    if (!gameState) return
    setGameState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        upgrades: [...(prev.upgrades || []), upgradeId],
        cashReserves: prev.cashReserves - cost
      }
    })
    toast.success(`Purchased Upgrade! Cost: $${cost.toFixed(1)}M`, { icon: '🏗️' })
  }

  const handleDecision = async (choiceId: string) => {
    if (!gameState) return
    setLoading(true)
    
    try {
      const choice = gameState.activeIncident?.options?.find(c => c.id === choiceId) 
        || gameState.choices.find(c => c.id === choiceId)
      const userMessage = `I choose: ${choice?.label} (${choice?.risk})`
      
      const newMessages = [...messages, { role: 'user' as const, content: userMessage }]
      
      // Deterministic Match Math
      const heatMultipliers: Record<string, number> = { cold: 1.0, warm: 1.2, hot: 1.5, nuclear: 2.0 }
      const cardWithRatings = bookedCard.map(segment => {
        if (segment.type === 'Match' && segment.talentIds.length > 0) {
          const talents = segment.talentIds.map(id => gameState.talent.find(t => t.id === id)).filter(Boolean)
          if (talents.length > 0) {
            const avgWorkrate = talents.reduce((sum, t) => sum + (t?.workrate || 50), 0) / talents.length
            
            // Check if there's a feud between any two talents in the match
            let maxFeudHeat = 1.0
            for (let i = 0; i < talents.length; i++) {
              for (let j = i + 1; j < talents.length; j++) {
                const feud = gameState.feuds.find(f => (f.talentA === talents[i]?.name && f.talentB === talents[j]?.name) || (f.talentA === talents[j]?.name && f.talentB === talents[i]?.name))
                if (feud) {
                  maxFeudHeat = Math.max(maxFeudHeat, heatMultipliers[feud.heat] || 1.0)
                }
              }
            }
            
            // Check Tag Team Chemistry
            let chemistryBonus = 0
            if (segment.style === 'Tag Team' && gameState.tagTeams) {
               for (const team of gameState.tagTeams) {
                 if (talents.some(t => t?.name === team.memberA) && talents.some(t => t?.name === team.memberB)) {
                   chemistryBonus += 15 // massive bonus for established tag teams
                 }
               }
            }
            
            let rating = (avgWorkrate * maxFeudHeat) + chemistryBonus
            // Convert to a 5-star scale for easier reading by AI
            rating = Math.min(5.0, Math.max(0, rating / 20))
            return { ...segment, rating }
          }
        } else if (segment.type === 'Promo' || segment.type === 'Cinematic') {
          // Promo ratings based on Charisma and Heat
          const talents = segment.talentIds.map(id => gameState.talent.find(t => t.id === id)).filter(Boolean)
          if (talents.length > 0) {
             const avgCharisma = talents.reduce((sum, t) => sum + (t?.heat || 50), 0) / talents.length
             let rating = avgCharisma / 20
             if (segment.type === 'Cinematic') rating += 1.0 // Huge boost for cinematic
             return { ...segment, rating: Math.min(5.0, rating) }
          }
        }
        return segment
      })

      const response = await fetch('/api/vince', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: gameState,
          playerChoice: choice?.label || choiceId,
          bookedCard: cardWithRatings,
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
        const parsed = JSON.parse(fullJson)
        
        // Update game state
        if (parsed.stateUpdates) {
           const updates = parsed.stateUpdates
           
           setGameState(prev => {
             if (!prev) return prev;
             
             // Find the choice the user made to apply its cost
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
             const selectedChoice = prev.activeIncident?.options?.find((c: any) => c.id === choiceId) 
               // eslint-disable-next-line @typescript-eslint/no-explicit-any
               || prev.choices?.find((c: any) => c.id === choiceId)
             let choiceCost = 0
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
             if (selectedChoice && (selectedChoice as any).expectedCost) {
               // eslint-disable-next-line @typescript-eslint/no-explicit-any
               const match = (selectedChoice as any).expectedCost.match(/([+-]?)\$([\d.]+)([MkK]?)/)
               if (match) {
                 choiceCost = parseFloat(match[2])
                 if (match[3] === 'k' || match[3] === 'K') choiceCost /= 1000
                 if (match[1] === '-') choiceCost *= -1
               }
             }

             // Deterministic Math: Deduct Salaries + Choice Cost + Segment Costs + Merch Sales
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
             const totalWeeklySalaries = prev.talent.reduce((sum: any, t: any) => sum + (t.salary || 0), 0)
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
             const totalSegmentCosts = bookedCard.reduce((sum: any, seg: any) => sum + (SEGMENT_COSTS[seg.style as SegmentStyle] || 0), 0)
             const merchSales = updates.merchandiseSales || 0
             let newCash = Math.max(0, (prev.cashReserves || 0) - totalWeeklySalaries + choiceCost - totalSegmentCosts + merchSales)
             
             let gameOver = prev.gameOver
             let outcome = prev.outcome
             let forcedNarrative = parsed.narrative
             
             // TV Deal Logic
             let newTvDeals = [...(prev.tvDeals || [])]
             if (newTvDeals.length > 0) {
               newTvDeals = newTvDeals.map(deal => {
                 const currentExpiry = parseInt(deal.dealExpiry.split(' ')[0]) || 0
                 if (currentExpiry <= 1) {
                   // Deal Expiring this week! Check ratings.
                   if ((updates.weeklyRating || prev.weeklyRating) >= deal.ratingTarget) {
                     toast.success(`TV DEAL RENEWED! +$${deal.annualValue}M`, { icon: '📺', duration: 6000 })
                     newCash += deal.annualValue
                     return { ...deal, dealExpiry: '52 weeks' } // Renew for 1 year
                   } else {
                     gameOver = true
                     outcome = 'bankrupt'
                     forcedNarrative = `CANCELLED. You failed to meet the ${deal.network} rating target of ${deal.ratingTarget}. They cancelled your TV deal. Without television revenue, the company has folded. It's over.`
                     return deal
                   }
                 } else {
                   return { ...deal, dealExpiry: `${currentExpiry - 1} weeks`, currentRating: updates.weeklyRating || prev.weeklyRating }
                 }
               })
             }

             // Toast notifications for stat changes
             if (choiceCost !== 0) {
               toast(choiceCost < 0 ? `Cost applied: -$${Math.abs(choiceCost).toFixed(2)}M` : `Revenue applied: +$${choiceCost.toFixed(2)}M`, { icon: '💰' })
             }
             if (merchSales > 0) {
               toast.success(`Merchandise Sales: +$${merchSales.toFixed(2)}M`, { icon: '👕' })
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
             if (newCash <= 0) {
                gameOver = true
                outcome = 'bankrupt'
                forcedNarrative = "BANKRUPT. The board has removed you from power immediately. The company's assets are being liquidated. It's over."
             } else if (updates.lockerRoomMorale !== undefined && updates.lockerRoomMorale <= 0) {
                gameOver = true
                outcome = 'bankrupt'
                forcedNarrative = "LOCKER ROOM MUTINY. The talent have walked out. There is no show tonight. The network has cancelled our deal. It's over."
             } else if (prev.turn >= 10) {
                gameOver = true
                // Evaluate Endings based on Era
                if (prev.eraId === 'rock-n-wrestling') {
                   const andre = prev.talent.find(t => t.name === 'Andre the Giant')
                   if (newCash > 20 && andre && andre.loyalty > 70) outcome = 'legacy-bridge'
                   else if (newCash > 20) outcome = 'empire-founded'
                   else outcome = 'overextended'
                   forcedNarrative = `ERA COMPLETE. The 80s boom comes to a close. (Ending: ${outcome})`
                } else if (prev.eraId === 'new-generation') {
                   const bret = prev.talent.find(t => t.name === 'Bret Hart')
                   const shawn = prev.talent.find(t => t.name === 'Shawn Michaels')
                   if (bret && bret.loyalty < 25 && shawn && shawn.heat > 85) outcome = 'the-screwjob-seed'
                   else if ((updates.senateHeat || prev.senateHeat) > 50) outcome = 'bleeding-talent'
                   else outcome = 'stable-transition'
                   forcedNarrative = `ERA COMPLETE. The New Generation yields to attitude. (Ending: ${outcome})`
                } else if (prev.eraId === 'attitude-era') {
                   const currentRating = updates.weeklyRating || prev.weeklyRating
                   const threat = updates.wcwThreatLevel || prev.wcwThreatLevel
                   if (currentRating > 4.5 && threat < 30) outcome = 'dominant'
                   else if ((updates.senateHeat || prev.senateHeat) > 90) outcome = 'legal-reckoning'
                   else outcome = 'pyrrhic-victory'
                   forcedNarrative = `ERA COMPLETE. The Monday Night War is over. (Ending: ${outcome})`
                } else if (prev.eraId === 'tko-era') {
                   const board = updates.boardHeat || prev.boardHeat || 0
                   const engagement = updates.streamEngagement || prev.streamEngagement || 0
                   const legacy = updates.legacyLoyalty || prev.legacyLoyalty || 100
                   if (board > 90) outcome = 'governance-capture'
                   else if (engagement > 300 && legacy < 30) outcome = 'content-machine'
                   else if (board < 40) outcome = 'the-independent-path'
                   else outcome = 'kades-company'
                   forcedNarrative = `ERA COMPLETE. The corporate age redefines the business. (Ending: ${outcome})`
                }
             }

             if (updates.rivalNews && updates.rivalNews.length > 0) {
               setShowDirtSheet(true)
             }

             // Merge talent updates
             const newTalent = [...prev.talent]
             if (updates.talentUpdates) {
               // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
               card: cardWithRatings,
               rating: updates.weeklyRating || prev.weeklyRating
             }
             const pastShows = [...(prev.pastShows || []), newShow]

             return {
               ...prev,
               ...updates,
               activeIncident: updates.activeIncident || undefined,
               factions: updates.factions || prev.factions,
               feuds: updates.feuds 
                 // eslint-disable-next-line @typescript-eslint/no-explicit-any
                 ? updates.feuds.map((newF: any) => {
                     // eslint-disable-next-line @typescript-eslint/no-explicit-any
                     const oldF = prev.feuds?.find((f: any) => f.id === newF.id)
                     return { ...newF, weeks: (oldF ? oldF.weeks : 0) + 1 }
                   })
                 // eslint-disable-next-line @typescript-eslint/no-explicit-any
                 : (prev.feuds || []).map((f: any) => ({ ...f, weeks: (f.weeks || 0) + 1 })),
               metaArcs: updates.metaArcs ? [...new Set([...prev.metaArcs || [], ...updates.metaArcs])] : prev.metaArcs,
               cashReserves: newCash,
               tvDeals: newTvDeals,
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
          { role: 'model', content: fullJson } // Store raw response in history
        ])
        
        if (parsed.stateUpdates && (parsed.stateUpdates.wcwThreatLevel > 0 || gameState.wcwThreatLevel > 0)) {
          setShowWarModal(true)
        }
      } catch (e) {
        console.error('Failed to parse Gemini JSON:', e)
        console.log('Raw output:', fullJson)
        toast.error('The model returned invalid JSON. Check console.')
      }
      
    } catch (error) {
      console.error(error)
      toast.error('Error making decision')
    } finally {
      setLoading(false)
    }
  }

  const handleTalentAction = (actionId: 'bonus' | 'suspend' | 'fire', talentId: string, cost?: number) => {
    setGameState(prev => {
      if (!prev) return prev
      let newCash = prev.cashReserves
      let newMorale = prev.lockerRoomMorale
      let newTalent = [...prev.talent]

      if (actionId === 'bonus' && cost) {
        newCash -= cost
        newMorale = Math.min(100, newMorale + 2)
        newTalent = newTalent.map(t => t.id === talentId ? { ...t, loyalty: Math.min(100, t.loyalty + 15) } : t)
        toast.success(`Bonus paid. Loyalty increased.`, { icon: '💰' })
      } else if (actionId === 'suspend') {
        newMorale = Math.max(0, newMorale - 5)
        newTalent = newTalent.map(t => t.id === talentId ? { ...t, loyalty: Math.max(0, t.loyalty - 20), heat: Math.max(0, t.heat - 10), status: 'unhappy' } : t)
        toast.success(`Talent suspended without pay. Morale drops.`, { icon: '⚖️' })
      } else if (actionId === 'fire') {
        newMorale = Math.max(0, newMorale - 15)
        newTalent = newTalent.filter(t => t.id !== talentId)
        toast.success(`Talent terminated. Locker room is shocked.`, { icon: '🔥' })
      }

      return {
        ...prev,
        cashReserves: newCash,
        lockerRoomMorale: newMorale,
        talent: newTalent
      }
    })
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

      {showHistory && <HistoryModal shows={gameState.pastShows || []} roster={gameState.talent} onClose={() => setShowHistory(false)} />}

      {/* MAIN 3-ZONE LAYOUT */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT COLUMN: Narrative & RAW SHEET */}
        <div className="w-3/5 flex flex-col border-r border-border p-6 gap-6 relative">
          
          {loading && (
            <div className="absolute inset-0 bg-background/80 z-50 flex items-center justify-center backdrop-blur-sm">
              <div className="font-bebas text-4xl animate-pulse tracking-widest text-gold">Thinking...</div>
            </div>
          )}

          <StorylineDashboard state={gameState} />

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
          
          {gameState.activeIncident && (
            <div className="bg-red-950/40 border border-red-500/50 rounded p-4 mb-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/10 rounded-bl-full flex items-start justify-end p-2 pointer-events-none">
                <span className="text-red-500 font-bebas text-xs animate-pulse">CRISIS</span>
              </div>
              <h3 className="font-bebas text-xl text-red-400 mb-2 tracking-wide">BACKSTAGE INCIDENT</h3>
              <p className="text-sm text-gray-300 font-serif leading-relaxed mb-3">
                {gameState.activeIncident.description}
              </p>
              <div className="text-xs text-red-400/80 uppercase tracking-widest">
                Resolve this crisis below before proceeding.
              </div>
            </div>
          )}
          
          <div className="h-2/5 overflow-y-auto scrollbar-thin">
            <CardBuilder 
              roster={gameState.talent}
              feuds={gameState.feuds}
              onCardUpdate={setBookedCard} 
            />
          </div>
          
          <DecisionPanel 
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            choices={gameState.activeIncident?.options && gameState.activeIncident.options.length > 0 ? gameState.activeIncident.options as any : gameState.choices} 
            onMakeDecision={handleDecision}
            disabled={loading || gameState.gameOver}
          />
          
        </div>

        {/* RIGHT COLUMN: Locker Room, Rivalries, Ratings */}
        <div className="w-2/5 flex flex-col bg-[#110f0c] p-4 gap-4 overflow-y-auto scrollbar-thin">
          <div className="h-1/3 min-h-[250px]">
            <LockerRoom 
              roster={gameState.talent} 
              cashReserves={gameState.cashReserves}
              onTalentAction={handleTalentAction}
            />
          </div>
          
          <div className="flex-1 min-h-[250px] flex flex-col">
            <div className="flex text-xs font-bebas tracking-widest bg-surface border border-border mb-2">
              <button 
                onClick={() => setActiveTab('rivalries')}
                className={`flex-1 py-2 text-center transition-colors ${activeTab === 'rivalries' ? 'bg-accent text-background' : 'text-secondary-text hover:bg-border'}`}
              >
                RIVALRIES
              </button>
              <button 
                onClick={() => setActiveTab('transfer')}
                className={`flex-1 py-2 text-center transition-colors ${activeTab === 'transfer' ? 'bg-accent text-background' : 'text-secondary-text hover:bg-border'}`}
              >
                TRANSFERS
              </button>
              <button 
                onClick={() => setActiveTab('upgrades')}
                className={`flex-1 py-2 text-center transition-colors ${activeTab === 'upgrades' ? 'bg-accent text-background' : 'text-secondary-text hover:bg-border'}`}
              >
                UPGRADES
              </button>
            </div>
            
            <div className="flex-1 overflow-hidden">
              {activeTab === 'rivalries' && <RivalryBoard feuds={gameState.feuds} />}
              {activeTab === 'transfer' && (
                <TransferMarket 
                  eraId={gameState.eraId} 
                  cashReserves={gameState.cashReserves} 
                  onSignTalent={handleSignTalent} 
                />
              )}
              {activeTab === 'upgrades' && (
                <ProductionUpgrades 
                  state={gameState} 
                  onPurchaseUpgrade={handlePurchaseUpgrade} 
                />
              )}
            </div>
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
            {gameState.outcome?.replace(/-/g, ' ').toUpperCase() || 'GAME OVER'}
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

      {/* DIRT SHEET OVERLAY */}
      {showDirtSheet && gameState.rivalNews && gameState.rivalNews.length > 0 && (
        <DirtSheet 
          news={gameState.rivalNews} 
          threatLevel={gameState.wcwThreatLevel}
          onClose={() => setShowDirtSheet(false)} 
        />
      )}

      {/* MONDAY NIGHT WAR OVERLAY */}
      {showWarModal && gameState.pastShows && gameState.pastShows.length > 0 && (
        <MondayNightWarModal 
          playerCard={gameState.pastShows[gameState.pastShows.length - 1].card}
          playerRating={gameState.pastShows[gameState.pastShows.length - 1].rating}
          rivalName={gameState.eraId === 'attitude-era' ? 'WCW NITRO' : gameState.eraId === 'new-generation' ? 'WCW MONDAY NITRO' : gameState.eraId === 'tko-era' ? 'AEW DYNAMITE' : 'RIVAL TERRITORY'}
          rivalThreat={gameState.wcwThreatLevel}
          onClose={() => setShowWarModal(false)}
        />
      )}
    </div>
  )
}
