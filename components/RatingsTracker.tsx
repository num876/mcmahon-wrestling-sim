import { GameState } from '@/types/game'

interface RatingsTrackerProps {
  state: GameState
}

export function RatingsTracker({ state }: RatingsTrackerProps) {
  // Mock historical data if not provided (for first few turns)
  const rawRatings = state.historicalRatings || [2.1, 2.3, 2.5, 2.7, 2.9, state.weeklyRating]
  const nitroRatings = state.historicalNitroRatings || [3.0, 3.2, 3.4, 3.5, 3.8, state.wcwThreatLevel / 20]
  
  const minRating = 1.0
  const maxRating = 6.0
  
  // Simple sparkline height calc
  const getHeight = (rating: number) => {
    const percentage = ((rating - minRating) / (maxRating - minRating)) * 100
    return `${Math.max(5, Math.min(100, percentage))}%`
  }

  const isLosing = state.weeklyRating < (state.wcwThreatLevel / 20)

  const isTko = state.eraId === 'tko-era'
  const isRockNWrestling = state.eraId === 'rock-n-wrestling'
  
  let competitionName = 'Nitro'
  if (isTko) competitionName = 'AEW Dynamite'
  if (isRockNWrestling) competitionName = 'JCP / NWA'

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
        {/* Y-axis markers */}
        <div className="absolute -left-1 text-[8px] text-secondary-text bottom-0 -translate-x-full">1.0</div>
        <div className="absolute -left-1 text-[8px] text-secondary-text top-0 -translate-x-full">6.0</div>
        
        {/* Chart columns */}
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
