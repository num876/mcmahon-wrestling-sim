import { useState, useMemo, useEffect } from 'react'
import { Talent, Era } from '@/types/game'

interface Props {
  eraId: Era
  cashReserves: number
  onSignTalent: (talent: Talent, cost: number) => void
}

const HISTORICAL_FREE_AGENTS: Record<Era, Partial<Talent>[]> = {
  'rock-n-wrestling': [
    { name: 'Ric Flair', heat: 95, loyalty: 10, salary: 0.8, role: 'main-eventer' },
    { name: 'Dusty Rhodes', heat: 92, loyalty: 20, salary: 0.6, role: 'main-eventer' },
    { name: 'Road Warriors', heat: 96, loyalty: 50, salary: 0.7, role: 'main-eventer' }
  ],
  'new-generation': [
    { name: 'Sting', heat: 94, loyalty: 5, salary: 1.0, role: 'main-eventer' },
    { name: 'Vader', heat: 88, loyalty: 30, salary: 0.6, role: 'main-eventer' },
    { name: 'Brian Pillman', heat: 80, loyalty: 60, salary: 0.3, role: 'midcard' }
  ],
  'attitude-era': [
    { name: 'Goldberg', heat: 98, loyalty: 10, salary: 1.5, role: 'main-eventer' },
    { name: 'Diamond Dallas Page', heat: 89, loyalty: 25, salary: 0.7, role: 'main-eventer' },
    { name: 'Chris Benoit', heat: 85, loyalty: 70, salary: 0.5, role: 'midcard' },
    { name: 'Eddie Guerrero', heat: 82, loyalty: 65, salary: 0.4, role: 'midcard' }
  ],
  'ruthless-aggression': [
    { name: 'AJ Styles', heat: 85, loyalty: 40, salary: 0.4, role: 'midcard' },
    { name: 'Samoa Joe', heat: 82, loyalty: 50, salary: 0.3, role: 'midcard' },
    { name: 'Sting', heat: 90, loyalty: 10, salary: 1.0, role: 'main-eventer' }
  ],
  'tko-era': [
    { name: 'MJF', heat: 95, loyalty: 30, salary: 1.2, role: 'main-eventer' },
    { name: 'Will Ospreay', heat: 92, loyalty: 40, salary: 0.9, role: 'main-eventer' },
    { name: 'Kazuchika Okada', heat: 90, loyalty: 20, salary: 1.0, role: 'main-eventer' },
    { name: 'Kenny Omega', heat: 91, loyalty: 15, salary: 1.1, role: 'main-eventer' }
  ]
}

export function TransferMarket({ eraId, cashReserves, onSignTalent }: Props) {
  const [bids, setBids] = useState<Record<string, boolean>>({})
  const [biddingAgent, setBiddingAgent] = useState<Partial<Talent> | null>(null)
  const [currentBid, setCurrentBid] = useState<number>(0)
  const [rivalBid, setRivalBid] = useState<number>(0)
  const [biddingRound, setBiddingRound] = useState<number>(1)
  const [biddingMessage, setBiddingMessage] = useState<string>('')

  const [availableAgents, setAvailableAgents] = useState<Partial<Talent>[]>([])

  useEffect(() => {
    const agents = HISTORICAL_FREE_AGENTS[eraId] || []
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAvailableAgents([...agents].sort(() => 0.5 - Math.random()).slice(0, 3))
  }, [eraId])

  const initiateBid = (agent: Partial<Talent>) => {
    const baseCost = (agent.salary || 0.5) * 5 + 1.0 
    if (cashReserves < baseCost) return
    
    setBiddingAgent(agent)
    setCurrentBid(baseCost)
    // eslint-disable-next-line react-hooks/purity
    const initialRivalBid = baseCost + (Math.random() * 2)
    setRivalBid(initialRivalBid)
    setBiddingRound(1)
    setBiddingMessage(`Rival promotion has offered $${initialRivalBid.toFixed(1)}M.`)
  }

  const handleRaiseBid = () => {
     if (cashReserves < currentBid + 1) {
        setBiddingMessage("You don't have enough cash to raise!")
        return
     }
     const newBid = currentBid + 1.5
     setCurrentBid(newBid)
     
     // Rival AI
     // eslint-disable-next-line react-hooks/purity
     const maxRivalBudget = ((biddingAgent?.salary || 0.5) * 10) + (Math.random() * 5)
     // eslint-disable-next-line react-hooks/purity
     if (newBid > maxRivalBudget || Math.random() > 0.7) {
        setBiddingMessage("Rival promotion has withdrawn their offer!")
        setRivalBid(0)
     } else {
        // eslint-disable-next-line react-hooks/purity
        const newRivalBid = newBid + (Math.random() * 2)
        setRivalBid(newRivalBid)
        setBiddingMessage(`Rival promotion counters with $${newRivalBid.toFixed(1)}M.`)
     }
     setBiddingRound(prev => prev + 1)
  }

  const handleFinalizeSigning = () => {
     if (!biddingAgent) return
     
     const newTalent: Talent = {
      id: `fa-${Date.now()}`,
      name: biddingAgent.name || 'Unknown',
      role: biddingAgent.role || 'midcard',
      status: 'pushed',
      heat: biddingAgent.heat || 70,
      loyalty: 90, // High loyalty because of bidding war
      contractExpiry: '36 months',
      salary: biddingAgent.salary || 0.5,
      wins: 0,
      losses: 0,
      notes: ['Won in a massive bidding war'],
      workrate: 70
    }

    setBids(prev => ({ ...prev, [biddingAgent.name || '']: true }))
    onSignTalent(newTalent, currentBid)
    setBiddingAgent(null)
  }

  return (
    <div className="bg-[#110f0c] border border-border p-4 h-full flex flex-col relative">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bebas text-xl text-gold tracking-wide">TRANSFER MARKET</h3>
        <span className="text-xs font-sans tracking-widest text-secondary-text">POACH RIVAL TALENT</span>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-thin">
        {availableAgents.map((agent, i) => {
          const cost = (agent.salary || 0.5) * 5 + 1.0
          const canAfford = cashReserves >= cost
          const isSigned = bids[agent.name || '']

          return (
            <div key={i} className={`p-4 border ${isSigned ? 'border-green-500 bg-green-950/20' : 'border-border bg-surface'} flex items-center justify-between`}>
              <div>
                <div className="font-bebas text-xl tracking-wide text-primary-text">{agent.name}</div>
                <div className="text-xs text-secondary-text font-serif">Est. Heat: {agent.heat} | Role: {agent.role?.toUpperCase()}</div>
              </div>
              <button
                onClick={() => initiateBid(agent)}
                disabled={!canAfford || isSigned}
                className={`px-4 py-2 font-bebas tracking-widest transition-colors ${
                  isSigned 
                    ? 'bg-green-600 text-white cursor-default' 
                    : canAfford 
                      ? 'bg-accent text-background hover:bg-gold' 
                      : 'bg-surface text-secondary-text border border-border opacity-50 cursor-not-allowed'
                }`}
              >
                {isSigned ? 'SIGNED!' : 'BID'}
              </button>
            </div>
          )
        })}
      </div>
      
      {/* Bidding War Overlay */}
      {biddingAgent && (
         <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 text-center border-2 border-gold shadow-2xl">
            <h3 className="text-red-500 font-bebas text-3xl mb-2 animate-pulse">BIDDING WAR!</h3>
            <p className="text-xl font-bebas text-white mb-6">{biddingAgent.name}</p>
            
            <div className="w-full bg-surface border border-border p-4 rounded mb-6">
               <p className="text-sm text-secondary-text italic mb-4">{biddingMessage}</p>
               <div className="flex justify-between items-center px-4">
                  <div>
                     <span className="block text-xs text-gray-400">YOUR OFFER</span>
                     <span className="block text-2xl font-bebas text-gold">${currentBid.toFixed(1)}M</span>
                  </div>
                  <div>
                     <span className="block text-xs text-gray-400">RIVAL OFFER</span>
                     <span className="block text-2xl font-bebas text-red-500">{rivalBid > 0 ? `$${rivalBid.toFixed(1)}M` : 'WITHDRAWN'}</span>
                  </div>
               </div>
            </div>
            
            <div className="flex gap-4 w-full">
               {rivalBid > 0 ? (
                  <>
                     <button onClick={() => setBiddingAgent(null)} className="flex-1 bg-surface border border-border text-white py-2 font-bebas hover:bg-red-900/50">WALK AWAY</button>
                     <button onClick={handleRaiseBid} className="flex-1 bg-gold text-black font-bebas py-2 hover:bg-yellow-500">+ RAISE $1.5M</button>
                  </>
               ) : (
                  <button onClick={handleFinalizeSigning} className="w-full bg-green-600 text-white font-bebas py-3 text-xl hover:bg-green-500">SIGN CONTRACT</button>
               )}
            </div>
         </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-border/50 text-xs text-secondary-text font-serif italic text-center">
        Signing a talent pays their contract buyout and 5 weeks salary upfront.
      </div>
    </div>
  )
}
