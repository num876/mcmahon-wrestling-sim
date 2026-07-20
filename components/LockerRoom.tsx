import { useState } from 'react'
import { Talent } from '@/types/game'
import { PhoneCall } from 'lucide-react'
import { WrestlerImage } from './WrestlerImage'
import { TalentModal } from './TalentModal'

interface LockerRoomProps {
  roster: Talent[]
  cashReserves: number
  onTalentAction: (actionId: 'bonus' | 'suspend' | 'fire', talentId: string, cost?: number) => void
}

export function LockerRoom({ roster, cashReserves, onTalentAction }: LockerRoomProps) {
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null)

  // Sort by heat (descending)
  const sortedRoster = [...roster].sort((a, b) => b.heat - a.heat)

  return (
    <div className="bg-surface border border-border p-4 rounded-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bebas text-2xl tracking-wide text-primary-text">Locker Room</h3>
        <span className="text-xs text-secondary-text">{roster.length} Active</span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
        {sortedRoster.map(talent => (
          <div 
            key={talent.id} 
            onClick={() => setSelectedTalent(talent)}
            className="relative bg-background border border-border p-3 rounded flex flex-col gap-2 overflow-hidden group cursor-pointer hover:border-gold/50 transition-colors"
          >
            
            {/* WCW Threat Watermark */}
            {talent.loyalty < 40 && (
              <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none transform -rotate-12">
                <span className="font-bebas text-6xl">WCW</span>
              </div>
            )}
            
            <div className="flex justify-between items-start z-10">
              <div className="flex items-center gap-3">
                <WrestlerImage name={talent.name} className="w-10 h-10 rounded-full shrink-0 shadow-md border border-border/50" />
                <div>
                  <h4 className="font-bold text-sm text-primary-text leading-tight">{talent.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="text-[10px] text-secondary-text uppercase tracking-wider">
                      {talent.currentTitle || talent.role.replace('-', ' ')}
                    </div>
                    {talent.faction && (
                      <div className="text-[9px] bg-gold/10 text-gold border border-gold/30 px-1 rounded uppercase tracking-widest font-bold">
                        {talent.faction}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {talent.loyalty < 30 && (
                <div className="text-accent animate-pulse" title="WCW Calling">
                  <PhoneCall className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs z-10">
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-secondary-text text-[10px] uppercase">Heat</span>
                  <span className="text-gold font-mono">{talent.heat}</span>
                </div>
                <div className="h-1 bg-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gold transition-all duration-500" 
                    style={{ width: `${talent.heat}%` }}
                  />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-secondary-text text-[10px] uppercase">Loyalty</span>
                  <span className={`${talent.loyalty < 40 ? 'text-accent' : 'text-primary-text'} font-mono`}>
                    {talent.loyalty}
                  </span>
                </div>
                <div className="h-1 bg-border rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${talent.loyalty < 40 ? 'bg-accent' : 'bg-primary-text/50'}`} 
                    style={{ width: `${talent.loyalty}%` }}
                  />
                </div>
              </div>
            </div>
            
            {/* Hover details */}
            {talent.notes?.length > 0 && (
              <div className="hidden group-hover:block mt-2 pt-2 border-t border-border/50 text-[10px] text-secondary-text z-10">
                <ul className="list-disc pl-3 space-y-1">
                  {talent.notes?.map((note, i) => <li key={i}>{note}</li>)}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedTalent && (
        <TalentModal
          talent={selectedTalent}
          cashReserves={cashReserves}
          onClose={() => setSelectedTalent(null)}
          onAction={(actionId, talentId, cost) => {
            onTalentAction(actionId, talentId, cost)
            setSelectedTalent(null)
          }}
        />
      )}
    </div>
  )
}
