import { Feud } from '@/types/game'
import { Flame } from 'lucide-react'

interface RivalryBoardProps {
  feuds: Feud[]
}

export function RivalryBoard({ feuds }: RivalryBoardProps) {
  const heatColors = {
    cold: 'text-blue-400',
    warm: 'text-yellow-500',
    hot: 'text-orange-500',
    nuclear: 'text-accent animate-pulse'
  }

  return (
    <div className="bg-surface border border-border p-4 rounded-md">
      <div className="mb-4">
        <h3 className="font-bebas text-2xl tracking-wide text-primary-text">Rivalry Board</h3>
      </div>
      
      <div className="space-y-3">
        {feuds.length === 0 ? (
          <p className="text-xs text-secondary-text italic text-center py-4">No active storylines.</p>
        ) : (
          feuds.map(feud => (
            <div key={feud.id} className="bg-background border border-border/50 p-2 rounded">
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{feud.talentA}</span>
                  <span className="text-[10px] text-secondary-text font-mono">VS</span>
                  <span className="text-sm font-bold">{feud.talentB}</span>
                </div>
                <Flame className={`w-4 h-4 ${heatColors[feud.heat]}`} />
              </div>
              
              <div className="flex justify-between items-end mt-2">
                <div className="text-[10px] text-secondary-text uppercase tracking-wider">
                  {feud.weeks} weeks
                </div>
                {feud.payoffScheduled && (
                  <div className="text-[10px] bg-ring-canvas px-1.5 py-0.5 rounded text-gold border border-gold/20 uppercase tracking-widest">
                    {feud.payoffScheduled}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
