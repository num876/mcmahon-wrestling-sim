import { GameState } from '@/types/game'

interface RatingsTrackerProps {
  state: GameState
}

export function RatingsTracker({ state }: RatingsTrackerProps) {
  const isTko = state.eraId === 'tko-era'
  const isRockNWrestling = state.eraId === 'rock-n-wrestling'
  
  let competitionName = 'Nitro'
  if (isTko) competitionName = 'AEW Dynamite'
  if (isRockNWrestling) competitionName = 'JCP / NWA'

  // --- TKO MODE DATA ---
  if (isTko) {
    const stream = state.streamEngagement || 200
    const board = state.boardHeat || 20
    
    return (
      <div className="bg-surface border border-border p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bebas text-2xl tracking-wide text-primary-text">Metrics & Governance</h3>
        </div>
        
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex justify-between text-xs font-mono text-secondary-text mb-1">
              <span>STREAM ENGAGEMENT</span>
              <span className="text-primary-text">{stream}M mins</span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-gold transition-all" style={{ width: `${Math.min(100, (stream / 600) * 100)}%` }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs font-mono text-secondary-text mb-1">
              <span>BOARD HEAT</span>
              <span className={board > 70 ? 'text-accent animate-pulse' : 'text-primary-text'}>{board}%</span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-accent transition-all" style={{ width: `${board}%` }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs font-mono text-secondary-text mb-1">
              <span>LEGACY LOYALTY</span>
              <span className={state.legacyLoyalty! < 40 ? 'text-accent' : 'text-primary-text'}>{state.legacyLoyalty || 100}%</span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all" style={{ width: `${state.legacyLoyalty || 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // --- CLASSIC RATINGS WAR MODE ---
  const rawRatings = state.historicalRatings || [2.1, 2.3, 2.5, 2.7, 2.9, state.weeklyRating]
  const nitroRatings = state.historicalNitroRatings || [3.0, 3.2, 3.4, 3.5, 3.8, state.wcwThreatLevel / 20]
  
  const minRating = 1.0
  const maxRating = 6.0
  
  const getHeight = (rating: number) => {
    const percentage = ((rating - minRating) / (maxRating - minRating)) * 100
    return `${Math.max(5, Math.min(100, percentage))}%`
  }

  const isLosing = state.weeklyRating < (state.wcwThreatLevel / 20)

  return (
    <div className="bg-surface border border-border p-4 rounded-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bebas text-2xl tracking-wide text-primary-text">Ratings War</h3>
        {isLosing && (
          <span className="text-[10px] font-bold bg-accent/20 text-accent px-2 py-0.5 rounded animate-pulse uppercase tracking-wider">
            We&apos;re Losing
          </span>
        )}
      </div>

      <div className="relative h-24 flex items-end justify-between border-b border-l border-border pt-4 pr-2 pb-1 pl-1">
        <div className="absolute -left-1 text-[8px] text-secondary-text bottom-0 -translate-x-full">1.0</div>
        <div className="absolute -left-1 text-[8px] text-secondary-text top-0 -translate-x-full">6.0</div>
        
        {rawRatings.map((rating, i) => {
          const nitro = nitroRatings[i] || 3.0
          return (
            <div key={i} className="flex flex-col justify-end h-full w-4 mx-1 relative group">
              <div 
                className="w-full bg-accent/80 hover:bg-accent transition-all z-10 relative" 
                style={{ height: getHeight(nitro) }}
                title={`${competitionName}: ${nitro.toFixed(1)}`}
              >
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] opacity-0 group-hover:opacity-100 text-secondary-text">
                  {nitro.toFixed(1)}
                </span>
              </div>
              <div 
                className="w-full bg-gold/80 hover:bg-gold transition-all z-20 absolute bottom-0" 
                style={{ height: getHeight(rating) }}
                title={`RAW: ${rating.toFixed(1)}`}
              >
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] opacity-0 group-hover:opacity-100 text-primary-text">
                  {rating.toFixed(1)}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="mt-3 flex gap-4 text-xs font-mono justify-center">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-gold rounded-full"></div>
          <span className="text-primary-text">RAW ({state.weeklyRating.toFixed(1)})</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <span className="text-secondary-text">{competitionName} ({(state.wcwThreatLevel / 20).toFixed(1)})</span>
        </div>
      </div>
    </div>
  )
}
